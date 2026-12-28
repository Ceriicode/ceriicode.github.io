import type { DisciplineItem, PrincipleItem, StackGroup } from '../types/portfolio';

export const SITE_CONFIG = {
  personName: 'Mehmet Çakır',
  studioName: 'Ceriicode',
  monogram: 'MC',
  location: {
    tr: 'İstanbul, Türkiye',
    en: 'Istanbul, Turkey',
  },
  coordinates: '41.0082° N · 28.9784° E',
  timezone: 'Europe/Istanbul',
  availability: {
    active: true,
    tr: 'Seçilmiş projeler ve iş birlikleri için uygun',
    en: 'Available for select builds & collaborations',
  },
  emails: {
    studio: {
      address: 'ceriicode@gmail.com',
      label: {
        tr: 'Web, Ürün & Otomasyon',
        en: 'Web, Product & Automation',
      },
      note: {
        tr: 'Web uygulamaları, yapay zeka iş akışları ve özel yazılım',
        en: 'Web platforms, AI workflows & bespoke software',
      },
    },
    games: {
      address: 'ceriicodegames@gmail.com',
      label: {
        tr: 'Oyun & İnteraktif Sistemler',
        en: 'Games & Interactive Systems',
      },
      note: {
        tr: 'Indie oyunlar, mekanik prototipler ve yaratıcı kodlama',
        en: 'Indie games, prototypes & creative engineering',
      },
    },
  },
  socials: [
    {
      id: 'google-play',
      name: 'Google Play',
      handle: 'Ceriicode Games',
      href: 'https://play.google.com/store/search?q=Ceriicode&c=apps',
      badge: { tr: 'Android · Yayında', en: 'Android · Live' },
      status: 'live' as const,
    },
    {
      id: 'app-store',
      name: 'App Store',
      handle: 'iOS · Mehmet Çakır',
      /** iOS oyunların mağazada canlıya çıktığında Apple Developer / App Store URL'sini buraya ekle */
      href: '',
      badge: { tr: 'iOS · Yakında', en: 'iOS · Coming Soon' },
      status: 'soon' as const,
    },
    {
      id: 'itch',
      name: 'itch.io',
      handle: 'ceriicode.itch.io',
      href: 'https://ceriicode.itch.io',
      badge: { tr: 'Web & Indie Oyunlar', en: 'Web & Indie Games' },
      status: 'live' as const,
    },
    {
      id: 'github',
      name: 'GitHub',
      handle: 'github.com/Ceriicode',
      href: 'https://github.com/Ceriicode',
      badge: { tr: 'Açık Kaynak & Kod', en: 'Code & Repositories' },
      status: 'live' as const,
    },
  ],
} as const;

export const UI_COPY = {
  tr: {
    nav: {
      skipToContent: 'Ana içeriğe atla',
      work: 'Çalışmalar',
      disciplines: 'Disiplinler',
      approach: 'Yaklaşım',
      contact: 'İletişim',
      command: 'Komut',
    },
    hero: {
      eyebrow: 'MEHMET ÇAKIR · CERIICODE',
      line1: 'Yazılımı sıradan bir araç değil,',
      line2Prefix: 'ölçülü bir',
      line2Accent: 'zanaat',
      line2Suffix: 'olarak kurarım.',
      lead: 'Web ürünleri, yapay zeka destekli otomasyon sistemleri ve yüksek hisli interaktif oyunlar geliştiriyorum. Her satırda net mimari, her pikselde sade otorite.',
      ctaPrimary: 'Seçilmiş Çalışmalar',
      ctaSecondary: 'İletişime Geç',
      metaRoleLabel: 'ROL & KİMLİK',
      metaRoleValue: 'Yazılım Geliştirici · Ceriicode Kurucusu',
      metaFocusLabel: 'ÜRETİM ALANI',
      metaFocusValue: 'Web Mimarisi · AI Sistemleri · Indie Oyunlar',
      metaBaseLabel: 'KONUM & SAAT',
      scrollHint: 'Keşfetmek için kaydır',
      canvasCaption: 'INTERACTIVE FIELD · 01',
    },
    work: {
      kicker: '01 / SEÇİLMİŞ ÇALIŞMALAR',
      title: 'Tasarım hassasiyetiyle',
      titleAccent: 'mühendislik',
      titleSuffix: 'birleştiğinde.',
      subtitle:
        'Canlı web sistemleri, sahada çalışan masaüstü otomasyonları, teknik/mevzuat denetim işleri ve yayımlanan oyun koleksiyonları. Detaylı vaka analizi için herhangi bir projeye tıkla.',
      viewGrid: 'Vitrin',
      viewIndex: 'Dizin',
      categories: {
        all: 'Tümü',
        web: 'Web',
        ai: 'Otomasyon & Denetim',
        game: 'itch.io',
        mobile: 'Mobil',
      },
      statusLabels: {
        live: 'Yayında',
        'in-progress': 'Geliştiriliyor',
        'showcase-slot': 'Vitrin',
      },
      openCase: 'Vaka Analizini Aç',
      tableCols: {
        index: 'NO',
        project: 'PROJE',
        discipline: 'ALAN',
        stack: 'TEKNOLOJİ',
        year: 'YIL',
      },
      gamesKicker: 'YAYIMLANAN OYUN KATALOĞU',
      gamesTitle: 'Google Play & itch.io’da',
      gamesTitleAccent: 'canlı oyunlar.',
      gamesSubtitle:
        'Mobilde çocuklara yönelik reklamsız eğitici oyunlar; tarayıcıda ise anında oynanabilen hikâyeli, korku ve macera yapımları.',
      gamesTabMobile: 'Mobil · Google Play & iOS',
      gamesTabItch: 'Web · itch.io',
      gamesIosSoonToast: 'Bu oyun şu an iOS App Store yayın sürecinde — çok yakında mağazada.',
      slotNoticeTitle: '',
      slotNoticeBody: '',
    },
    modal: {
      close: 'Kapat',
      overview: 'Genel Bakış',
      challenge: 'Problem & Bağlam',
      solution: 'Mimari Çözüm',
      highlights: 'Öne Çıkan Detaylar',
      stack: 'Teknik Yığın',
      role: 'Rol',
      year: 'Yıl',
      status: 'Durum',
      liveDemo: 'Canlı İncele',
      sourceCode: 'Kaynak Kod',
      playItch: "itch.io'da Gör",
      playGoogle: "Google Play'de Gör",
      prevProject: 'Önceki',
      nextProject: 'Sonraki',
      keyboardHint: 'ESC kapatır · ← → projeler arası geçer',
    },
    disciplines: {
      kicker: '02 / DİSİPLİNLER & ZANAAT',
      title: 'Fikirden üretime',
      titleAccent: 'uçtan uca',
      titleSuffix: 'sistem kurulumu.',
      subtitle:
        'Yalnızca çalışan kod değil; ölçeklenen mimari, hissedilen arayüz akıcılığı ve uzun ömürlü yazılım kalitesi.',
      stackKicker: 'TEKNOLOJİ ENVANTERİ',
      stackTitle: 'Araçlar değişir, mühendislik disiplini kalır.',
    },
    approach: {
      kicker: '03 / YAKLAŞIM & MANİFESTO',
      title: 'Gürültüyü ayıkla,',
      titleAccent: 'özü',
      titleSuffix: 'parlat.',
      quote:
        'İyi bir yazılım kendini bağıra çağıra anlatmaz; açıldığı ilk saniyede hızı, netliği ve sessiz ustalığıyla güven verir.',
      bioTitle: 'Mehmet Çakır hakkında',
      bioP1:
        'Ceriicode çatısı altında web uygulamaları, yapay zeka tabanlı üretim ve otomasyon akışları ile özgün indie oyunlar geliştiriyorum. Tasarım kararlarını teknik gerçeklikten koparmadan, tek bir bütünsel sistem olarak ele alıyorum.',
      bioP2:
        'Bir ürünün kaderini çoğu zaman büyük özellikler değil; 16 milisaniyelik tepki süresi, doğru tipografi hiyerarşisi ve bakım kolaylığı belirler. Bu sitedeki her bölüm bu standardı yansıtmak için sıfırdan kuruldu.',
      facts: [
        { label: 'STÜDYO', value: 'Ceriicode' },
        { label: 'ODAK', value: 'Full-Stack · AI · Oyun' },
        { label: 'PRENSİP', value: 'Sıfır şablon, sıfır fazlalık' },
        { label: 'KONUM', value: 'İstanbul · Uzaktan Global' },
      ],
    },
    contact: {
      kicker: '04 / İLETİŞİM',
      titleLine1: 'Bir sonraki projeyi',
      titleLine2Prefix: 'birlikte',
      titleLine2Accent: 'inşa edelim.',
      subtitle:
        'Yeni bir web ürünü, özel bir otomasyon sistemi ya da iddialı bir oyun fikri üzerine konuşmak için doğrudan yazabilirsin.',
      copyAction: 'Kopyala',
      copiedAction: 'Kopyalandı',
      sendMail: 'E-posta aç',
      storesKicker: 'MAĞAZALAR & PLATFORMLAR',
      appStoreSoonToast: 'iOS uygulamaları App Store yayın sürecinde — yakında aktif olacak.',
      toastCopied: 'Panoya kopyalandı',
      toastLangSwitched: 'Dil Türkçe olarak güncellendi',
      backToTop: 'Yukarı çık',
      rights: 'Tüm hakları saklıdır.',
      builtNote: 'Özel tasarım & mühendislik · Mehmet Çakır',
    },
    palette: {
      placeholder: 'Bölüm, proje veya eylem ara...',
      noResults: 'Eşleşen sonuç bulunamadı.',
      groupNav: 'Gezinme',
      groupProjects: 'Çalışmalar',
      groupActions: 'Hızlı Eylemler',
      actionLang: 'Dili İngilizce (EN) yap',
      actionCopyStudio: 'E-postayı kopyala (ceriicode@gmail.com)',
      actionCopyGames: 'Oyun e-postasını kopyala (ceriicodegames@gmail.com)',
      actionLegal: 'KVKK, Çerez & Güvenlik politikasını aç',
      actionTop: 'Sayfa başına dön',
      hintNavigate: 'Gezin',
      hintSelect: 'Seç',
      hintClose: 'Kapat',
    },
  },
  en: {
    nav: {
      skipToContent: 'Skip to main content',
      work: 'Work',
      disciplines: 'Disciplines',
      approach: 'Approach',
      contact: 'Contact',
      command: 'Command',
    },
    hero: {
      eyebrow: 'MEHMET ÇAKIR · CERIICODE',
      line1: 'Engineering software not as noise,',
      line2Prefix: 'but as a lasting',
      line2Accent: 'craft',
      line2Suffix: '.',
      lead: 'Building web products, AI-driven automation pipelines, and tactile indie games. Clean architecture underneath, quiet editorial authority on the surface.',
      ctaPrimary: 'Selected Work',
      ctaSecondary: 'Start a Conversation',
      metaRoleLabel: 'IDENTITY',
      metaRoleValue: 'Software Engineer · Founder of Ceriicode',
      metaFocusLabel: 'PRACTICE',
      metaFocusValue: 'Web Systems · AI Automation · Indie Games',
      metaBaseLabel: 'BASE & TIME',
      scrollHint: 'Scroll to explore',
      canvasCaption: 'INTERACTIVE FIELD · 01',
    },
    work: {
      kicker: '01 / SELECTED WORK',
      title: 'Where architectural clarity meets',
      titleAccent: 'engineering',
      titleSuffix: '.',
      subtitle:
        'Production web platforms, live desktop notary automation, technical & compliance audits, and published game collections. Click any project for the full case study.',
      viewGrid: 'Showcase',
      viewIndex: 'Index',
      categories: {
        all: 'All',
        web: 'Web',
        ai: 'Automation & Audits',
        game: 'itch.io',
        mobile: 'Mobile',
      },
      statusLabels: {
        live: 'Live',
        'in-progress': 'In Progress',
        'showcase-slot': 'Showcase',
      },
      openCase: 'Open Case Study',
      tableCols: {
        index: 'NO',
        project: 'PROJECT',
        discipline: 'DISCIPLINE',
        stack: 'STACK',
        year: 'YEAR',
      },
      gamesKicker: 'PUBLISHED GAMES CATALOG',
      gamesTitle: 'Live across Google Play &',
      gamesTitleAccent: 'itch.io.',
      gamesSubtitle:
        'Ad-free educational titles on mobile alongside instant-play narrative, horror, and adventure games in the browser.',
      gamesTabMobile: 'Mobile · Google Play & iOS',
      gamesTabItch: 'Web · itch.io',
      gamesIosSoonToast: 'This title is currently in iOS App Store release prep — launching soon.',
      slotNoticeTitle: '',
      slotNoticeBody: '',
    },
    modal: {
      close: 'Close',
      overview: 'Overview',
      challenge: 'Challenge & Context',
      solution: 'Architectural Solution',
      highlights: 'Key Highlights',
      stack: 'Tech Stack',
      role: 'Role',
      year: 'Year',
      status: 'Status',
      liveDemo: 'Live Preview',
      sourceCode: 'Source Code',
      playItch: 'View on itch.io',
      playGoogle: 'View on Google Play',
      prevProject: 'Previous',
      nextProject: 'Next',
      keyboardHint: 'ESC to close · ← → to switch projects',
    },
    disciplines: {
      kicker: '02 / DISCIPLINES & CRAFT',
      title: 'End-to-end systems from',
      titleAccent: 'concept',
      titleSuffix: 'to production.',
      subtitle:
        'Not just code that runs—scalable architecture, responsive motion choreography, and maintainable software built to last.',
      stackKicker: 'TECHNICAL MATRIX',
      stackTitle: 'Tools evolve. Engineering discipline stays.',
    },
    approach: {
      kicker: '03 / APPROACH & MANIFESTO',
      title: 'Strip the noise,',
      titleAccent: 'sharpen',
      titleSuffix: 'the signal.',
      quote:
        'Great software does not shout for attention; within the first second it earns trust through speed, clarity, and quiet precision.',
      bioTitle: 'About Mehmet Çakır',
      bioP1:
        'Under Ceriicode, I architect web applications, AI-powered automation pipelines, and original indie games. I treat visual craft and systems engineering as a single discipline rather than separate handoffs.',
      bioP2:
        'What separates forgettable apps from remarkable ones is rarely feature bloat—it is sub-frame responsiveness, disciplined typography, and clean codebases that age gracefully.',
      facts: [
        { label: 'STUDIO', value: 'Ceriicode' },
        { label: 'FOCUS', value: 'Full-Stack · AI · Games' },
        { label: 'STANDARD', value: 'Zero templates, zero clutter' },
        { label: 'BASE', value: 'Istanbul · Worldwide Remote' },
      ],
    },
    contact: {
      kicker: '04 / CONTACT',
      titleLine1: "Let's engineer something",
      titleLine2Prefix: 'worth',
      titleLine2Accent: 'remembering.',
      subtitle:
        'Whether it is a flagship web product, a custom AI workflow, or an interactive game project—reach out directly.',
      copyAction: 'Copy',
      copiedAction: 'Copied',
      sendMail: 'Open mail',
      storesKicker: 'STORES & PLATFORMS',
      appStoreSoonToast: 'iOS apps are currently in App Store launch prep — coming soon.',
      toastCopied: 'Copied to clipboard',
      toastLangSwitched: 'Switched language to English',
      backToTop: 'Back to top',
      rights: 'All rights reserved.',
      builtNote: 'Bespoke design & engineering · Mehmet Çakır',
    },
    palette: {
      placeholder: 'Search sections, projects, or actions...',
      noResults: 'No matching results found.',
      groupNav: 'Navigation',
      groupProjects: 'Selected Work',
      groupActions: 'Quick Actions',
      actionLang: 'Switch language to Turkish (TR)',
      actionCopyStudio: 'Copy studio email (ceriicode@gmail.com)',
      actionCopyGames: 'Copy games email (ceriicodegames@gmail.com)',
      actionLegal: 'Open Privacy, Cookie & Security Policy',
      actionTop: 'Scroll to top',
      hintNavigate: 'Navigate',
      hintSelect: 'Select',
      hintClose: 'Close',
    },
  },
} as const;

export const DISCIPLINES: DisciplineItem[] = [
  {
    index: '01',
    title: {
      tr: 'Web & Ürün Mühendisliği',
      en: 'Web & Product Engineering',
    },
    headline: {
      tr: 'Yüksek hız, keskin arayüz mimarisi',
      en: 'High speed, crisp interface architecture',
    },
    description: {
      tr: 'Kurumsal vitrinlerden etkileşimli SaaS arayüzlerine kadar; tip güvenli, erişilebilir ve milisaniye seviyesinde tepki veren modern web uygulamaları.',
      en: 'From flagship brand sites to interactive SaaS interfaces—type-safe, accessible web applications engineered for effortless responsiveness.',
    },
    capabilities: {
      tr: ['Tasarım Sistemleri', 'React / TypeScript', 'Performans & SEO', 'Özel Mikro Etkileşimler'],
      en: ['Design Systems', 'React / TypeScript', 'Performance & SEO', 'Custom Micro-Interactions'],
    },
  },
  {
    index: '02',
    title: {
      tr: 'Otomasyon & Teknik Denetim',
      en: 'Automation & Technical Audits',
    },
    headline: {
      tr: 'Sahada çalışan otomasyon, kanıtlı eksik tespiti',
      en: 'Field-tested automation & evidence-backed audits',
    },
    description: {
      tr: 'Noterlik QR/barkod masaüstü otomasyonlarından mevcut sitelerdeki KVKK, mevzuat, kırık akış ve güvenlik açıklarının kanıtla tespit edilip çözüm demosuyla sunulmasına kadar uçtan uca sistemler.',
      en: 'From production desktop QR automation in notary offices to deep website audits exposing privacy, regulatory, UX, and security defects—paired with working fixes.',
    },
    capabilities: {
      tr: ['Masaüstü & QR Otomasyonu', 'KVKK & Mevzuat Denetimi', 'Güvenlik & UX İncelemesi', 'Ajan & Veri Akışları'],
      en: ['Desktop & QR Automation', 'KVKK & Compliance Audits', 'Security & UX Reviews', 'AI & Data Pipelines'],
    },
  },
  {
    index: '03',
    title: {
      tr: 'Oyun & İnteraktif Deneyimler',
      en: 'Games & Interactive Media',
    },
    headline: {
      tr: 'Hissedilen mekanik, güçlü atmosfer',
      en: 'Tactile mechanics, cohesive atmosphere',
    },
    description: {
      tr: 'Oyun hissi (game feel), 2D/3D sahne yönetimi, mobil & web uyumlu oynanış döngüleri ve görsel bütünlüğü yüksek bağımsız oyun projeleri.',
      en: 'Game feel, 2D/3D scene architecture, responsive web and mobile play loops, and cohesive independent game experiences.',
    },
    capabilities: {
      tr: ['2D / 3D Oyun Sistemleri', 'Canvas & WebGL', 'Mobil & Web Dağıtım', 'Ses & Hareket Koreografisi'],
      en: ['2D / 3D Game Systems', 'Canvas & WebGL', 'Web & Mobile Shipping', 'Audio & Motion Choreography'],
    },
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    index: 'A',
    category: { tr: 'Arayüz & Web', en: 'Frontend & Web' },
    items: ['TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'HTML5 Canvas', 'Three.js'],
  },
  {
    index: 'B',
    category: { tr: 'Backend, Edge & Veri', en: 'Backend, Edge & Data' },
    items: ['Cloudflare Workers', 'D1 SQLite', 'Supabase', 'PostgreSQL RLS', 'Node.js', 'Python', 'Web Push'],
  },
  {
    index: 'C',
    category: { tr: 'Otomasyon & Denetim', en: 'Automation & Audits' },
    items: ['C# .NET / WinForms', 'Win32 Hooks', 'UI Automation', 'Playwright', 'KVKK & Security Audit', 'LLM Workflows'],
  },
  {
    index: 'D',
    category: { tr: 'Oyun & Mobil', en: 'Games & Mobile' },
    items: ['HTML5 Canvas', 'Three.js', 'Capacitor (Android / iOS)', 'Web Audio API', 'Google Play', 'itch.io / Butler'],
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: {
      tr: 'Önce netlik, sonra süs',
      en: 'Clarity before ornament',
    },
    description: {
      tr: 'Her görsel öğenin bir sebebi vardır. Kullanıcının zihnini yoran gereksiz animasyonları atar, yalnızca anlamı güçlendiren hareketleri bırakırım.',
      en: 'Every visual element earns its place. I cut decorative clutter and keep only the motion and contrast that sharpen meaning.',
    },
  },
  {
    index: '02',
    title: {
      tr: 'Tasarım ve kod tek masada',
      en: 'Design and code as one',
    },
    description: {
      tr: 'Piksel ayrıntısını statik çizimlerde değil, gerçek tarayıcıda 60 kare/saniye akışta, gerçek verilerle ve gerçek cihazlarda şekillendiririm.',
      en: 'Details are forged in the browser at 60fps with real data and real devices—never lost in translation between mockups and engineering.',
    },
  },
  {
    index: '03',
    title: {
      tr: 'Sürdürülebilir, sahiplenilen teslim',
      en: 'Built to outlast launch day',
    },
    description: {
      tr: 'Temiz klasör yapısı, katı tip güvenliği ve belgelenmiş veri katmanlarıyla; yarın yeni bir özellik veya proje eklemek dakikalar sürer.',
      en: 'Clean structure, strict typing, and documented data boundaries mean adding tomorrow’s project or feature takes minutes, not rewrites.',
    },
  },
];
