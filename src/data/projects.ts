import type { ProjectItem } from '../types/portfolio';

/**
 * ============================================================================
 * PROJE VİTRİNİ — TEK KAYNAK DOSYASI (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Mehmet Çakır / Ceriicode gerçek projeleri:
 * - Web & Ürün: RandevuPro, Ajandam
 * - Otomasyon & Denetim: RuhsatQrOtomasyon (Noter QR), Dijital & Mevzuat Denetimi
 * - Mobil & Indie Oyunlar: Google Play Eğitim Serisi, itch.io Koleksiyonu
 * ============================================================================
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'randevupro',
    index: '01',
    slug: 'randevupro-akilli-randevu-sistemi',
    title: {
      tr: 'RandevuPro — Akıllı Randevu Sistemi',
      en: 'RandevuPro — Multi-Sector Booking Platform',
    },
    subtitle: {
      tr: 'Çok işletmeli, KVKK uyumlu, PWA destekli akıllı randevu ve esnaf yönetim web uygulaması',
      en: 'Multi-tenant, KVKK-compliant PWA booking & business management web platform',
    },
    category: 'web',
    year: '2026',
    status: 'live',
    featured: true,
    artworkVariant: 'architecture',
    accentColor: '#D89B5B',
    role: {
      tr: 'Ürün Tasarımı & Full-Stack Geliştirme',
      en: 'Product Design & Full-Stack Engineering',
    },
    summary: {
      tr: 'Yerel işletmeler için sıfırdan geliştirilen çok sektörlü web randevu platformu. Oto servis, oto yıkama, berber, güzellik merkezi ve klinik/sağlık şablonlarını tek çekirdekte toplar; çevrimdışı vektörel QR kod, öğle molası/tampon süre mantığı ve randevu takip kodu sunar.',
      en: 'A multi-sector web booking platform built for local businesses—covering auto service, detailing, barbers, salons, and clinics in one core with offline vector QR codes, buffer rules, and tracking IDs.',
    },
    challenge: {
      tr: 'Telefon trafiğinde kaybolan randevuları, aynı saate çifte kayıt riskini ve müşterilerin telefon/plaka gibi kişisel verilerinin açıkta kalma sorununu sıfır abonelik maliyetiyle çözmek.',
      en: 'Eliminating missed phone bookings, double-booking race conditions, and exposed personal customer fields while keeping operating overhead near zero.',
    },
    solution: {
      tr: 'Supabase Postgres üzerinde btree_gist kısıtıyla veritabanı seviyesinde çifte randevu engeli ve sıkı RLS kuruldu: müşteriler yalnızca anonim dolu saatleri görür, kişisel veriler dışarıdan asla okunamaz. Çevrimdışı QR, Honeypot + hız sınırı spam koruması ve PWA Service Worker eklendi.',
      en: 'Engineered strict Supabase RLS policies where public visitors only see anonymized busy slots, backed by Postgres btree_gist constraints to physically prevent double bookings—paired with offline SVG QR generation and PWA caching.',
    },
    highlights: {
      tr: [
        '5 hazır sektör şablonu (Oto Servis, Oto Yıkama, Berber, Güzellik, Klinik/Sağlık)',
        'PostgreSQL btree_gist ile veritabanı seviyesinde kesin çifte randevu engeli',
        'KVKK uyumlu RLS: ad, telefon, plaka ve işletme PIN verileri dışarıya kapalı',
        'Takip kodu (RND-XXXX), mola/tampon süre, no-show takibi ve PWA desteği',
      ],
      en: [
        '5 ready-to-launch vertical templates (Auto Service, Detailing, Barber, Salon, Clinic)',
        'Database-level double-booking prevention via Postgres btree_gist exclusion constraints',
        'Strict KVKK-aligned Row Level Security isolating personal contact and vehicle data',
        'Tracking codes (RND-XXXX), buffer/lunch rules, no-show alerts, and offline PWA support',
      ],
    },
    stack: ['JavaScript', 'Supabase', 'PostgreSQL RLS', 'PWA', 'SVG QR'],
    metrics: [
      { label: { tr: 'Sektör Şablonu', en: 'Verticals' }, value: '5' },
      { label: { tr: 'Çakışma Riski', en: 'Double-Book' }, value: '0%' },
      { label: { tr: 'Sürüm', en: 'Release' }, value: 'v3.0.5' },
    ],
  },
  {
    id: 'ajandam',
    index: '02',
    slug: 'ajandam-sifreli-planlama-panosu',
    title: {
      tr: 'Ajandam — Kişisel & Ortak Planlama',
      en: 'Ajandam — Encrypted Personal & Shared Planner',
    },
    subtitle: {
      tr: 'Cloudflare Workers + D1 üzerinde çalışan, sürükle-bırak kâğıt panolu ve Web Push uyarılı planlama uygulaması',
      en: 'Edge-deployed Cloudflare Workers + D1 planner with tactile sticky-note shelves & Web Push reminders',
    },
    category: 'web',
    year: '2026',
    status: 'live',
    featured: true,
    artworkVariant: 'planner',
    accentColor: '#C9A46C',
    role: {
      tr: 'Mimari, Güvenlik & Full-Stack Geliştirme',
      en: 'Architecture, Security & Full-Stack Engineering',
    },
    summary: {
      tr: 'Masaüstü ve mobilde aynı verilerle çalışan, dokunsal kâğıt pano deneyimine sahip kişisel ve ortak planlama uygulaması. Tamamlanan işler sürüklenebilir raflara ve arşive taşınır; bitmeyen görevler el ile verilen sırayı koruyarak ertesi güne otomatik devreder.',
      en: 'A cross-device personal and shared planning workspace with tactile note boards, completion shelves, and order-preserving automatic daily rollover—running on Cloudflare Workers and D1.',
    },
    challenge: {
      tr: 'Kişisel görevlerin gizliliğini korurken, yalnızca karşılıklı onaylı arkadaşlar arasında ortak görev/not panoları, saatli Web Push hatırlatmaları ve güçlü PIN güvenliği sunmak.',
      en: 'Balancing private daily planning with mutually approved shared boards, scheduled Web Push alerts, offline readability, and hardened PIN authentication.',
    },
    solution: {
      tr: 'Cloudflare Workers + D1 üzerine ayrı anahtarlarla mühürlenmiş PIN güvenliği (artan bekleme koruması), karşılıklı onay gerektiren ortak panolar, otomatik günlük yedekler, çevrimdışı okuma modu ve Apple/Google destekli Web Push zamanlayıcısı inşa edildi.',
      en: 'Built on Cloudflare Workers and D1 with externally sealed PIN verification, progressive lockout, mutual-consent shared boards, automated daily backups, offline read mode, and Apple/Google Web Push delivery.',
    },
    highlights: {
      tr: [
        'Sürükle-bırak renkli kâğıt panosu, 3 raf, arşiv dolabı ve ses/animasyon hissi',
        'Bitmeyen görevlerin sırayı bozmadan ertesi güne otomatik devri ve geri alma',
        'Karşılıklı onaylı arkadaşlık, ortak grup panoları, yorum ve işlem geçmişi',
        'Veritabanı dışı anahtarla mühürlü PIN güvenliği, kurtarma kodu ve Web Push',
      ],
      en: [
        'Tactile drag-and-drop note board with 3 shelves, archive cabinet, and subtle audio cues',
        'Order-preserving automatic task rollover to the next day with quick undo',
        'Mutual-approval friendships, shared group boards, comments, and activity history',
        'Key-sealed PIN protection, recovery codes, offline read mode, and Web Push alerts',
      ],
    },
    stack: ['Cloudflare Workers', 'D1 SQLite', 'Web Push', 'PWA', 'PIN Security'],
    metrics: [
      { label: { tr: 'Altyapı', en: 'Runtime' }, value: 'Edge' },
      { label: { tr: 'Test Paketi', en: 'Test Suite' }, value: '13+' },
      { label: { tr: 'Bildirim', en: 'Alerts' }, value: 'Web Push' },
    ],
  },
  {
    id: 'noter-ruhsat-qr',
    index: '03',
    slug: 'ruhsat-qr-noter-otomasyonu',
    title: {
      tr: 'RuhsatQrOtomasyon — Noter & Ruhsat Otomasyonu',
      en: 'RuhsatQrOtomasyon — Notary & Vehicle QR Automation',
    },
    subtitle: {
      tr: 'Noterliklerde aktif çalışan, USB QR okuyucu ve TNB/ARTES ekranlarını saniyeler içinde dolduran masaüstü otomasyonu',
      en: 'Production Windows desktop automation parsing USB QR scans directly into TNB/ARTES notary screens',
    },
    category: 'ai',
    year: '2026',
    status: 'live',
    featured: true,
    artworkVariant: 'notary',
    accentColor: '#D89B5B',
    role: {
      tr: 'Sistem Mimarisi, Win32 Hook & Ürün Geliştirme',
      en: 'Systems Architecture, Win32 Hook & Product Delivery',
    },
    summary: {
      tr: 'Noterlik gişelerinde her gün yüzlerce kez tekrarlanan plaka, T.C. kimlik ve seri numarası girişini tek bir QR okutmaya indiren sistem tepsisi (tray) otomasyon yazılımı. Gerçek noterlik bilgisayarlarında, Q ve F klavye düzenlerinde kesintisiz üretimde kullanılıyor.',
      en: 'A Windows tray automation utility used daily in notary offices—turning repetitive license plate, ID, and serial number entry into a single barcode/QR scan across Q and F keyboard layouts.',
    },
    challenge: {
      tr: 'Kullanıcının normal yazım hızını, kısayollarını veya F klavye düzenini bozmadan USB QR okuyucuyu global olarak yakalamak; açık Chrome ekranını hatasız tanıyıp yanlış sayfaya veri yazılmasını engellemek.',
      en: 'Capturing USB QR scanner input globally without interfering with normal typing, shortcuts, or Turkish F-keyboard layouts—while accurately detecting the active browser screen before injecting fields.',
    },
    solution: {
      tr: 'Ayrı iş parçacığında çalışan v6 düşük seviye klavye kancası (WH_KEYBOARD_LL), Windows UI Automation tabanlı Chrome URL algılayıcı (7 farklı NBS/ARTES akışı), HWID + USB VID/PID donanım lisansı ve sessiz otomatik güncelleme motoru geliştirildi.',
      en: 'Engineered a dedicated-thread low-level keyboard hook (v6), Windows UI Automation browser context detector covering 7 NBS/ARTES workflows, SHA-256 hardware-bound licensing, and an automated self-updater.',
    },
    highlights: {
      tr: [
        'Ruhsat QR (SeriNo-Plaka-TC) ve Noter JSON QR biçimlerini anlık ayrıştırma',
        'UI Automation ile 7 farklı TNB / NBS / ARTES ekranını tanıma ve yanlış sayfa koruması',
        'Q ve F klavyede sıfır yavaşlama, kısayol ve karakter kaybı olmadan çalışma',
        'HWID donanım lisansı, USB okuyucu kısıtı ve uzaktan otomatik güncelleme (v1.0.8)',
      ],
      en: [
        'Real-time parsing of both Vehicle Registration QR and Notary JSON QR payloads',
        'Windows UI Automation context matching across 7 TNB/NBS/ARTES web workflows',
        'Zero typing lag across both Q and Turkish F keyboards in live 8-seat notary deployment',
        'Hardware-ID licensing, USB VID/PID validation, and automatic release updates (v1.0.8)',
      ],
    },
    stack: ['C# .NET', 'WinForms', 'Win32 Hook', 'UI Automation', 'Auto-Updater'],
    metrics: [
      { label: { tr: 'Aktif Kurulum', en: 'Live Seats' }, value: '8+ PC' },
      { label: { tr: 'Desteklenen Ekran', en: 'Workflows' }, value: '7 Screen' },
      { label: { tr: 'Klavye', en: 'Layouts' }, value: 'Q & F' },
    ],
  },
  {
    id: 'dijital-denetim-analiz',
    index: '04',
    slug: 'web-guvenlik-mevzuat-denetim-sistemi',
    title: {
      tr: 'Web, Güvenlik & Mevzuat Denetim Sistemi',
      en: 'Web, Security & Compliance Audit Practice',
    },
    subtitle: {
      tr: 'İşletme ve klinik sitelerindeki teknik, KVKK, mevzuat ve UX eksiklerini kanıtla tespit edip çözüm üreten inceleme hattı',
      en: 'Evidence-based auditing pipeline detecting technical, privacy, regulatory & UX gaps—delivered with fixes',
    },
    category: 'ai',
    year: '2026',
    status: 'live',
    featured: true,
    artworkVariant: 'audit',
    accentColor: '#E08B5A',
    role: {
      tr: 'Teknik Denetim, Güvenlik Analizi & Çözüm Sunumu',
      en: 'Technical Auditing, Security Review & Remediation',
    },
    summary: {
      tr: 'Mevcut web siteleri, uygulamalar ve dijital araçlar üzerinde derinlemesine canlı inceleme yapıp eksikleri belgeleyen sistematik denetim pratiği. Yalnızca hata listesi değil; düzeltilmiş örnek arayüz, yönetmelik/ceza risk özeti ve görsel öneri sunumu birlikte teslim edilir.',
      en: 'A systematic inspection practice auditing live websites, apps, and tools for broken flows, unconsented trackers, compliance risks, and UX defects—delivered with working remediation demos and clear visual briefs.',
    },
    challenge: {
      tr: 'Pek çok işletme sitesi; kırık WhatsApp/iletişim bağlantıları, onaysız analitik çerezleri, eksik KVKK aydınlatma metinleri ve güncel sektör yönetmeliklerine aykırı içerikler nedeniyle hem müşteri hem de ağır idari ceza riski taşıyor.',
      en: 'Many active business and clinic websites unknowingly ship broken conversion links, unconsented analytics cookies, missing KVKK/privacy notices, and regulatory violations that hurt trust and create legal exposure.',
    },
    solution: {
      tr: 'Canlı site ve ağ trafiği taraması, KVKK & güncel Resmî Gazete mevzuat çapraz kontrolü, harita/web çapraz doğrulamalı bölgesel eksiklik taraması (PDF raporlama) ve her bulgunun düzeltilmiş hâlini gösteren kısa görsel öneri videoları tek akışta birleştirildi.',
      en: 'Combined live DOM and network traffic inspection, KVKK & regulatory cross-checking, regional web/booking gap discovery reports (PDF), and concise remediation videos paired with working demo builds.',
    },
    highlights: {
      tr: [
        'Kırık WhatsApp/telefon linkleri, onaysız çerez (_ga) ve eksik KVKK formlarının canlı tespiti',
        'Sağlık ve ticari web siteleri için güncel yönetmelik, veri güvenliği ve içerik uyum denetimi',
        'Bölgesel işletme taraması: Google Haritalar + web çapraz doğrulamasıyla yapısal PDF raporları',
        'Her denetim için çalışır düzeltilmiş demo arayüz ve özet öneri videosu teslimi',
      ],
      en: [
        'Live detection of broken contact/WhatsApp links, unconsented cookies, and missing KVKK notices',
        'Regulatory, security, and privacy compliance reviews tailored for clinics and local businesses',
        'Regional gap research combining Maps + web cross-verification into structured PDF reports',
        'Actionable delivery: working remediated demo builds plus visual comparison briefs',
      ],
    },
    stack: ['Security Audit', 'KVKK / Compliance', 'Network Trace', 'Playwright', 'Remediation UI'],
    metrics: [
      { label: { tr: 'Kontrol Ekseni', en: 'Audit Pillars' }, value: '4 Core' },
      { label: { tr: 'Kanıt Standardı', en: 'Evidence' }, value: '100% Live' },
      { label: { tr: 'Teslimat', en: 'Deliverable' }, value: 'Demo+PDF' },
    ],
  },
  {
    id: 'ceriicode-mobil-oyunlar',
    index: '05',
    slug: 'google-play-egitici-mobil-oyunlar',
    title: {
      tr: 'Mobil Oyun Serisi — Google Play & iOS',
      en: 'Mobile Games Series — Google Play & iOS',
    },
    subtitle: {
      tr: 'Google Play’de yayında reklamsız Türkçe eğitici oyunlar ve App Store (iOS) hazırlığındaki mobil yapımlar',
      en: 'Ad-free educational games live on Google Play alongside mobile titles prepared for the iOS App Store',
    },
    category: 'mobile',
    year: '2026',
    status: 'live',
    featured: false,
    artworkVariant: 'mobile',
    accentColor: '#B8A286',
    role: {
      tr: 'Oyun Tasarımı, Mobil Mühendislik & Mağaza Yayını',
      en: 'Game Design, Mobile Engineering & Store Publishing',
    },
    summary: {
      tr: 'Çocuklar için güvenli, reklamsız ve internetsiz çalışan Türkçe eğitici mobil oyunlar (Mira’nın Baloncukları, Ses Köprüsü, Tatlı Terazi, Rıfkı’nın Dünyası) Google Play’de yayında. Ek olarak Kepri ve Pofi Uzayda dahil mobil yapımların iOS App Store paketleri ve çok dilli mağaza varlıkları hazırlandı.',
      en: 'Safe, offline, ad-free educational mobile games for children (Mira’s Bubbles, Sound Bridge, Sweet Scale, Rıfkı’s World) live on Google Play, alongside Capacitor iOS builds including Kepri and Pofi in Space prepared for App Store launch.',
    },
    challenge: {
      tr: '3–8 yaş arası çocuklar için dikkat dağıtıcı reklamlardan uzak, tamamen çevrimdışı, dokunmatik ergonomisi yüksek ve hem Android hem iPhone/iPad ekranlarına uyumlu oyunlar üretmek.',
      en: 'Designing distraction-free, offline-capable touch games for ages 3–8 that adapt cleanly across Android phones, iPhones, and iPads with full multilingual store readiness.',
    },
    solution: {
      tr: 'Hafif HTML5 + Capacitor paketleme, özel Türkçe seslendirme ve müfredat uyumlu (ANETİL ses sırası, Sıfır Atık renkleri, sayma & toplama) bölüm tasarımı ile imzalı Android AAB ve iOS paketleri üretildi.',
      en: 'Built lightweight HTML5 + Capacitor bundles with curriculum-aligned levels, custom voiceovers, signed Android AAB releases, and localized iOS App Store packages.',
    },
    highlights: {
      tr: [
        'Google Play’de canlıda: Mira’nın Baloncukları, Ses Köprüsü, Tatlı Terazi, Rıfkı’nın Dünyası ve büyüyen katalog',
        'Tamamen internetsiz, çocuk güvenli ve sıfır dikkat dağıtıcı reklam deneyimi',
        'iOS App Store için imzalı paketler, çok dilli metinler ve iPhone/iPad ekran setleri hazır',
        'Aşağıdaki Oyun Kataloğu’ndan her oyunun mağaza sayfasına doğrudan gidilebilir',
      ],
      en: [
        'Live on Google Play: Mira’s Bubbles, Sound Bridge, Sweet Scale, Rıfkı’s World, and an expanding lineup',
        '100% offline, child-safe gameplay with zero intrusive ads',
        'Signed iOS App Store builds with localized metadata and iPhone/iPad screenshot suites ready',
        'Direct store links available right below in the Published Games Catalog',
      ],
    },
    stack: ['TypeScript', 'Capacitor', 'Android AAB', 'iOS / Xcode', 'Google Play'],
    metrics: [
      { label: { tr: 'Google Play', en: 'Google Play' }, value: 'Live' },
      { label: { tr: 'iOS', en: 'iOS' }, value: 'Ready' },
      { label: { tr: 'Çevrimdışı', en: 'Offline' }, value: '100%' },
    ],
    links: {
      play: 'https://play.google.com/store/search?q=Ceriicode&c=apps',
    },
  },
  {
    id: 'ceriicode-itch-koleksiyonu',
    index: '06',
    slug: 'itch-io-indie-oyun-koleksiyonu',
    title: {
      tr: 'Indie & Hikâyeli Oyunlar — itch.io',
      en: 'Indie & Narrative Games — itch.io',
    },
    subtitle: {
      tr: 'Tarayıcıda anında oynanabilen özgün korku, gizem ve macera oyunları (masaüstü, mobil ve oyun kolu destekli)',
      en: 'Original browser-playable horror, mystery, and narrative adventure games on itch.io',
    },
    category: 'game',
    year: '2026',
    status: 'live',
    featured: false,
    artworkVariant: 'engine',
    accentColor: '#E08B5A',
    role: {
      tr: 'Yönetmenlik, Oyun Motoru, Ses & Yayınlama',
      en: 'Direction, Game Engine, Audio & Publishing',
    },
    summary: {
      tr: 'Ocak Sönmesin, Kızıl İlmek, İki Kere Çek, Turna ve Kimse Eksik Değil başta olmak üzere itch.io’da herkese açık yayımlanan büyüyen bağımsız oyun koleksiyonu. Çok sonlu hikâyeler, atmosferik ses tasarımı ve indirmeden tarayıcıda açılan HTML5 performansıyla kurgulandı.',
      en: 'A growing catalog of publicly published indie games on itch.io—including Keep the Hearth Lit, Crimson Knot, Pull Twice, Turna, and No One Is Missing—crafted with branching endings, dense audio atmosphere, and instant browser play.',
    },
    challenge: {
      tr: 'Hiçbir indirme gerektirmeden tarayıcı içinde sinematik atmosfer, gerilim/hikâye temposu, 60 FPS akıcılık ve hem klavye/fare hem mobil dokunmatik kontrol sağlamak.',
      en: 'Delivering atmospheric tension, multi-ending storytelling, crisp 60 FPS motion, and unified desktop/touch/gamepad controls directly inside a zero-install browser package.',
    },
    solution: {
      tr: 'Özel HTML5 Canvas / 3B sahne akışları, Web Audio ses ve diyalog katmanı, TR/EN dil desteği ve doğrudan itch.io tam ekran oynanış paketleri geliştirildi.',
      en: 'Engineered custom HTML5 Canvas and 3D scene loops, procedural Web Audio and voice layers, bilingual TR/EN support, and responsive fullscreen itch.io HTML5 builds.',
    },
    highlights: {
      tr: [
        'Özgün bağımsız yapımlar ceriicode.itch.io üzerinde herkese açık ve anında oynanabilir',
        'Çok sonlu anlatı tasarımları (ör. Ocak Sönmesin, Kızıl İlmek TR/EN)',
        'Su altı 1. şahıs sesli korku (İki Kere Çek) ve gece treni 3B gizem (Kimse Eksik Değil)',
        'Aşağıdaki Oyun Kataloğu’ndan tüm oyunlara tek tıkla doğrudan ulaşılabilir',
      ],
      en: [
        'Original indie titles publicly playable right in the browser on ceriicode.itch.io',
        'Branching multi-ending narratives (Keep the Hearth Lit, bilingual Crimson Knot)',
        'Spans first-person underwater voiced horror (Pull Twice) to 3D mystery (No One Is Missing)',
        'Direct play links for every title listed in the Games Catalog below',
      ],
    },
    stack: ['HTML5 Canvas', 'Three.js', 'Web Audio', 'TypeScript', 'itch.io'],
    metrics: [
      { label: { tr: 'Platform', en: 'Platform' }, value: 'itch.io' },
      { label: { tr: 'Kare Hızı', en: 'Frame Rate' }, value: '60 FPS' },
      { label: { tr: 'Oynanış', en: 'Access' }, value: 'Instant' },
    ],
    links: {
      itch: 'https://ceriicode.itch.io',
    },
  },
];
