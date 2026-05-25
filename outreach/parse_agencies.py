"""
Agency parser for outreach campaign.
Reads URLs from urls.txt, parses each site with Playwright,
saves structured data to agencies_parsed.json.
"""

import asyncio
import json
import random
import re
import sys
from pathlib import Path

from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError

URLS_FILE = "urls.txt"
OUTPUT_FILE = "agencies_parsed.json"

PAGE_TIMEOUT_MS = 15_000
SUB_PAGE_TIMEOUT_MS = 10_000
RENDER_WAIT_MS = 2_000
DELAY_MIN = 2.0
DELAY_MAX = 3.0

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/124.0.0.0 Safari/537.36"
)

ABOUT_SLUGS = [
    "/about", "/about-us", "/about-company",
    "/о-нас", "/o-nas", "/о-компании", "/o-kompanii",
    "/о-студии", "/o-studii", "/o-agenstve", "/о-агентстве",
    "/team", "/команда", "/komanda",
    "/company", "/компания",
]

SERVICE_SLUGS = [
    "/services", "/service",
    "/услуги", "/uslugi", "/usluga",
    "/what-we-do", "/work",
    "/solutions",
]

# ── extraction helpers ──────────────────────────────────────────────────────

def _clean(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def extract_name(title: str, url: str) -> str:
    if not title:
        return url
    # Drop common suffixes after separator
    for sep in [" | ", " — ", " - ", " :: ", " · "]:
        if sep in title:
            title = title.split(sep)[0]
    return _clean(title) or url


def extract_services(text: str) -> list[str]:
    candidates = [
        ("разработка сайтов", r"разработк[аи уе] сайт"),
        ("создание сайтов", r"создани[ея] сайт"),
        ("веб-разработка", r"веб[\s-]разработк"),
        ("веб-дизайн", r"веб[\s-]дизайн"),
        ("ui/ux дизайн", r"ui[\s/]?ux|ux[\s/]?ui"),
        ("дизайн", r"\bдизайн\b"),
        ("лендинги", r"лендинг|landing"),
        ("интернет-магазин", r"интернет[\s-]магазин|e[\s-]?commerce|ecommerce"),
        ("корпоративные сайты", r"корпоративн\w+ сайт"),
        ("брендинг", r"брендинг|бренд[\s-]айдентика|айдентика"),
        ("seo", r"\bseo\b|\bсео\b|поисковая оптимизация"),
        ("контекстная реклама", r"контекстн\w+ реклам|яндекс.директ|google ads"),
        ("таргетированная реклама", r"таргетирован\w+ реклам|таргет"),
        ("smm", r"\bsmm\b|продвижение в соцсет|соцсети"),
        ("pr", r"\bpr\b|\bпиар\b"),
        ("копирайтинг", r"копирайтинг|тексты для сайт"),
        ("аналитика", r"веб[\s-]аналитик|google analytics|яндекс.метрика"),
        ("мобильные приложения", r"мобильн\w+ приложен|ios[\s/]android|flutter"),
        ("видеопроизводство", r"видеопроизводств|видеосъёмк|видео"),
        ("техподдержка", r"техническ\w+ поддержк|поддержка сайт"),
        ("автоматизация", r"автоматизаци|crm[\s-]интеграци"),
        ("1с", r"\b1с\b|\b1c\b"),
    ]

    text_l = text.lower()
    found = []
    for label, pattern in candidates:
        if re.search(pattern, text_l):
            found.append(label)
    return found


def extract_stack(text: str) -> list[str]:
    keywords = [
        "Tilda", "Тильда",
        "Bitrix", "Битрикс", "Bitrix24", "Битрикс24", "1C-Bitrix",
        "WordPress", "Вордпресс",
        "Joomla", "OpenCart", "Shopify", "WooCommerce",
        "React", "Vue", "Vue.js", "Angular", "Next.js", "Nuxt",
        "Laravel", "Django", "Python", "PHP",
        "Node.js", "TypeScript", "jQuery",
        "Flutter", "Swift", "Kotlin",
        "Figma", "Sketch",
        "AmoCRM", "amoCRM",
        "Tailwind",
    ]
    found = set()
    for kw in keywords:
        if re.search(r"(?<![a-zA-Zа-яА-Я])" + re.escape(kw) + r"(?![a-zA-Zа-яА-Я])", text, re.IGNORECASE):
            # Normalise capitalisation to the canonical form
            found.add(kw)
    return sorted(found)


def extract_team_size(text: str) -> str:
    patterns = [
        r"(?:команда|коллектив)\s+(?:из\s+)?(\d+(?:\s*[-–]\s*\d+)?)\s*(?:человек|специалист\w*|сотрудник\w*)",
        r"(\d+(?:\s*[-–]\s*\d+)?)\s+(?:человек|специалист\w*|сотрудник\w*)\s+в\s+команд",
        r"(?:более|свыше|больше)\s+(\d+)\s+(?:человек|специалист\w*|сотрудник\w*)",
        r"(\d+)\+\s*(?:человек|специалист\w*|сотрудник\w*)",
        r"штат\s+(?:из\s+)?(\d+(?:\s*[-–]\s*\d+)?)\s*(?:человек|специалист\w*|сотрудник\w*)",
    ]
    for pattern in patterns:
        m = re.search(pattern, text, re.IGNORECASE)
        if m:
            return _clean(m.group(0))
    return ""


MAJOR_CLIENTS = [
    "Сбер", "Сбербанк", "МТС", "Газпром", "Роснефть", "Ростелеком",
    "Лукойл", "ВТБ", "Альфа-Банк", "Росатом", "РЖД", "Аэрофлот",
    "Яндекс", "VK", "ВКонтакте", "Тинькофф", "Билайн", "МегаФон",
    "Лента", "Магнит", "X5 Retail", "Пятёрочка", "Перекрёсток",
    "Ашан", "Леруа Мерлен", "IKEA", "Samsung", "Huawei", "Xiaomi",
    "Nike", "Adidas", "Puma", "Heineken", "Carlsberg",
    "Россельхозбанк", "Открытие", "Совкомбанк", "ОЗОН", "Ozon",
    "Wildberries", "Авито", "Lamoda", "Delivery Club", "Самокат",
]


def extract_clients(text: str) -> list[str]:
    found = []
    for client in MAJOR_CLIENTS:
        if re.search(r"(?<![а-яА-Яa-zA-Z])" + re.escape(client) + r"(?![а-яА-Яa-zA-Z])", text, re.IGNORECASE):
            found.append(client)
    return found


AWARD_PATTERNS = [
    r"tagline\b[^.\n]*",
    r"рейтинг\s+рунета\b[^.\n]*",
    r"runet[\s-]rating\b[^.\n]*",
    r"\bwda\b[^.\n]*",
    r"awwwards?\b[^.\n]*",
    r"css\s+design\s+awards?\b[^.\n]*",
    r"red\s+dot\b[^.\n]*",
    r"золотой\s+сайт\b[^.\n]*",
    r"silver\s+mercury\b[^.\n]*",
    r"effie\b[^.\n]*",
    r"clio\s+awards?\b[^.\n]*",
]


def extract_awards(text: str) -> list[str]:
    found = set()
    for pat in AWARD_PATTERNS:
        for m in re.finditer(pat, text, re.IGNORECASE):
            snippet = _clean(m.group(0))
            if len(snippet) < 200:
                found.add(snippet)
    return sorted(found)[:6]


def extract_contacts(text: str) -> dict:
    contacts = {"telegram": "", "whatsapp": "", "phone": "", "email": ""}

    # Telegram — prefer /owner or /username style, skip generic channel links
    tg = re.search(r"https?://t\.me/([A-Za-z0-9_]{3,})", text)
    if tg:
        contacts["telegram"] = f"https://t.me/{tg.group(1)}"

    # WhatsApp
    wa = re.search(r"https?://(?:wa\.me|api\.whatsapp\.com/send\?phone=)/?(\d{7,15})", text)
    if wa:
        contacts["whatsapp"] = f"https://wa.me/{wa.group(1)}"

    # Phone — Russian mobile / landline
    phone = re.search(
        r"(?:\+7|8)[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}", text
    )
    if phone:
        contacts["phone"] = _clean(phone.group(0))

    # Email
    email = re.search(r"[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}", text)
    if email:
        addr = email.group(0).lower()
        if not re.search(r"(example|test|noreply|no-reply|support@sentry)", addr):
            contacts["email"] = addr

    return contacts


def extract_about_text(text: str) -> str:
    # Look for о нас / about section header and grab following text
    pattern = re.compile(
        r"(?:о нас|о компании|о студии|кто мы|о агентстве|about us|about)[:\s]*\n([\s\S]{80,600}?)(?:\n\n|\Z)",
        re.IGNORECASE,
    )
    m = pattern.search(text)
    if m:
        snippet = re.sub(r"\n+", " ", m.group(1)).strip()
        return _clean(snippet)[:400]

    # Fallback: first long-enough line
    for line in text.split("\n"):
        line = _clean(line)
        if len(line) > 80:
            return line[:350]
    return ""


# ── sub-page fetch ──────────────────────────────────────────────────────────

async def try_slugs(page, base: str, slugs: list[str]) -> str:
    """Try each slug and return body text of the first 2xx response."""
    for slug in slugs:
        url = base.rstrip("/") + slug
        try:
            resp = await page.goto(url, timeout=SUB_PAGE_TIMEOUT_MS, wait_until="domcontentloaded")
            if resp and resp.status < 400:
                await page.wait_for_timeout(1_200)
                return await page.inner_text("body")
        except Exception:
            continue
    return ""


# ── main parser ─────────────────────────────────────────────────────────────

async def parse_agency(page, url: str, index: int, total: int) -> dict:
    result = {
        "name": "",
        "url": url,
        "status": "ok",
        "services": [],
        "stack": [],
        "team_size": "",
        "clients": [],
        "awards": [],
        "contacts": {"telegram": "", "whatsapp": "", "phone": "", "email": ""},
        "about_text": "",
        "skip_reason": "",
        "letter_type": "",
    }

    try:
        await page.goto(url, timeout=PAGE_TIMEOUT_MS, wait_until="domcontentloaded")
        await page.wait_for_timeout(RENDER_WAIT_MS)

        main_text = await page.inner_text("body")
        title = await page.title()
        result["name"] = extract_name(title, url)

        about_text = await try_slugs(page, url, ABOUT_SLUGS)
        services_text = await try_slugs(page, url, SERVICE_SLUGS)

        all_text = "\n".join(filter(None, [main_text, about_text, services_text]))

        result["services"] = extract_services(all_text)
        result["stack"] = extract_stack(all_text)
        result["team_size"] = extract_team_size(all_text)
        result["clients"] = extract_clients(all_text)
        result["awards"] = extract_awards(all_text)
        result["contacts"] = extract_contacts(all_text)
        result["about_text"] = extract_about_text(about_text or main_text)

        print(f"{index}/{total} — {url} — OK")

    except PlaywrightTimeoutError:
        result["status"] = "error"
        result["about_text"] = "timeout"
        print(f"{index}/{total} — {url} — ERROR (timeout)", file=sys.stderr)
    except Exception as exc:
        result["status"] = "error"
        result["about_text"] = str(exc)[:120]
        print(f"{index}/{total} — {url} — ERROR ({type(exc).__name__})", file=sys.stderr)

    return result


async def main() -> None:
    urls_path = Path(URLS_FILE)
    if not urls_path.exists():
        sys.exit(
            f"Файл {URLS_FILE} не найден.\n"
            "Создайте его и добавьте URL агентств (по одному на строку)."
        )

    raw_lines = urls_path.read_text(encoding="utf-8").splitlines()
    urls = []
    for line in raw_lines:
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        if not line.startswith("http"):
            line = "https://" + line
        urls.append(line)

    if not urls:
        sys.exit("Файл urls.txt пуст.")

    total = len(urls)
    print(f"Начинаем парсинг {total} агентств...\n")

    results = []

    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=True)
        context = await browser.new_context(
            user_agent=USER_AGENT,
            viewport={"width": 1280, "height": 800},
            locale="ru-RU",
            extra_http_headers={"Accept-Language": "ru-RU,ru;q=0.9,en;q=0.8"},
        )
        # Block heavy resources to speed up loading
        await context.route(
            "**/*.{png,jpg,jpeg,gif,webp,svg,mp4,webm,woff,woff2,ttf,otf}",
            lambda route: route.abort(),
        )

        page = await context.new_page()

        for i, url in enumerate(urls, 1):
            result = await parse_agency(page, url, i, total)
            results.append(result)

            if i < total:
                await asyncio.sleep(random.uniform(DELAY_MIN, DELAY_MAX))

        await browser.close()

    output = Path(OUTPUT_FILE)
    output.write_text(
        json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    ok = sum(1 for r in results if r["status"] == "ok")
    print(f"\nГотово. {output} сохранён.")
    print(f"Успешно: {ok}/{total}  |  Ошибок: {total - ok}/{total}")


if __name__ == "__main__":
    asyncio.run(main())
