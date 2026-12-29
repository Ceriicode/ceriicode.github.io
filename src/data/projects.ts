import type { ProjectItem } from '../types/portfolio';

/**
 * ============================================================================
 * PROJE VİTRİNİ — TEK KAYNAK DOSYASI (SINGLE SOURCE OF TRUTH)
 * - Her proje masaüstü (16:10) ve mobil (4:5) gerçek kapak görsellerine sahiptir.
 * - Videolar PC'de yatay (16:9), mobilde dikey (9:16) olarak otomatik açılır.
 * - Kurallar: Sitede sabit oyun sayısı yazılmaz; Anneme Mektup yer almaz.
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
    imageDesktop: './projects/randevupro-desktop.jpg',
    imageMobile: './projects/randevupro-mobile.jpg',
    gallery: [
      {
        src: './gallery/randevupro-1.jpg',
        title: { tr: 'Sektör Vitrin & Giriş Ekranı', en: 'Multi-Sector Landing & Overview' },
        caption: {
          tr: 'Oto servis, berber, güzellik merkezi ve klinik şablonları tek platformda sade bir vitrinle açılır.',
          en: 'Auto service, barber, salon, and clinic templates presented through a clean, fast entry interface.',
        },
      },
      {
        src: './gallery/randevupro-2.jpg',
        title: { tr: 'Hizmet & Süre Seçimi', en: 'Service & Duration Picker' },
        caption: {
          tr: 'Müşteriler işletmenin tanımladığı hizmetleri, fiyatları ve tahmini işlem sürelerini anında görür.',
          en: 'Customers browse clear service menus with transparent pricing and estimated appointment durations.',
        },
      },
      {
        src: './gallery/randevupro-3.jpg',
        title: { tr: 'Çakışmasız Randevu Akışı', en: 'Conflict-Free Booking Flow' },
        caption: {
          tr: 'PostgreSQL btree_gist ve KVKK uyumlu RLS sayesinde dolu saatler gizlilik korunarak kapatılır.',
          en: 'Powered by Postgres btree_gist and strict RLS so busy slots are locked without leaking personal data.',
        },
      },
      {
        src: './gallery/randevupro-4.jpg',
        title: { tr: 'İşletme Paneli & Çevrimdışı QR', en: 'Merchant Panel & Offline QR' },
        caption: {
          tr: 'Esnaf günlük randevuları, onay durumlarını ve baskıya hazır vektörel QR kodlarını tek ekrandan yönetir.',
          en: 'Business owners manage daily bookings, approvals, and print-ready vector QR codes from one dashboard.',
        },
      },
    ],
    video: {
      srcDesktop: './videos/randevupro-desktop.mp4',
      srcMobile: './videos/randevupro.mp4',
      poster: './projects/randevupro-desktop.jpg',
      duration: '0:25',
    },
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
        'Hazır sektör şablonları (Oto Servis, Oto Yıkama, Berber, Güzellik, Klinik/Sağlık)',
        'PostgreSQL btree_gist ile veritabanı seviyesinde kesin çifte randevu engeli',
        'KVKK uyumlu RLS: ad, telefon, plaka ve işletme PIN verileri dışarıya kapalı',
        'Takip kodu (RND-XXXX), mola/tampon süre, no-show takibi ve PWA desteği',
      ],
      en: [
        'Ready-to-launch vertical templates (Auto Service, Detailing, Barber, Salon, Clinic)',
        'Database-level double-booking prevention via Postgres btree_gist exclusion constraints',
        'Strict KVKK-aligned Row Level Security isolating personal contact and vehicle data',
        'Tracking codes (RND-XXXX), buffer/lunch rules, no-show alerts, and offline PWA support',
      ],
    },
    stack: ['JavaScript', 'Supabase', 'PostgreSQL RLS', 'PWA', 'SVG QR'],
    metrics: [
      { label: { tr: 'Sektör Şablonu', en: 'Verticals' }, value: 'Multi' },
      { label: { tr: 'Çakışma Riski', en: 'Double-Book' }, value: '0%' },
      { label: { tr: 'Sürüm', en: 'Release' }, value: 'v3.0.6' },
    ],
    links: {
      live: 'https://ceriicode.github.io/randevupro/',
    },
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
    imageDesktop: './projects/ajandam-desktop.jpg',
    imageMobile: './projects/ajandam-mobile.jpg',
    gallery: [
      {
        src: './gallery/ajandam-1.jpg',
        title: { tr: 'Dokunsal Günlük Pano & Ahşap Raflar', en: 'Tactile Daily Board & Wooden Shelves' },
        caption: {
          tr: 'Görevler renkli kâğıtlar hâlinde panoda yer alır; tamamlanan işler sürüklenip ahşap raflara dizilir.',
          en: 'Tasks live as tactile sticky notes on the daily board; completed items drag smoothly onto wooden shelves.',
        },
      },
      {
        src: './gallery/ajandam-2.jpg',
        title: { tr: 'Görev Detayı & Alt Adım Takibi', en: 'Task Detail & Checklist Steps' },
        caption: {
          tr: 'Her kâğıt içinde alt adımlar, öncelik etiketi, hatırlatma saati ve hızlı not düzenleme bulunur.',
          en: 'Every note supports granular checklist steps, priority labels, scheduled reminders, and rich descriptions.',
        },
      },
      {
        src: './gallery/ajandam-3.jpg',
        title: { tr: 'Haftalık Planlama Görünümü', en: 'Weekly Overview Grid' },
        caption: {
          tr: 'Haftanın yedi günü sütunlar hâlinde tek bakışta izlenir; bitmeyen görevler sırasını koruyarak devreder.',
          en: 'All seven days visible side-by-side; unfinished tasks roll over automatically without breaking manual order.',
        },
      },
      {
        src: './gallery/ajandam-4.jpg',
        title: { tr: 'Gece Modu & Çıkartma Paleti', en: 'Night Mode & Sticker Palette' },
        caption: {
          tr: 'Göz yormayan koyu çalışma teması ve kâğıtların üzerine yerleştirilebilen el çizimi çıkartmalar.',
          en: 'Eye-friendly dark theme paired with a curated palette of playful stickers you can pin onto any card.',
        },
      },
      {
        src: './gallery/ajandam-5.jpg',
        title: { tr: 'Şifreli Yedekler & PIN Güvenliği', en: 'Encrypted Backups & PIN Security' },
        caption: {
          tr: 'Otomatik günlük şifreli yedekler, kurtarma kodu ve Cloudflare Workers üzerinde mühürlü PIN doğrulaması.',
          en: 'Automated encrypted daily snapshots, recovery codes, and key-sealed PIN verification on Cloudflare Workers.',
        },
      },
    ],
    video: {
      srcDesktop: './videos/ajandam.mp4',
      srcMobile: './videos/ajandam-mobile.mp4',
      poster: './videos/ajandam.jpg',
      duration: '0:16',
    },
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
        'Sürükle-bırak renkli kâğıt panosu, raflar, arşiv dolabı ve ses/animasyon hissi',
        'Bitmeyen görevlerin sırayı bozmadan ertesi güne otomatik devri ve geri alma',
        'Karşılıklı onaylı arkadaşlık, ortak grup panoları, yorum ve işlem geçmişi',
        'Veritabanı dışı anahtarla mühürlü PIN güvenliği, kurtarma kodu ve Web Push',
      ],
      en: [
        'Tactile drag-and-drop note board with shelves, archive cabinet, and subtle audio cues',
        'Order-preserving automatic task rollover to the next day with quick undo',
        'Mutual-approval friendships, shared group boards, comments, and activity history',
        'Key-sealed PIN protection, recovery codes, offline read mode, and Web Push alerts',
      ],
    },
    stack: ['Cloudflare Workers', 'D1 SQLite', 'Web Push', 'PWA', 'PIN Security'],
    metrics: [
      { label: { tr: 'Altyapı', en: 'Runtime' }, value: 'Edge' },
      { label: { tr: 'Güvenlik', en: 'Auth' }, value: 'Sealed PIN' },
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
    imageDesktop: './projects/noter-qr-desktop.jpg',
    imageMobile: './projects/noter-qr-mobile.jpg',
    gallery: [
      {
        src: './gallery/noter-1.jpg',
        title: { tr: 'Tek QR ile NBS Form Doldurma', en: 'Instant NBS Form Auto-Fill' },
        caption: {
          tr: 'USB QR okuyucu ruhsatı okuttuğu anda plaka, T.C. kimlik ve seri numarası ilgili NBS alanlarına otomatik yazılır.',
          en: 'Scanning a vehicle registration QR instantly parses and populates plate, ID, and serial fields inside NBS.',
        },
      },
      {
        src: './gallery/noter-2.jpg',
        title: { tr: 'ARTES & TNB Ekran Algılama', en: 'ARTES & TNB Context Detection' },
        caption: {
          tr: 'Windows UI Automation açık Chrome sekmesini tanır ve yanlış sayfaya veri gönderilmesini tamamen engeller.',
          en: 'Windows UI Automation verifies the active Chrome tab before filling, preventing accidental cross-screen input.',
        },
      },
      {
        src: './gallery/noter-3.jpg',
        title: { tr: 'Sıfır Elle Yazma, Q & F Klavye Uyumlu', en: 'Zero Typing Errors on Q & F Keyboards' },
        caption: {
          tr: 'Ayrı iş parçacığında çalışan v6 klavye kancası normal yazımı yavaşlatmadan hatasız aktarım yapar.',
          en: 'Dedicated-thread v6 keyboard hook delivers zero-error entry without disrupting normal Q or F keyboard typing.',
        },
      },
    ],
    video: {
      srcDesktop: './videos/noter-qr.mp4',
      srcMobile: './videos/noter-qr-mobile.mp4',
      poster: './videos/noter-qr.jpg',
      duration: '0:25',
    },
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
      tr: 'Ayrı iş parçacığında çalışan v6 düşük seviye klavye kancası (WH_KEYBOARD_LL), Windows UI Automation tabanlı Chrome URL algılayıcı (NBS/ARTES akışları), HWID + USB VID/PID donanım lisansı ve sessiz otomatik güncelleme motoru geliştirildi.',
      en: 'Engineered a dedicated-thread low-level keyboard hook (v6), Windows UI Automation browser context detector covering NBS/ARTES workflows, SHA-256 hardware-bound licensing, and an automated self-updater.',
    },
    highlights: {
      tr: [
        'Ruhsat QR (SeriNo-Plaka-TC) ve Noter JSON QR biçimlerini anlık ayrıştırma',
        'UI Automation ile TNB / NBS / ARTES ekranlarını tanıma ve yanlış sayfa koruması',
        'Q ve F klavyede sıfır yavaşlama, kısayol ve karakter kaybı olmadan çalışma',
        'HWID donanım lisansı, USB okuyucu kısıtı ve uzaktan otomatik güncelleme (v1.0.8)',
      ],
      en: [
        'Real-time parsing of both Vehicle Registration QR and Notary JSON QR payloads',
        'Windows UI Automation context matching across TNB/NBS/ARTES web workflows',
        'Zero typing lag across both Q and Turkish F keyboards in live notary deployment',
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
      tr: 'Web, Cloudflare Güvenlik & Mevzuat Denetimi',
      en: 'Web, Cloudflare Security & Compliance Audits',
    },
    subtitle: {
      tr: 'Web siteleri ve uygulamalardaki güvenlik, Cloudflare Edge, KVKK, mevzuat ve UX eksiklerini kanıtla tespit edip çözen inceleme hattı',
      en: 'Evidence-based auditing for sites & apps—uncovering Cloudflare Edge, OWASP, privacy, regulatory & UX gaps with fixes',
    },
    category: 'ai',
    year: '2026',
    status: 'live',
    featured: true,
    imageDesktop: './projects/audit-desktop.jpg',
    imageMobile: './projects/audit-mobile.jpg',
    gallery: [
      {
        src: './gallery/audit-1.jpg',
        title: { tr: 'Cloudflare Edge & HTTP Güvenlik Başlıkları', en: 'Cloudflare Edge & HTTP Security Headers' },
        caption: {
          tr: 'CSP, HSTS, X-Frame-Options, Permissions-Policy ve HTTP metod kısıtlamaları canlı isteklerle doğrulanır.',
          en: 'Strict CSP, HSTS, frame protection, Permissions-Policy, and method restrictions verified on live responses.',
        },
      },
      {
        src: './gallery/audit-2.jpg',
        title: { tr: 'KVKK, Çerez & Kırık Akış Taraması', en: 'KVKK, Cookie & Broken Flow Scan' },
        caption: {
          tr: 'Gerçek tarayıcı oturumunda onaysız izleyiciler, eksik aydınlatma metinleri ve çalışmayan iletişim linkleri yakalanır.',
          en: 'Live browser audits catch unconsented trackers, missing privacy disclosures, and broken contact/WhatsApp flows.',
        },
      },
      {
        src: './gallery/audit-3.jpg',
        title: { tr: 'Kanıtlı PDF Rapor & Çalışır Çözüm', en: 'Evidence PDF Report & Working Fix' },
        caption: {
          tr: 'Bulgular yalnızca metinle bırakılmaz; sıkılaştırılmış konfigürasyon, otomatik test ve çalışır demo ile teslim edilir.',
          en: 'Every finding ships with hardened configs, automated security tests, and a working remediated preview.',
        },
      },
    ],
    video: {
      srcDesktop: './videos/denetim.mp4',
      srcMobile: './videos/denetim-mobile.mp4',
      poster: './videos/denetim.jpg',
      duration: '0:16',
    },
    artworkVariant: 'audit',
    accentColor: '#F38020',
    role: {
      tr: 'Güvenlik Denetimi, Cloudflare Edge & Çözüm Sunumu',
      en: 'Security Auditing, Cloudflare Edge & Remediation',
    },
    summary: {
      tr: 'Web siteleri ve uygulamalarda Cloudflare güvenlik denetim yaklaşımı (Keşif → Zafiyet Taraması → Bağımsız Doğrulama), KVKK/çerez ve güncel sektör mevzuatı açısından eksikleri belgeleyen sistematik denetim pratiği. Yalnızca rapor değil; sıkılaştırılmış başlıklar, örnek demo ve görsel öneri sunumu birlikte teslim edilir.',
      en: 'A multi-phase inspection practice combining Cloudflare security audit discipline, OWASP checks, KVKK/privacy verification, and UX forensics across both websites and apps—delivered with hardened configs and working demos.',
    },
    challenge: {
      tr: 'Pek çok işletme sitesi ve uygulaması; kırık WhatsApp/iletişim bağlantıları, onaysız analitik çerezleri, zayıf CSP/HTTP başlıkları ve eksik KVKK/yönetmelik uyumu nedeniyle hem müşteri hem de ağır idari ceza riski taşıyor.',
      en: 'Many active websites and apps ship broken contact links, unconsented trackers, missing CSP/HSTS headers, and regulatory gaps that erode trust and create security or legal exposure.',
    },
    solution: {
      tr: 'Canlı DOM ve ağ trafiği taraması, Cloudflare Pages Functions güvenlik middleware’i, sıkı CSP/HSTS/Permissions-Policy başlıkları, KVKK & mevzuat çapraz kontrolü, harita/web çapraz doğrulamalı PDF raporları ve kısa görsel öneri videoları tek akışta birleştirildi.',
      en: 'Combined live traffic auditing, Cloudflare Pages edge middleware, strict CSP/HSTS/Permissions-Policy hardening, KVKK/regulatory cross-checks, regional PDF gap reports, and concise visual remediation briefs.',
    },
    highlights: {
      tr: [
        'Web ve uygulama güvenliği: Cloudflare Edge Middleware, sıkı CSP/HSTS, HTTP method kısıtı ve OWASP kontrolleri',
        'Kırık WhatsApp/telefon linkleri, onaysız çerez (_ga) ve eksik KVKK formlarının canlı tespiti',
        'Bölgesel işletme taraması: Google Haritalar + web çapraz doğrulamasıyla yapısal PDF raporları',
        'Her denetim için çalışır düzeltilmiş demo arayüz ve özet öneri videosu teslimi',
      ],
      en: [
        'Site & app security: Cloudflare Edge Middleware, strict CSP/HSTS, method restriction, and OWASP verification',
        'Live detection of broken contact/WhatsApp links, unconsented cookies, and missing KVKK notices',
        'Regional gap research combining Maps + web cross-verification into structured PDF reports',
        'Actionable delivery: working remediated demo builds plus visual comparison briefs',
      ],
    },
    stack: ['Cloudflare Pages', 'Edge Security', 'KVKK / Compliance', 'Playwright', 'OWASP Audit'],
    metrics: [
      { label: { tr: 'Kapsam', en: 'Scope' }, value: 'Web & App' },
      { label: { tr: 'Kanıt Standardı', en: 'Evidence' }, value: '100% Live' },
      { label: { tr: 'Teslimat', en: 'Deliverable' }, value: 'Fix + PDF' },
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
    imageDesktop: './projects/mobil-oyunlar-desktop.jpg',
    imageMobile: './projects/mobil-oyunlar-mobile.jpg',
    gallery: [
      {
        src: './gallery/mobil-1.jpg',
        title: { tr: "Mira'nın Baloncukları (3–6 Yaş Sayma)", en: "Mira's Bubbles (Ages 3–6 Counting)" },
        caption: {
          tr: 'Deniz kızı Mira ile baloncuk çizerek deniz canlılarını saymayı öğreten reklamsız ve çevrimdışı çocuk oyunu.',
          en: 'Ad-free, offline counting adventure where children draw bubbles with Mira to count sea creatures.',
        },
      },
      {
        src: './gallery/mobil-2.jpg',
        title: { tr: 'Ses Köprüsü (ANETİL İlk Okuma)', en: 'Sound Bridge (Early Reading)' },
        caption: {
          tr: '1. sınıf harf sırasına göre sesli geri bildirimle hece ve kelime köprüleri kurduran eğitici oyun.',
          en: 'Curriculum-aligned phonics game guiding early readers to build voiced letter and word bridges.',
        },
      },
      {
        src: './gallery/mobil-3.jpg',
        title: { tr: 'Tatlı Terazi (Toplama & Çıkarma)', en: 'Sweet Scale (Math Balance)' },
        caption: {
          tr: 'Sıcak pastane atmosferinde teraziyi dengeleyerek temel matematik becerisini somutlaştıran çocuk oyunu.',
          en: 'Cozy bakery arithmetic game turning addition and subtraction into intuitive physical balance puzzles.',
        },
      },
      {
        src: './gallery/mobil-4.jpg',
        title: { tr: 'Kepri: Güneşi Yuvarla (iOS Hazırlık)', en: 'Kepri: Roll the Sun (iOS Prep)' },
        caption: {
          tr: 'Dokunmatik fizik tabanlı çok dilli arcade yapım; iPhone ve iPad App Store paketleri hazırlandı.',
          en: 'Multilingual touch-physics arcade puzzler with signed iPhone & iPad App Store builds ready.',
        },
      },
    ],
    video: {
      srcDesktop: './videos/ceriicode-studio.mp4',
      srcMobile: './videos/ceriicode-studio-mobile.mp4',
      poster: './projects/mobil-oyunlar-desktop.jpg',
      duration: '0:20',
    },
    artworkVariant: 'mobile',
    accentColor: '#32D74B',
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
        'Aşağıdaki Google Play ve App Store sekmelerinden her oyunun fragmanına ve sayfasına ulaşılabilir',
      ],
      en: [
        'Live on Google Play: Mira’s Bubbles, Sound Bridge, Sweet Scale, Rıfkı’s World, and an expanding lineup',
        '100% offline, child-safe gameplay with zero intrusive ads',
        'Signed iOS App Store builds with localized metadata and iPhone/iPad screenshot suites ready',
        'Direct store links and dual desktop/mobile trailers available in the catalog below',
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
    imageDesktop: './projects/itch-oyunlar-desktop.jpg',
    imageMobile: './projects/itch-oyunlar-mobile.jpg',
    gallery: [
      {
        src: './gallery/itch-1.jpg',
        title: { tr: 'Ocak Sönmesin (Cozy Korku & Gizem)', en: 'Keep the Hearth Lit (Cozy Horror)' },
        caption: {
          tr: 'Sıcak kulübe atmosferi ile karanlık tehdit arasında denge kuran, çok sonlu HTML5 hayatta kalma macerası.',
          en: 'Atmospheric cabin survival balancing warmth and encroaching darkness across multiple endings.',
        },
      },
      {
        src: './gallery/itch-2.jpg',
        title: { tr: 'Kızıl İlmek (TR / EN Aksiyon & Gizem)', en: 'Crimson Knot (Bilingual Thriller)' },
        caption: {
          tr: 'Gerilim dolu karşılaşmalar, stratejik kombo çizgileri ve oyun kolu desteğiyle çift dilli bağımsız yapım.',
          en: 'Bilingual indie action-thriller with tactical knot mechanics, atmospheric staging, and gamepad support.',
        },
      },
      {
        src: './gallery/itch-3.jpg',
        title: { tr: 'İki Kere Çek (1. Şahıs Su Altı Korku)', en: 'Pull Twice (1st-Person Underwater Horror)' },
        caption: {
          tr: 'Derin sularda ışık-gölge yönetimi ve karakter seslendirmeleriyle klostrofobik gerilim deneyimi.',
          en: 'Claustrophobic deep-sea first-person horror combining light cues with voiced storytelling.',
        },
      },
      {
        src: './gallery/itch-4.jpg',
        title: { tr: 'Turna: Rüzgârın Sustuğu Gün', en: 'Turna: The Day the Wind Fell Silent' },
        caption: {
          tr: 'Özgün müzikleri ve akıcı gökyüzü süzülüş mekanikleriyle şiirsel hikâyeli tarayıcı macerası.',
          en: 'Poetic story-driven sky flight adventure crafted with warm palettes and bespoke music.',
        },
      },
    ],
    video: {
      srcDesktop: './videos/itch-oyunlar.mp4',
      srcMobile: './videos/itch-oyunlar-mobile.mp4',
      poster: './projects/itch-oyunlar-desktop.jpg',
      duration: '0:20',
    },
    artworkVariant: 'engine',
    accentColor: '#FA5C5C',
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
        'Aşağıdaki itch.io sekmesinden tüm oyunlara tek tıkla doğrudan ulaşılabilir',
      ],
      en: [
        'Original indie titles publicly playable right in the browser on ceriicode.itch.io',
        'Branching multi-ending narratives (Keep the Hearth Lit, bilingual Crimson Knot)',
        'Spans first-person underwater voiced horror (Pull Twice) to 3D mystery (No One Is Missing)',
        'Direct play links for every title listed under the itch.io tab below',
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
  {
    id: 'ozel-gunler-kisiye-ozel-oyunlar',
    index: '07',
    slug: 'ozel-gunler-ve-kisiye-ozel-oyunlar',
    title: {
      tr: 'Kişiye Özel Oyunlar & Özel Gün Siteleri',
      en: 'Bespoke Personal Games & Special Occasion Sites',
    },
    subtitle: {
      tr: 'Yıldönümü, doğum günü ve sevdiklerin/çocukların adını taşıyan, tek linkle anında oynanan kalıcı hediye deneyimleri',
      en: 'Custom interactive anniversary & celebration sites plus personalized browser games made to order',
    },
    category: 'special',
    year: '2026',
    status: 'live',
    featured: true,
    imageDesktop: './projects/ozel-projeler-desktop.jpg',
    imageMobile: './projects/ozel-projeler-mobile.jpg',
    gallery: [
      {
        src: './gallery/ozel-1.jpg',
        title: { tr: "Ezgi'nin Kalp Yolculuğu (Yıldönümü)", en: "Ezgi's Heart Journey (Anniversary)" },
        caption: {
          tr: 'Evlilik yıldönümü için sıfırdan tasarlanan, tek linkle telefondan oynanan kalıcı etkileşimli anı hediyesi.',
          en: 'Custom interactive anniversary journey built from scratch as a permanent single-link keepsake.',
        },
      },
      {
        src: './gallery/ozel-2.jpg',
        title: { tr: 'Tuğra: Son Vapur (Kişiye Özel Macera)', en: 'Tuğra: The Last Ferry (Custom Adventure)' },
        caption: {
          tr: 'Çocuğun adını, garaj yükseltmelerini ve kendi hikâyesini merkeze alan tarayıcı aksiyon-macera oyunu.',
          en: 'Personalized browser adventure starring Tuğra by name with custom garage upgrades and touch controls.',
        },
      },
      {
        src: './gallery/ozel-3.jpg',
        title: { tr: 'Selim: Zombi Avcısı (Kişiye Özel Aksiyon)', en: 'Selim: Zombie Hunter (Custom Action)' },
        caption: {
          tr: 'İsme özel kahraman karakteri, silah yükseltmeleri ve akıcı mobil oynanışla kalıcı hediye deneyimi.',
          en: 'Bespoke browser action game starring Selim with custom upgrades and instant mobile/desktop play.',
        },
      },
      {
        src: './gallery/ozel-4.jpg',
        title: { tr: "Kuzey'in Büyük Koşusu (Kişiye Özel Koşu)", en: "Kuzey's Great Run (Custom Runner)" },
        caption: {
          tr: 'Kuzey için özel illüstrasyonlu karakterler ve kolay dokunmatik zıplama mekanikleriyle sonsuz koşu oyunu.',
          en: 'Custom illustrated endless runner designed personally for Kuzey with responsive touch & keyboard play.',
        },
      },
    ],
    video: {
      srcDesktop: './videos/ozel-projeler.mp4',
      srcMobile: './videos/ozel-projeler-mobile.mp4',
      poster: './projects/ozel-projeler-desktop.jpg',
      duration: '0:18',
    },
    artworkVariant: 'special',
    accentColor: '#E08B7A',
    role: {
      tr: 'Özel Tasarım, Hikâye & İnteraktif Yazılım',
      en: 'Bespoke Design, Storytelling & Interactive Engineering',
    },
    summary: {
      tr: 'Sıradan hediyeler yerine, sevdiklerinizin adını, hikâyesini ve hayal dünyasını taşıyan tamamen özgün web deneyimleri ve oynanabilir mini oyunlar. Evlilik yıldönümü sitelerinden (Ezgi’nin Kalp Yolculuğu) çocuklara özel adlarıyla yazılmış oyunlara (Tuğra, Selim, Kuzey, İso) kadar hepsi tek linkle her cihazda anında açılır.',
      en: 'Instead of ordinary gifts, bespoke playable keepsakes carrying a loved one’s name, story, and imagination—from interactive anniversary journeys to custom-built games starring kids by name, accessible instantly via a permanent web link.',
    },
    challenge: {
      tr: 'Hiçbir teknik bilgi veya uygulama indirmesi gerektirmeden, yalnızca WhatsApp’tan gönderilen tek bir bağlantıyla açılan; hem telefonda hem bilgisayarda duygusal ve unutulmaz etki bırakan kalıcı hediyeler tasarlamak.',
      en: 'Crafting deeply personal, memorable digital keepsakes that require zero app installation—opening immediately from a shared link with full touch and desktop polish.',
    },
    solution: {
      tr: 'Her kişi ve özel gün için sıfırdan senaryo, karakter, müzik/efekt ve mobil uyumlu HTML5 arayüzü kodlanıp GitHub Pages üzerinde kalıcı web bağlantısı olarak yayınlandı.',
      en: 'Each site or game is authored from scratch with custom themes, characters, responsive touch controls, and hosted as a fast, permanent link on GitHub Pages.',
    },
    highlights: {
      tr: [
        'Özel gün hediye siteleri: Ezgi’nin Kalp Yolculuğu (Yıldönümü) ve kutlama deneyimleri',
        'Çocuklara ve sevdiklere adıyla özel oyunlar: Tuğra, Selim, Kuzey ve İso için özgün yapımlar',
        'İndirme yok, kurulum yok: tek linkle telefon ve bilgisayarda saniyeler içinde açılır',
        'Aşağıdaki katalogun “Özel Günler & Kişiye Özel” sekmesinden hepsi canlı incelenebilir',
      ],
      en: [
        'Special occasion keepsakes: Ezgi’s Heart Journey (Anniversary) & custom celebration sites',
        'Personalized games built by name for Tuğra, Selim, Kuzey, and İso',
        'Zero downloads or setup—opens instantly on mobile and desktop from a single link',
        'Every live example can be played right below under the Custom & Occasions tab',
      ],
    },
    stack: ['HTML5 Canvas', 'Custom UI', 'Responsive Touch', 'Storytelling', 'GitHub Pages'],
    metrics: [
      { label: { tr: 'Kurulum', en: 'Install' }, value: 'Zero' },
      { label: { tr: 'Cihaz', en: 'Devices' }, value: 'Mob & PC' },
      { label: { tr: 'Hediye', en: 'Format' }, value: '1 Link' },
    ],
    links: {
      live: 'https://ceriicode.github.io/yildonumu2026/',
    },
  },
];
