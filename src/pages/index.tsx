import Head from "next/head";

const PHONE = "+79955629066";
const PHONE_DISPLAY = "+7 (995) 562-90-66";
const WHATSAPP_URL =
    "https://wa.me/79955629066?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%BF%D1%80%D0%BE%D1%86%D0%B5%D0%B4%D1%83%D1%80%D1%83";
const TELEGRAM_URL = "https://t.me/annakosmetolokekb";
const VK_URL = "https://vk.com/estetkosmetologekb";
const OK_URL = "https://ok.ru/group/70000003858442";
const EMAIL = "estetiheskajkosmetologij@mail.ru";
const MAP_URL = "https://2gis.ru/ekaterinburg/firm/70000001077828126";

const PHOTOS = [
    "https://ams2-cdn.2gis.com/previews/1245630866332319747/fcc401a4-6e89-497a-a77d-ae8a96e8893d/7/ru/image.png",
    "https://ams2-cdn.2gis.com/previews/1177359986993397760/09dd4ebc-64e5-41c6-8b15-259fc51b545f/1/ru/image.png",
    "https://i8.photo.2gis.com/images/profile/30258560218494617_1e78.jpg",
    "https://i7.photo.2gis.com/images/profile/30258560213634325_30a9.jpg",
    "https://i7.photo.2gis.com/images/profile/30258560240848773_8098.jpg",
    "https://i5.photo.2gis.com/images/profile/30258560293333724_948e.jpg",
    "https://i4.photo.2gis.com/images/profile/30258560291014701_1d25.jpg",
    "https://i3.photo.2gis.com/images/profile/30258560244484136_d990.jpg",
    "https://cachizer3.2gis.com/reviews-photos/17464446-a9c9-42c9-b310-e39777112d22.jpg",
];

const SERVICES = [
    {
        icon: "✨",
        title: "Лазерная косметология",
        desc: "Современные лазерные технологии для омоложения и коррекции кожи",
    },
    {
        icon: "💉",
        title: "Инъекционные процедуры",
        desc: "Ботулинотерапия, биоревитализация, контурная пластика",
    },
    {
        icon: "🔬",
        title: "Аппаратная косметология",
        desc: "Передовые аппараты для глубокого воздействия на кожу",
    },
    {
        icon: "🌸",
        title: "Чистка лица",
        desc: "Механическая, ультразвуковая и комбинированная чистка",
    },
    {
        icon: "🌑",
        title: "Карбоновый пилинг",
        desc: "Лазерный карбоновый пилинг — эффект бархатистой кожи",
    },
    {
        icon: "✦",
        title: "Пилинг",
        desc: "Химический, срединный и поверхностный пилинг на любой тип кожи",
    },
    {
        icon: "🌿",
        title: "Массаж лица и тела",
        desc: "Лимфодренажный, антицеллюлитный, расслабляющий, прессотерапия",
    },
    {
        icon: "⚡",
        title: "Лазерная эпиляция",
        desc: "Стойкое удаление волос на любом участке тела",
    },
    {
        icon: "🍯",
        title: "Шугаринг и восковая эпиляция",
        desc: "Мягкое и эффективное удаление волос сахаром или воском",
    },
];

const StarIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

const TelegramIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
);

const VkIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.101-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.12-5.339-3.202C4.789 11.37 4.24 9.095 4.24 8.633c0-.254.101-.491.593-.491h1.744c.44 0 .61.203.779.677.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.101.322-.66V9.932c-.068-1.185-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.372 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.15-3.574 2.15-3.574.119-.254.322-.491.762-.491h1.744c.525 0 .643.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.491-.085.745-.576.745z" />
    </svg>
);

const PhoneIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.69 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.6 2.04h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 9.6a16 16 0 006.29 6.29l.96-.96a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
);

const MailIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
    </svg>
);

const MapIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
);

export default function EstetikYa() {
    return (
        <>
            <Head>
                <title>Эстетика-Я — Косметология в Екатеринбурге</title>
                <meta name="description" content="Ваша красота — наша профессия. Инновационный подход к совершенству кожи. Лазерная косметология, инъекции, эпиляция, массаж в Екатеринбурге." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>

            <div className="min-h-screen bg-white text-gray-900">

                {/* HEADER */}
                <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-100">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold tracking-tight" style={{ color: "#b5516b" }}>
                                Эстетика-Я
                            </span>
                            <span className="hidden sm:inline text-xs text-gray-400 border border-gray-200 rounded-full px-2 py-0.5 ml-1">
                                Косметология
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <a href={`tel:${PHONE}`} className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">
                                <PhoneIcon />
                                {PHONE_DISPLAY}
                            </a>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-white rounded-full px-4 py-2 transition-opacity hover:opacity-90"
                                style={{ background: "#b5516b" }}>
                                Записаться
                            </a>
                        </div>
                    </div>
                </header>

                {/* HERO */}
                <section className="relative overflow-hidden"
                    style={{ background: "linear-gradient(135deg, #fff5f7 0%, #fce4ec 40%, #f8bbd0 100%)", minHeight: "90vh" }}>
                    <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-30 blur-3xl" style={{ background: "#f48fb1" }} aria-hidden />
                    <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full opacity-20 blur-3xl" style={{ background: "#ce93d8" }} aria-hidden />

                    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 py-24 lg:py-32">
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1 mb-6"
                                style={{ background: "rgba(181,81,107,0.12)", color: "#b5516b" }}>
                                <span className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="text-yellow-400"><StarIcon /></span>
                                    ))}
                                </span>
                                Рейтинг 5.0 на 2ГИС
                            </div>

                            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight mb-6" style={{ color: "#2d1a22" }}>
                                Ваша красота —<br />
                                <span style={{ color: "#b5516b" }}>наша профессия</span>
                            </h1>
                            <p className="text-lg text-gray-600 max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
                                Инновационный подход к совершенству кожи.
                                Лазерная косметология, инъекции, эпиляция и&nbsp;массаж в&nbsp;Екатеринбурге.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 font-semibold text-white rounded-2xl px-7 py-4 text-base shadow-lg transition-transform hover:scale-105"
                                    style={{ background: "#b5516b" }}>
                                    <WhatsAppIcon />
                                    Записаться в WhatsApp
                                </a>
                                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 font-semibold rounded-2xl px-7 py-4 text-base border-2 transition-all hover:bg-rose-50"
                                    style={{ borderColor: "#b5516b", color: "#b5516b" }}>
                                    <TelegramIcon />
                                    Telegram
                                </a>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-gray-500">
                                <span>💳 Карта и наличные</span>
                                <span>📱 Оплата по QR</span>
                                <span>📶 Wi-Fi</span>
                            </div>
                        </div>

                        <div className="flex-1 w-full max-w-sm lg:max-w-none mx-auto">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="col-span-2 rounded-3xl overflow-hidden shadow-xl" style={{ aspectRatio: "16/9" }}>
                                    <img src={PHOTOS[0]} alt="Кабинет Эстетика-Я" className="w-full h-full object-cover" />
                                </div>
                                <div className="rounded-2xl overflow-hidden aspect-square shadow-lg">
                                    <img src={PHOTOS[2]} alt="Процедура" className="w-full h-full object-cover" />
                                </div>
                                <div className="rounded-2xl overflow-hidden aspect-square shadow-lg">
                                    <img src={PHOTOS[3]} alt="Процедура" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SERVICES */}
                <section className="py-20 bg-white">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#b5516b" }}>
                                Наши процедуры
                            </span>
                            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">Услуги студии</h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {SERVICES.map((service) => (
                                <div key={service.title}
                                    className="rounded-2xl p-6 border border-rose-100 hover:border-rose-300 hover:shadow-lg transition-all duration-200 bg-white hover:bg-rose-50">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4" style={{ background: "#fce4ec" }}>
                                        {service.icon}
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
                                    <p className="text-sm text-gray-500 leading-relaxed">{service.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* GALLERY */}
                <section className="py-20" style={{ background: "#fff5f7" }}>
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#b5516b" }}>Атмосфера</span>
                            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">Наш кабинет</h2>
                        </div>
                        <div className="columns-2 sm:columns-3 gap-3 space-y-3">
                            {PHOTOS.slice(1).map((src, i) => (
                                <div key={i} className="break-inside-avoid rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-200">
                                    <img src={src} alt={`Фото ${i + 2}`} className="w-full object-cover" loading="lazy" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* RATING */}
                <section className="py-20 bg-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="inline-flex items-center justify-center gap-4 rounded-3xl px-10 py-8 mb-10 flex-col sm:flex-row" style={{ background: "#fce4ec" }}>
                            <div className="flex gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => <span key={i}><StarIcon /></span>)}
                            </div>
                            <div className="text-left">
                                <p className="text-3xl font-bold" style={{ color: "#b5516b" }}>5.0</p>
                                <p className="text-sm text-gray-500">Рейтинг на 2ГИС</p>
                            </div>
                        </div>
                        <blockquote className="text-xl sm:text-2xl font-medium italic text-gray-700 max-w-2xl mx-auto leading-relaxed">
                            &ldquo;Ваша красота — наша профессия. Инновационный подход к совершенству кожи.&rdquo;
                        </blockquote>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20" style={{ background: "linear-gradient(135deg, #b5516b 0%, #c2185b 100%)" }}>
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Готовы к преображению?</h2>
                        <p className="text-rose-100 text-lg mb-10">Запишитесь прямо сейчас — мы подберём процедуру специально для вас</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 bg-white font-bold rounded-2xl px-8 py-4 shadow-xl transition-transform hover:scale-105"
                                style={{ color: "#b5516b" }}>
                                <WhatsAppIcon /> WhatsApp
                            </a>
                            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 bg-white/20 border-2 border-white font-bold rounded-2xl px-8 py-4 text-white transition-all hover:bg-white/30">
                                <TelegramIcon /> Telegram
                            </a>
                            <a href={`tel:${PHONE}`}
                                className="inline-flex items-center justify-center gap-2 bg-white/20 border-2 border-white font-bold rounded-2xl px-8 py-4 text-white transition-all hover:bg-white/30">
                                <PhoneIcon /> Позвонить
                            </a>
                        </div>
                    </div>
                </section>

                {/* CONTACTS */}
                <section className="py-20 bg-white">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#b5516b" }}>Связаться</span>
                            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">Контакты</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <a href={`tel:${PHONE}`} className="flex items-center gap-4 rounded-2xl border border-rose-100 p-6 hover:border-rose-300 hover:shadow-md transition-all">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#fce4ec", color: "#b5516b" }}>
                                    <PhoneIcon />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 mb-1">Телефон</p>
                                    <p className="font-semibold text-gray-900">{PHONE_DISPLAY}</p>
                                </div>
                            </a>

                            <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 rounded-2xl border border-rose-100 p-6 hover:border-rose-300 hover:shadow-md transition-all">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#fce4ec", color: "#b5516b" }}>
                                    <MailIcon />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 mb-1">Email</p>
                                    <p className="font-semibold text-gray-900 text-sm break-all">{EMAIL}</p>
                                </div>
                            </a>

                            <a href={MAP_URL} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-4 rounded-2xl border border-rose-100 p-6 hover:border-rose-300 hover:shadow-md transition-all">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#fce4ec", color: "#b5516b" }}>
                                    <MapIcon />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 mb-1">Адрес</p>
                                    <p className="font-semibold text-gray-900">Екатеринбург</p>
                                    <p className="text-xs mt-0.5" style={{ color: "#b5516b" }}>Открыть на карте →</p>
                                </div>
                            </a>
                        </div>

                        <div className="flex flex-wrap gap-4 justify-center">
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80"
                                style={{ background: "#25D366" }}>
                                <WhatsAppIcon /> WhatsApp
                            </a>
                            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80"
                                style={{ background: "#0088cc" }}>
                                <TelegramIcon /> Telegram
                            </a>
                            <a href={VK_URL} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80"
                                style={{ background: "#4a76a8" }}>
                                <VkIcon /> ВКонтакте
                            </a>
                            <a href={OK_URL} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80"
                                style={{ background: "#f97400" }}>
                                ОК Одноклассники
                            </a>
                        </div>
                    </div>
                </section>

                {/* FOOTER */}
                <footer className="py-8 border-t border-rose-100" style={{ background: "#fff5f7" }}>
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-lg font-bold" style={{ color: "#b5516b" }}>Эстетика-Я</span>
                        <p className="text-xs text-gray-400 text-center">
                            Косметология в Екатеринбурге ·{" "}
                            <a href={`tel:${PHONE}`} className="hover:text-rose-500 transition-colors">{PHONE_DISPLAY}</a>
                        </p>
                        <a href={MAP_URL} target="_blank" rel="noopener noreferrer"
                            className="text-xs hover:text-rose-500 transition-colors" style={{ color: "#b5516b" }}>
                            2ГИС →
                        </a>
                    </div>
                </footer>
            </div>
        </>
    );
}
