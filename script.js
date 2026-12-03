const LEGAL_DOCS_BY_LANG = {
  en: "https://drive.google.com/file/d/14VP51Jj712ht4Cb5mi_7Nr6xDlNuCAG8/view?usp=drivesdk",
  ru: "https://drive.google.com/file/d/164WkrYuOAirbKutfYoyNS0X7Sgb86qTt/view?usp=drivesdk",
  uz: "https://drive.google.com/file/d/1qvtnf3kLdVm4rSEBWCdMVjwwEY3Q18pe/view?usp=drivesdk",
  es: "https://drive.google.com/file/d/1IM2-0qE8KsnHE20bzeHruO6w892Vv9Gr/view?usp=drivesdk",
  fr: "https://drive.google.com/file/d/1I13hn0UQvDCtRtjNdalnCBzI2YHUs6pv/view?usp=drivesdk",
  de: "https://drive.google.com/file/d/1VNhVjFI9_S1AEDpfx6Ixz2GaRmuIiHUv/view?usp=drivesdk",
  it: "https://drive.google.com/file/d/1q5roGNh6p8e7G80nIDAvGTwz3d2VXZtn/view?usp=drivesdk",
  zh: "https://drive.google.com/file/d/1K9bj2JOEW6XCMTHUxoIMlvFu5CshU4IX/view?usp=drivesdk",
  ar: "https://drive.google.com/file/d/1XOUtdz8jRmVZ3OXIl7opyDy30QuTJPMp/view?usp=drivesdk",
  tr: "https://drive.google.com/file/d/1qdG3P9wANgeC269reSWnGoRz-RaPxcLo/view?usp=drivesdk",
};

function getLegalDocUrl(langCode = currentLang) {
  return LEGAL_DOCS_BY_LANG[langCode] || LEGAL_DOCS_BY_LANG.en;
}

const LANGUAGES = [
  { code: "en", label: "English (EN)", locale: "en-US", dir: "ltr" },
  { code: "ru", label: "Русский (RU)", locale: "ru-RU", dir: "ltr" },
  { code: "uz", label: "O'zbekcha (UZ)", locale: "uz-UZ", dir: "ltr" },
  { code: "es", label: "Español (ES)", locale: "es-ES", dir: "ltr" },
  { code: "fr", label: "Français (FR)", locale: "fr-FR", dir: "ltr" },
  { code: "de", label: "Deutsch (DE)", locale: "de-DE", dir: "ltr" },
  { code: "it", label: "Italiano (IT)", locale: "it-IT", dir: "ltr" },
  { code: "zh", label: "中文 (ZH)", locale: "zh-CN", dir: "ltr" },
  { code: "ar", label: "العربية (AR)", locale: "ar-SA", dir: "rtl" },
  { code: "tr", label: "Türkçe (TR)", locale: "tr-TR", dir: "ltr" }
];

const TRANSLATIONS = {
  en: {
    legalHubLink: "Legal & Policies",
    footerHelp: "Help",
    heroTitle: "Hi, I'm Nodirjon!",
    heroTagline: "Drawn to the rhythm where order turns into chaos - and finding the quiet logic that brings it back.",
    heroLine1: "I enjoy looking past the surface of complex systems, ideas, and people - tracing hidden patterns until noise settles into clarity.",
    expSectionTitle: "What I've Been Doing",
    expTag: "Operations & Safety",
    expRoleTitle: "Road Transport Health and Safety Manager",
    expRoleSub: "Safety & Fleet Department (US Logistics)",
    expDateRange: "Apr 2026 - Nov 2026",
    showDetails: "Show details",
    hideDetails: "Hide details",
    expBullet1: "Oversaw DOT & FMCSA regulatory compliance, driver safety audits, and electronic logging device (ELD) analytics across interstate fleet operations.",
    expBullet2: "Designed structured risk-mitigation workflows and incident prevention protocols, reducing operational violations and improving fleet reliability.",
    expBullet3: "Coordinated cross-functional safety reporting and quantitative performance tracking for dispatch and leadership teams.",
    eduSectionTitle: "Education Path",
    lyceumBadge: "Academic Lyceum",
    lyceumTitle: "Academic Lyceum of Westminster International University in Tashkent",
    lyceumSub: "Where the habit of structured thinking, economics, and late-night problem sets officially started.",
    lyceumStep: "Foundation · Step 01",
    eduBadge: "University",
    eduUniTitle: "Westminster International University in Tashkent (WIUT)",
    eduDegree: "Business Administration & Analytical Systems - turning numbers, markets, and logic into practical decisions.",
    uniStep: "Current · Step 02",
    initSectionTitle: "Initiatives",
    initBadge: "Founder · Social Initiative",
    initDesc: "An early-stage non-commercial educational initiative focused on barrier-free applied IT training, psychological resilience, and an ethical self-sustaining support model.",
    initStatus: "Dedicated Platform · In Progress"
  },
  ru: {
    legalHubLink: "Правовая информация и политики",
    footerHelp: "Help",
    heroTitle: "Привет, я Нодиржон!",
    heroTagline: "Мне близок сам ритм перехода порядка в хаос - и поиск тихой логики, которая возвращает всё в систему.",
    heroLine1: "Мне интересно заглядывать глубже поверхности сложных систем, идей и людей - распутывать скрытые связи, пока шум не складывается в ясность.",
    expSectionTitle: "Практика и дело",
    expTag: "Операции и безопасность",
    expRoleTitle: "Менеджер по безопасности дорожного транспорта",
    expRoleSub: "Департамент безопасности и автопарка (Логистика США)",
    expDateRange: "Апр 2026 - Ноя 2026",
    showDetails: "Подробнее",
    hideDetails: "Скрыть",
    expBullet1: "Контроль соблюдения стандартов DOT и FMCSA, аудит безопасности водителей и аналитика электронных журналов (ELD).",
    expBullet2: "Разработка структурированных процессов снижения рисков и протоколов предотвращения инцидентов.",
    expBullet3: "Координация кросс-функциональной отчётности по безопасности и количественного трекинга эффективности.",
    eduSectionTitle: "Образовательный маршрут",
    lyceumBadge: "Академический лицей",
    lyceumTitle: "Академический лицей Международного Вестминстерского университета в Ташкенте",
    lyceumSub: "Место, где официально началась привычка мыслить структурно, разбираться в экономике и решать задачи до поздней ночи.",
    lyceumStep: "База · Шаг 01",
    eduBadge: "Университет",
    eduUniTitle: "Международный Вестминстерский университет в Ташкенте (WIUT)",
    eduDegree: "Бизнес-администрирование и аналитические системы - превращаю цифры, рынки и логику в рабочие решения.",
    uniStep: "Сейчас · Шаг 02",
    initSectionTitle: "Инициативы",
    initBadge: "Основатель · Социальная инициатива",
    initDesc: "Некоммерческая образовательная инициатива на ранней стадии: бесплатное прикладное IT-обучение, психологическая устойчивость и этичная самоокупаемая модель поддержки.",
    initStatus: "Отдельная платформа · В работе"
  },
  uz: {
    legalHubLink: "Huquqiy ma’lumotlar va siyosatlar",
    footerHelp: "Help",
    heroTitle: "Salom, men Nodirjonman!",
    heroTagline: "Tartibning tartibsizlikka aylanish ritmi va uni yana tizimga qaytaradigan sokin mantiqni topish menga yaqin.",
    heroLine1: "Murakkab tizimlar, g‘oyalar va insonlarning tashqi ko‘rinishidan ichkariga qarash - shovqin tiniqlikka aylanguncha yashirin bog‘liqliklarni topish menga zavq beradi.",
    expSectionTitle: "Amaliy tajriba",
    expTag: "Operatsiyalar va xavfsizlik",
    expRoleTitle: "Avtotransport xavfsizligi va mehnat muhofazasi menejeri",
    expRoleSub: "Xavfsizlik va avtopark bo‘limi (AQSh logistikasi)",
    expDateRange: "Apr 2026 - Noy 2026",
    showDetails: "Batafsil",
    hideDetails: "Yashirish",
    expBullet1: "Shtatlararo yuk tashishda DOT va FMCSA talablariga rioya etilishini va ELD tahlillarini nazorat qildim.",
    expBullet2: "Xavflarni kamaytirish va hodisalarning oldini olish protokollarini ishlab chiqdim.",
    expBullet3: "Dispetcherlik va rahbariyat jamoalari uchun xavfsizlik hisobotlarini muvofiqlashtirdim.",
    eduSectionTitle: "Ta’lim yo‘li",
    lyceumBadge: "Akademik litsey",
    lyceumTitle: "Toshkentdagi Xalqaro Vestminster Universiteti Akademik Litseyi",
    lyceumSub: "Tizimli fikrlash, iqtisodiyot va yarim tungacha masalalar yechish odati boshlangan maskan.",
    lyceumStep: "Poydevor · 01-qadam",
    eduBadge: "Universitet",
    eduUniTitle: "Toshkentdagi Xalqaro Vestminster Universiteti (WIUT)",
    eduDegree: "Biznes boshqaruvi va tahliliy tizimlar - raqamlar, bozorlar va mantiqni amaliy qarorlarga aylantirish.",
    uniStep: "Hozir · 02-qadam",
    initSectionTitle: "Tashabbuslar",
    initBadge: "Asoschi · Ijtimoiy tashabbus",
    initDesc: "Dastlabki bosqichdagi notijorat ta’lim tashabbusi: to‘siqsiz amaliy IT ta’limi, psixologik tayanch va axloqiy o‘zini-o‘zi qoplaydigan qo‘llab-quvvatlash modeli.",
    initStatus: "Alohida platforma · Jarayonda"
  },
  es: {
    legalHubLink: "Información legal y políticas",
    footerHelp: "Help",
    heroTitle: "¡Hola, soy Nodirjon!",
    heroTagline: "Me atrae el ritmo en el que el orden se vuelve caos - y encontrar la lógica serena que lo devuelve a su sitio.",
    heroLine1: "Disfruto mirar más allá de la superficie de sistemas complejos, ideas y personas - siguiendo patrones ocultos hasta que el ruido se convierte en claridad.",
    expSectionTitle: "Lo que he estado haciendo",
    expTag: "Operaciones y Seguridad",
    expRoleTitle: "Gerente de Salud y Seguridad del Transporte Terrestre",
    expRoleSub: "Departamento de Seguridad y Flota (Logística de EE. UU.)",
    expDateRange: "Abr 2026 - Nov 2026",
    showDetails: "Mostrar detalles",
    hideDetails: "Ocultar detalles",
    expBullet1: "Supervisé el cumplimiento normativo de DOT y FMCSA, auditorías de seguridad de conductores y análisis de dispositivos de registro electrónico (ELD).",
    expBullet2: "Diseñé flujos estructurados de mitigación de riesgos y protocolos de prevención de incidentes.",
    expBullet3: "Coordiné informes transversales de seguridad y seguimiento cuantitativo del rendimiento.",
    eduSectionTitle: "Trayectoria educativa",
    lyceumBadge: "Liceo Académico",
    lyceumTitle: "Liceo Académico de la Universidad Internacional de Westminster en Taskent",
    lyceumSub: "Donde empezó oficialmente el hábito de pensar con estructura, estudiar economía y resolver problemas hasta tarde.",
    lyceumStep: "Base · Paso 01",
    eduBadge: "Universidad",
    eduUniTitle: "Universidad Internacional de Westminster en Taskent (WIUT)",
    eduDegree: "Administración de Empresas y Sistemas Analíticos - convirtiendo números, mercados y lógica en decisiones prácticas.",
    uniStep: "Actual · Paso 02",
    initSectionTitle: "Iniciativas",
    initBadge: "Fundador · Iniciativa Social",
    initDesc: "Una iniciativa educativa sin fines de lucro en etapa inicial enfocada en formación práctica en TI sin barreras, resiliencia psicológica y un modelo ético autosostenible.",
    initStatus: "Plataforma propia · En desarrollo"
  },
  fr: {
    legalHubLink: "Mentions légales et politiques",
    footerHelp: "Help",
    heroTitle: "Bonjour, je suis Nodirjon !",
    heroTagline: "Attiré par le rythme où l’ordre bascule dans le chaos - et par la logique discrète qui lui redonne forme.",
    heroLine1: "J’aime regarder au-delà de la surface des systèmes complexes, des idées et des gens - suivre les fils cachés jusqu’à ce que le bruit devienne clarté.",
    expSectionTitle: "Ce que j'ai fait",
    expTag: "Opérations et Sécurité",
    expRoleTitle: "Responsable Santé et Sécurité du Transport Routier",
    expRoleSub: "Département Sécurité et Flotte (Logistique États-Unis)",
    expDateRange: "Avr 2026 - Nov 2026",
    showDetails: "Voir les détails",
    hideDetails: "Masquer les détails",
    expBullet1: "Supervision de la conformité DOT et FMCSA, des audits de sécurité des conducteurs et des analyses ELD sur les opérations inter-États.",
    expBullet2: "Conception de processus structurés de gestion des risques et de protocoles de prévention des incidents.",
    expBullet3: "Coordination des rapports de sécurité transversaux et du suivi quantitatif des performances.",
    eduSectionTitle: "Parcours académique",
    lyceumBadge: "Lycée Académique",
    lyceumTitle: "Lycée Académique de l'Université internationale de Westminster à Tachkent",
    lyceumSub: "Là où l'habitude de la pensée structurée, de l'économie et des exercices tardifs a officiellement commencé.",
    lyceumStep: "Fondation · Étape 01",
    eduBadge: "Université",
    eduUniTitle: "Université internationale de Westminster à Tachkent (WIUT)",
    eduDegree: "Administration des affaires et Systèmes analytiques - transformer les chiffres et la logique en décisions concrètes.",
    uniStep: "Actuel · Étape 02",
    initSectionTitle: "Initiatives",
    initBadge: "Fondateur · Initiative Sociale",
    initDesc: "Une initiative éducative à but non lucratif en phase de lancement dédiée à la formation IT appliquée sans barrière, au soutien psychologique et à un modèle éthique autonome.",
    initStatus: "Plateforme dédiée · En cours"
  },
  de: {
    legalHubLink: "Rechtliches & Richtlinien",
    footerHelp: "Help",
    heroTitle: "Hallo, ich bin Nodirjon!",
    heroTagline: "Mich fasziniert der Rhythmus, in dem Ordnung ins Chaos kippt - und die stille Logik, die alles wieder zusammenführt.",
    heroLine1: "Ich schaue gern hinter die Oberfläche komplexer Systeme, Ideen und Menschen - und verfolge verborgene Muster, bis aus Rauschen Klarheit wird.",
    expSectionTitle: "Was ich bisher gemacht habe",
    expTag: "Betrieb & Sicherheit",
    expRoleTitle: "Manager für Gesundheit und Sicherheit im Straßentransport",
    expRoleSub: "Abteilung Sicherheit & Fuhrpark (US-Logistik)",
    expDateRange: "Apr 2026 - Nov 2026",
    showDetails: "Details anzeigen",
    hideDetails: "Details ausblenden",
    expBullet1: "Verantwortung für DOT- und FMCSA-Compliance, Sicherheitsaudits für Fahrer und ELD-Analysen im bundesstaatenübergreifenden Betrieb.",
    expBullet2: "Entwicklung strukturierter Risikominimierungsprozesse und Präventionsprotokolle zur Reduzierung von Verstößen.",
    expBullet3: "Koordination bereichsübergreifender Sicherheitsberichte und quantitativer Leistungskennzahlen.",
    eduSectionTitle: "Bildungsweg",
    lyceumBadge: "Akademisches Lyzeum",
    lyceumTitle: "Akademisches Lyzeum der Westminster International University in Taschkent",
    lyceumSub: "Wo die Gewohnheit für strukturiertes Denken, Wirtschaft und späte Aufgaben offiziell begann.",
    lyceumStep: "Basis · Schritt 01",
    eduBadge: "Universität",
    eduUniTitle: "Westminster International University in Taschkent (WIUT)",
    eduDegree: "Betriebswirtschaft & Analytische Systeme - Zahlen, Märkte und Logik in praktische Entscheidungen übersetzen.",
    uniStep: "Aktuell · Schritt 02",
    initSectionTitle: "Initiativen",
    initBadge: "Gründer · Soziale Initiative",
    initDesc: "Eine gemeinnützige Bildungsinitiative im Aufbau für barrierefreie praxisnahe IT-Ausbildung, psychologische Stärke und ein faires, selbsttragendes Modell.",
    initStatus: "Eigene Plattform · In Arbeit"
  },
  it: {
    legalHubLink: "Note legali e policy",
    footerHelp: "Help",
    heroTitle: "Ciao, sono Nodirjon!",
    heroTagline: "Attratto dal ritmo in cui l’ordine diventa caos - e dalla logica silenziosa che lo riporta in equilibrio.",
    heroLine1: "Mi piace guardare oltre la superficie di sistemi complessi, idee e persone - seguendo trame nascoste finché il rumore non diventa chiarezza.",
    expSectionTitle: "Cosa ho fatto finora",
    expTag: "Operazioni e Sicurezza",
    expRoleTitle: "Responsabile Salute e Sicurezza del Trasporto Stradale",
    expRoleSub: "Dipartimento Sicurezza e Flotta (Logistica USA)",
    expDateRange: "Apr 2026 - Nov 2026",
    showDetails: "Mostra dettagli",
    hideDetails: "Nascondi dettagli",
    expBullet1: "Gestione della conformità DOT e FMCSA, audit sulla sicurezza dei conducenti e analisi dei dati ELD sulle flotte interstatali.",
    expBullet2: "Progettazione di flussi strutturati di mitigazione del rischio e protocolli di prevenzione degli incidenti.",
    expBullet3: "Coordinamento della reportistica sulla sicurezza e del monitoraggio quantitativo delle prestazioni.",
    eduSectionTitle: "Percorso di studi",
    lyceumBadge: "Liceo Accademico",
    lyceumTitle: "Liceo Accademico della Westminster International University di Tashkent",
    lyceumSub: "Dove è iniziata ufficialmente l'abitudine al pensiero strutturato, all'economia e allo studio fino a tardi.",
    lyceumStep: "Base · Fase 01",
    eduBadge: "Università",
    eduUniTitle: "Westminster International University di Tashkent (WIUT)",
    eduDegree: "Economia Aziendale e Sistemi Analitici - trasformare numeri, mercati e logica in decisioni concrete.",
    uniStep: "Attuale · Fase 02",
    initSectionTitle: "Iniziative",
    initBadge: "Fondatore · Iniziativa Sociale",
    initDesc: "Un'iniziativa educativa non profit in fase iniziale dedicata alla formazione IT pratica senza barriere, alla resilienza psicologica e a un modello etico autosufficiente.",
    initStatus: "Piattaforma dedicata · In corso"
  },
  zh: {
    legalHubLink: "法律声明与政策",
    footerHelp: "Help",
    heroTitle: "你好，我是 Nodirjon！",
    heroTagline: "我着迷于秩序滑向混沌的节律 - 也享受寻找那条让一切重归清晰的安静逻辑。",
    heroLine1: "我喜欢透过复杂系统、想法与人的表象向内观察 - 顺着隐藏的脉络梳理，直到喧嚣沉淀为澄明。",
    expSectionTitle: "实践经历",
    expTag: "运营与安全",
    expRoleTitle: "道路运输健康与安全经理",
    expRoleSub: "安全与车队部门（美国物流）",
    expDateRange: "2026年4月 - 2026年11月",
    showDetails: "查看详情",
    hideDetails: "收起详情",
    expBullet1: "负责跨州车队运营的 DOT 与 FMCSA 合规管理、驾驶员安全审计及电子日志（ELD）数据分析。",
    expBullet2: "构建结构化风险缓解决策流程与事故预防规范，降低违规率并提升车队可靠性。",
    expBullet3: "统筹跨部门安全汇报与定量绩效追踪，支持调度与管理团队决策。",
    eduSectionTitle: "求学轨迹",
    lyceumBadge: "学术高中",
    lyceumTitle: "塔什干威斯敏斯特国际大学附属学术高中（ALWIUT）",
    lyceumSub: "结构化思维、经济学思维和深夜刷题习惯正式启航的地方。",
    lyceumStep: "基础 · 第一站",
    eduBadge: "大学",
    eduUniTitle: "塔什干威斯敏斯特国际大学（WIUT）",
    eduDegree: "工商管理与分析系统 - 把数据、市场规律与逻辑转化为务实决策。",
    uniStep: "当前 · 第二站",
    initSectionTitle: "社会与独立项目",
    initBadge: "发起人 · 社会公益倡议",
    initDesc: "一个处于早期阶段的非营利教育项目，致力于提供零门槛实用 IT 培训、心理支持以及可持续的伦理自循环机制。",
    initStatus: "独立平台 · 建设中"
  },
  ar: {
    legalHubLink: "المعلومات القانونية والسياسات",
    footerHelp: "Help",
    heroTitle: "مرحبًا، أنا نوديرجون!",
    heroTagline: "يشدّني ذلك الإيقاع الذي يتحوّل فيه النظام إلى فوضى - والبحث عن المنطق الهادئ الذي يعيده إلى توازنه.",
    heroLine1: "أستمتع بالنظر إلى ما وراء سطح الأنظمة المعقدة والأفكار والناس - وتتبع الخيوط الخفية حتى يهدأ الضجيج ويتحول إلى وضوح.",
    expSectionTitle: "ما الذي كنت أعمل عليه",
    expTag: "العمليات والسلامة",
    expRoleTitle: "مدير الصحة والسلامة للنقل البري",
    expRoleSub: "قسم السلامة والأسطول (لوجستيات الولايات المتحدة)",
    expDateRange: "أبريل 2026 - نوفمبر 2026",
    showDetails: "عرض التفاصيل",
    hideDetails: "إخفاء التفاصيل",
    expBullet1: "الإشراف على الامتثال للوائح DOT وFMCSA وتدقيق سلامة السائقين وتحليلات سجلات القيادة الإلكترونية (ELD).",
    expBullet2: "تصميم مسارات منظمة لتقليل المخاطر وبروتوكولات منع الحوادث وتحسين موثوقية الأسطول.",
    expBullet3: "تنسيق تقارير السلامة بين الأقسام ومتابعة الأداء الكمي لفرق التشغيل والإدارة.",
    eduSectionTitle: "المسار التعليمي",
    lyceumBadge: "الثانوية الأكاديمية",
    lyceumTitle: "الثانوية الأكاديمية التابعة لجامعة وستمنستر الدولية في طشقند",
    lyceumSub: "حيث بدأت رسميًا عادة التفكير المنظم ودراسة الاقتصاد وحل المسائل حتى ساعات متأخرة.",
    lyceumStep: "الأساس · المرحلة 01",
    eduBadge: "الجامعة",
    eduUniTitle: "جامعة وستمنستر الدولية في طشقند (WIUT)",
    eduDegree: "إدارة الأعمال والأنظمة التحليلية - تحويل الأرقام والأسواق والمنطق إلى قرارات عملية.",
    uniStep: "الحالي · المرحلة 02",
    initSectionTitle: "المبادرات",
    initBadge: "مؤسس · مبادرة اجتماعية",
    initDesc: "مبادرة تعليمية غير ربحية في مراحلها الأولى تركز على التدريب التقني التطبيقي دون عوائق، والدعم النفسي، ونموذج استدامة أخلاقي.",
    initStatus: "منصة مستقلة · قيد التطوير"
  },
  tr: {
    legalHubLink: "Yasal Bilgiler ve Politikalar",
    footerHelp: "Help",
    heroTitle: "Merhaba, ben Nodirjon!",
    heroTagline: "Düzenin kaosa dönüştüğü o ritim - ve her şeyi yeniden yerine oturtan sakin mantığı bulmak bana yakın geliyor.",
    heroLine1: "Karmaşık sistemlerin, fikirlerin ve insanların yüzeyinin ötesine bakmayı - gürültü berraklığa dönüşene dek gizli örüntüleri izlemeyi seviyorum.",
    expSectionTitle: "Neler Yaptım",
    expTag: "Operasyon ve Güvenlik",
    expRoleTitle: "Karayolu Taşımacılığı Sağlık ve Güvenlik Müdürü",
    expRoleSub: "Güvenlik ve Filo Departmanı (ABD Lojistiği)",
    expDateRange: "Nis 2026 - Kas 2026",
    showDetails: "Detayları göster",
    hideDetails: "Detayları gizle",
    expBullet1: "Eyaletler arası filo operasyonlarında DOT ve FMCSA mevzuat uyumu, sürücü güvenlik denetimleri ve ELD analizlerini yönettim.",
    expBullet2: "İhlalleri azaltan ve filo güvenilirliğini artıran yapılandırılmış risk azaltma ve olay önleme protokolleri oluşturdum.",
    expBullet3: "Sevkiyat ve yönetim ekipleri için çapraz güvenlik raporlaması ve nicel performans takibini koordine ettim.",
    eduSectionTitle: "Eğitim Yolculuğu",
    lyceumBadge: "Akademik Lise",
    lyceumTitle: "Taşkent Westminster Uluslararası Üniversitesi Akademik Lisesi",
    lyceumSub: "Yapılandırılmış düşünme, ekonomi ve gece geç saatlere kadar problem çözme alışkanlığının resmen başladığı yer.",
    lyceumStep: "Temel · Adım 01",
    eduBadge: "Üniversite",
    eduUniTitle: "Taşkent Westminster Uluslararası Üniversitesi (WIUT)",
    eduDegree: "İşletme Yönetimi ve Analitik Sistemler - sayıları, piyasaları ve mantığı pratik kararlara dönüştürmek.",
    uniStep: "Güncel · Adım 02",
    initSectionTitle: "Girişimler",
    initBadge: "Kurucu · Sosyal Girişim",
    initDesc: "Erken aşamadaki kâr amacı gütmeyen bir eğitim girişimi: engelsiz uygulamalı BT eğitimi, psikolojik dayanıklılık ve etik, kendi kendini sürdüren destek modeli.",
    initStatus: "Ayrı platform · Hazırlanıyor"
  }
};

let currentLang = localStorage.getItem("site_lang") || "en";
let currentTheme = localStorage.getItem("site_theme") || "dark";

function getDict(langCode = currentLang) {
  return TRANSLATIONS[langCode] || TRANSLATIONS.en;
}

function renderLanguageOptions() {
  const langMenu = document.getElementById("langMenu");
  if (!langMenu) return;
  langMenu.innerHTML = LANGUAGES.map(lang => `
    <button type="button" data-lang="${lang.code}" class="lang-option w-full text-start px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between gap-2 cursor-pointer ${lang.code === currentLang ? "font-semibold" : ""}" style="${lang.code === currentLang ? "background: var(--accent-soft); color: var(--accent);" : ""}">
      <span>${lang.label}</span>
      ${lang.code === currentLang ? "<span>✓</span>" : ""}
    </button>
  `).join("");
}

function updateLocalizedDate() {
  const liveDateEl = document.getElementById("liveDate");
  if (!liveDateEl) return;
  const langObj = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];
  const now = new Date();
  try {
    const weekday = new Intl.DateTimeFormat(langObj.locale, { weekday: "long" }).format(now);
    const monthDay = new Intl.DateTimeFormat(langObj.locale, { month: "long", day: "numeric" }).format(now);
    liveDateEl.textContent = `${weekday.charAt(0).toUpperCase() + weekday.slice(1)},
${monthDay.charAt(0).toUpperCase() + monthDay.slice(1)}`;
  } catch (e) {
    liveDateEl.textContent = "Thursday,
December 3";
  }
}

function setLanguage(langCode) {
  if (!TRANSLATIONS[langCode]) langCode = "en";
  currentLang = langCode;
  try { localStorage.setItem("site_lang", langCode); } catch (e) {}

  const langObj = LANGUAGES.find(l => l.code === langCode) || LANGUAGES[0];
  const dict = getDict(langCode);

  document.documentElement.setAttribute("lang", langCode);
  document.documentElement.setAttribute("dir", langObj.dir);

  const legalPageLink = document.getElementById("legalPageLink");
  if (legalPageLink) legalPageLink.href = getLegalDocUrl(langCode);

  const currentLangCode = document.getElementById("currentLangCode");
  if (currentLangCode) currentLangCode.textContent = langCode.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const expDetailsBody = document.getElementById("expDetailsBody");
  const expDetailsLabel = document.getElementById("expDetailsLabel");
  if (expDetailsBody && expDetailsLabel) {
    const isDetailsOpen = expDetailsBody.classList.contains("open");
    expDetailsLabel.textContent = isDetailsOpen ? dict.hideDetails : dict.showDetails;
  }

  updateLocalizedDate();
  renderLanguageOptions();
}

function setTheme(theme) {
  currentTheme = theme === "light" ? "light" : "dark";
  try { localStorage.setItem("site_theme", currentTheme); } catch (e) {}
  document.documentElement.setAttribute("data-theme", currentTheme);

  const sunIcon = document.getElementById("themeIconSun");
  const moonIcon = document.getElementById("themeIconMoon");
  if (sunIcon && moonIcon) {
    sunIcon.classList.toggle("hidden", currentTheme === "light");
    moonIcon.classList.toggle("hidden", currentTheme === "dark");
  }
}

function closeLangPopover() {
  const langPopover = document.getElementById("langPopover");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const langChevron = document.getElementById("langChevron");
  if (langPopover) {
    langPopover.classList.remove("dropdown-visible");
    langPopover.classList.add("dropdown-hidden");
  }
  if (langToggleBtn) {
    langToggleBtn.setAttribute("aria-expanded", "false");
  }
  if (langChevron) {
    langChevron.style.transform = "rotate(0deg)";
  }
}

function revealVisibleElements() {
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  document.querySelectorAll(".reveal-scroll").forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 1.15 && rect.bottom > -120) {
      el.classList.add("is-visible");
    }
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.01, rootMargin: "0px 0px 80px 0px" });

function triggerScrollReveals() {
  document.querySelectorAll(".reveal-scroll").forEach(el => {
    revealObserver.observe(el);
  });
  revealVisibleElements();
  setTimeout(revealVisibleElements, 150);
}

window.addEventListener("scroll", revealVisibleElements, { passive: true });
window.addEventListener("resize", revealVisibleElements, { passive: true });

document.addEventListener("click", (e) => {
  const target = e.target;

  if (target.closest("#themeToggleBtn")) {
    setTheme(currentTheme === "dark" ? "light" : "dark");
    return;
  }

  if (target.closest("#langToggleBtn")) {
    e.stopPropagation();
    const langPopover = document.getElementById("langPopover");
    const langToggleBtn = document.getElementById("langToggleBtn");
    const langChevron = document.getElementById("langChevron");
    const isOpen = langPopover && langPopover.classList.contains("dropdown-visible");
    closeLangPopover();
    if (!isOpen && langPopover) {
      langPopover.classList.remove("dropdown-hidden");
      langPopover.classList.add("dropdown-visible");
      if (langToggleBtn) langToggleBtn.setAttribute("aria-expanded", "true");
      if (langChevron) langChevron.style.transform = "rotate(180deg)";
    }
    return;
  }

  const langOption = target.closest(".lang-option");
  if (langOption) {
    setLanguage(langOption.getAttribute("data-lang"));
    closeLangPopover();
    return;
  }

  const expToggle = target.closest("#expDetailsToggle");
  if (expToggle) {
    const expDetailsBody = document.getElementById("expDetailsBody");
    const expDetailsChevron = document.getElementById("expDetailsChevron");
    const expDetailsLabel = document.getElementById("expDetailsLabel");
    if (expDetailsBody) {
      const isOpen = expDetailsBody.classList.toggle("open");
      expToggle.setAttribute("aria-expanded", String(isOpen));
      if (expDetailsChevron) expDetailsChevron.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
      const dict = getDict(currentLang);
      if (expDetailsLabel) expDetailsLabel.textContent = isOpen ? dict.hideDetails : dict.showDetails;
    }
    return;
  }

  if (!target.closest("#langDropdownWrap")) {
    closeLangPopover();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLangPopover();
  }
});

setLanguage(currentLang);
setTheme(currentTheme);
triggerScrollReveals();

// Subtle 3D tilt interaction on cards for pointer devices
document.querySelectorAll(".card-3d").forEach(card => {
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = (x * 4).toFixed(2);
    const rotateX = (-y * 4).toFixed(2);
    card.style.transform = `translate3d(0, -6px, 14px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});
