import type { Locale } from '../types/portfolio';

export type LegalTab = 'kvkk' | 'cookies' | 'security';

interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalDocument {
  tabLabel: string;
  title: string;
  updatedAt: string;
  summary: string;
  sections: LegalSection[];
}

export const LEGAL_COPY: Record<
  Locale,
  {
    kicker: string;
    close: string;
    resetStorageBtn: string;
    resetStorageDone: string;
    storageTitle: string;
    storageEmpty: string;
    bannerBadge: string;
    bannerText: string;
    bannerDetails: string;
    bannerAccept: string;
    footerLinks: Record<LegalTab, string>;
    documents: Record<LegalTab, LegalDocument>;
  }
> = {
  tr: {
    kicker: 'GİZLİLİK, KVKK & GÜVENLİK',
    close: 'Kapat',
    resetStorageBtn: 'Yerel tercihleri temizle',
    resetStorageDone: 'Tarayıcı tercihleri temizlendi',
    storageTitle: 'Tarayıcında saklanan aktif anahtarlar',
    storageEmpty: 'Şu anda bu siteye ait hiçbir yerel anahtar saklanmıyor.',
    bannerBadge: 'SIFIR İZLEYİCİ · KVKK UYUMLU',
    bannerText:
      'Bu site reklam, analitik veya üçüncü taraf izleme çerezi kullanmaz. Yalnızca dil tercihin tarayıcında saklanır.',
    bannerDetails: 'KVKK & Çerezler',
    bannerAccept: 'Anladım',
    footerLinks: {
      kvkk: 'KVKK Aydınlatma',
      cookies: 'Çerez Politikası',
      security: 'Güvenlik & Koşullar',
    },
    documents: {
      kvkk: {
        tabLabel: 'KVKK',
        title: 'KVKK Aydınlatma Metni',
        updatedAt: 'Son güncelleme: 29 Aralık 2026',
        summary:
          '6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m.10 uyarınca, bu kişisel portfolyo ve proje vitrini sitesinin veri işleme ilkeleri aşağıda şeffaf biçimde sunulmuştur.',
        sections: [
          {
            heading: '1. Veri Sorumlusu',
            body: [
              'Veri sorumlusu: Mehmet Çakır (Ceriicode).',
              'İletişim e-posta adresi: ceriicode@gmail.com (oyun ve interaktif projeler için: ceriicodegames@gmail.com).',
            ],
          },
          {
            heading: '2. Hangi Kişisel Veriler İşlenmez?',
            body: [
              'Bu site statik bir kişisel portfolyo ve proje vitrinidir. Site üzerinde üyelik sistemi, iletişim formu veritabanı, çevrimiçi ödeme altyapısı, reklam piksel kodu, Google Analytics veya üçüncü taraf davranışsal izleyici bulunmaz.',
              'Yazı tipleri dahi yerel olarak barındırılır; sayfa açılırken dış font veya reklam sunucularına tarayıcı üzerinden ek istek gönderilmez.',
            ],
          },
          {
            heading: '3. Doğrudan E-posta İletişimi ve Altyapı Aktarımları (KVKK m.5 ve m.9)',
            body: [
              'Sitede yer alan e-posta adreslerine kendi iradenizle ileti gönderdiğinizde; ad-soyadınız, e-posta adresiniz ve mesaj içeriğiniz yalnızca talebinizi yanıtlamak ve olası proje/iş birliği süreçlerini yürütmek amacıyla işlenir (KVKK m.5/2-c ve m.5/2-f).',
              'Site statik dosyaları GitHub Pages (Fastly CDN) altyapısından sunulur; e-posta yazışmaları Gmail üzerinden yürütülür. Bu kapsamda yalnızca teknik erişim güvenliği (IP/TLS bağlantı kayıtları) ve gönüllü e-posta iletimi için yurt dışı barındırma altyapıları kullanılır; verileriniz reklam veya pazarlama amacıyla üçüncü kişilere aktarılmaz.',
            ],
          },
          {
            heading: '4. KVKK Madde 11 Kapsamındaki Haklarınız',
            body: [
              'KVKK m.11 uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarılan üçüncü kişileri bilme, eksik/yanlış işlenmişse düzeltilmesini ve kanuni şartlar çerçevesinde silinmesini veya yok edilmesini isteme haklarına sahipsiniz.',
              'Başvurularınızı “KVKK Bilgi Talebi” konu başlığıyla ceriicode@gmail.com adresine iletebilirsiniz; talepler en geç 30 gün içinde ücretsiz olarak yanıtlanır.',
            ],
          },
        ],
      },
      cookies: {
        tabLabel: 'Çerezler',
        title: 'Çerez ve Yerel Depolama Politikası',
        updatedAt: 'Son güncelleme: 29 Aralık 2026',
        summary:
          'Bu site hiçbir üçüncü taraf çerezi (reklam, profilleme, çapraz site izleme veya analitik) yerleştirmez.',
        sections: [
          {
            heading: '1. Üçüncü Taraf Çerezleri: Yok (0)',
            body: [
              'Google Analytics, Meta Pixel, Hotjar, reklam ağları veya sosyal medya takip betikleri bu sitede kesinlikle kullanılmaz.',
              'Dolayısıyla açık rıza gerektiren pazarlama veya analitik çerez kategorisi bulunmamaktadır.',
            ],
          },
          {
            heading: '2. Kullanılan Yerel Depolama (localStorage) Anahtarları',
            body: [
              'ceriicode-locale (Zorunlu / İşlevsel): Seçtiğiniz Türkçe (tr) veya İngilizce (en) dil tercihini sonraki ziyaretinizde hatırlamak için yalnız kendi tarayıcınızda tutulur; sunucuya gönderilmez.',
              'ceriicode-theme (Zorunlu / İşlevsel): Seçtiğiniz aydınlık/karanlık/sistem tema tercihini tarayıcınızda saklar.',
              'ceriicode-privacy-ack (Zorunlu / İşlevsel): Alt köşedeki gizlilik bilgilendirme şeridini kapattığınızı hatırlamak için yalnız tarayıcınızda tutulur.',
            ],
          },
          {
            heading: '3. Kontrol ve Silme Hakkı',
            body: [
              'Aşağıdaki “Yerel tercihleri temizle” düğmesiyle veya tarayıcınızın site verilerini temizleme ayarından bu kayıtları istediğiniz an tek tıkla silebilirsiniz.',
            ],
          },
        ],
      },
      security: {
        tabLabel: 'Güvenlik',
        title: 'Güvenlik Mimarisi ve Kullanım Koşulları',
        updatedAt: 'Son güncelleme: 29 Aralık 2026',
        summary:
          'Site, en az ayrıcalık ve sıfır gereksiz dış bağımlılık ilkesiyle güvenlik odaklı olarak yapılandırılmıştır.',
        sections: [
          {
            heading: '1. Teknik Güvenlik Önlemleri (HTTPS, İzolasyon & Cloudflare Edge Hazırlığı)',
            body: [
              'Site zorunlu HTTPS üzerinden sunulur; sıfır dış izleyici, yerel yazı tipleri, noopener/noreferrer dış bağlantı koruması ve dinamik HTML/eval yasağı ile istemci tarafında en az ayrıcalık uygulanır.',
              'Kod tabanı ayrıca Cloudflare Pages dağıtımları için hazır functions/_middleware.ts ve _headers güvenlik katmanını (sıkı CSP, HSTS, X-Frame-Options: DENY, Permissions-Policy ve yalnızca GET/HEAD metot kısıtı) içerir.',
            ],
          },
          {
            heading: '2. Harici Bağlantılar ve Marka Bildirimi',
            body: [
              'GitHub, Google Play, App Store ve itch.io gibi harici platformlara verilen bağlantılar ilgili hizmetlerin kendi gizlilik ve güvenlik politikalarına tabidir. Adı geçen üçüncü taraf marka ve logolar ilgili hak sahiplerine aittir.',
            ],
          },
          {
            heading: '3. Sorumlu Güvenlik Bildirimi (RFC 9116)',
            body: [
              'Site veya bağlı projelerde bir güvenlik açığı fark ederseniz /.well-known/security.txt standardı doğrultusunda doğrudan ceriicode@gmail.com adresine bildirebilirsiniz.',
            ],
          },
          {
            heading: '4. Fikri Mülkiyet',
            body: [
              'Aksi açıkça belirtilmedikçe sitedeki tasarım dili, metinler, vektörel çizimler ve kod mimarisi Mehmet Çakır / Ceriicode’a aittir.',
            ],
          },
        ],
      },
    },
  },
  en: {
    kicker: 'PRIVACY, KVKK & SECURITY',
    close: 'Close',
    resetStorageBtn: 'Clear local preferences',
    resetStorageDone: 'Local preferences cleared',
    storageTitle: 'Active keys stored in your browser',
    storageEmpty: 'No local keys are currently stored by this site.',
    bannerBadge: 'ZERO TRACKERS · PRIVACY FIRST',
    bannerText:
      'This site uses zero ads, analytics, or third-party tracking cookies. Only your language preference is stored locally.',
    bannerDetails: 'Privacy & Cookies',
    bannerAccept: 'Got it',
    footerLinks: {
      kvkk: 'Privacy / KVKK',
      cookies: 'Cookie Policy',
      security: 'Security & Terms',
    },
    documents: {
      kvkk: {
        tabLabel: 'Privacy / KVKK',
        title: 'Privacy & KVKK Notice',
        updatedAt: 'Last updated: December 29, 2026',
        summary:
          'Prepared in accordance with Turkish Personal Data Protection Law No. 6698 (KVKK Art. 10) and privacy-by-design principles.',
        sections: [
          {
            heading: '1. Data Controller',
            body: [
              'Data controller: Mehmet Çakır (Ceriicode).',
              'Contact email: ceriicode@gmail.com (for games & interactive work: ceriicodegames@gmail.com).',
            ],
          },
          {
            heading: '2. Zero Passive Data Collection',
            body: [
              'This portfolio is a static client-side showcase. It runs no user accounts, database forms, online checkout, ad pixels, Google Analytics, or behavioral trackers.',
              'Typography is fully self-hosted—your browser makes no third-party font or ad requests on page load.',
            ],
          },
          {
            heading: '3. Voluntary Email & Hosting Infrastructure (KVKK Art. 5 & 9)',
            body: [
              'If you choose to email the addresses listed on this site, your name, email address, and message content are used solely to respond to your inquiry and discuss potential collaboration.',
              'Static site files are served over GitHub Pages (Fastly CDN) and voluntary email correspondence runs via Gmail; international hosting infrastructure is used strictly for HTTPS delivery and email transport, never for advertising or marketing resale.',
            ],
          },
          {
            heading: '4. Your Data Rights',
            body: [
              'Under KVKK Article 11 (and equivalent privacy standards), you may request information, correction, or deletion regarding any personal data communicated via email by writing to ceriicode@gmail.com.',
            ],
          },
        ],
      },
      cookies: {
        tabLabel: 'Cookies',
        title: 'Cookie & Local Storage Policy',
        updatedAt: 'Last updated: December 29, 2026',
        summary:
          'This website sets zero third-party cookies—no advertising, profiling, cross-site tracking, or analytics scripts.',
        sections: [
          {
            heading: '1. Third-Party Cookies: None (0)',
            body: [
              'No analytics, ad networks, or social tracking scripts are embedded anywhere in this codebase.',
              'Therefore, no non-essential consent-gated cookie categories are loaded.',
            ],
          },
          {
            heading: '2. Functional Local Storage Keys',
            body: [
              'ceriicode-locale (Essential / Functional): Remembers your TR or EN language selection locally in your browser; never transmitted to any server.',
              'ceriicode-theme (Essential / Functional): Stores your Light / Dark / System theme preference locally.',
              'ceriicode-privacy-ack (Essential / Functional): Remembers that you dismissed the privacy notice bar.',
            ],
          },
          {
            heading: '3. Full User Control',
            body: [
              'You can clear all locally stored keys at any time using the button below or via your browser settings.',
            ],
          },
        ],
      },
      security: {
        tabLabel: 'Security',
        title: 'Security Architecture & Terms',
        updatedAt: 'Last updated: December 29, 2026',
        summary:
          'Engineered with strict least-privilege browser policies and zero unnecessary external origins.',
        sections: [
          {
            heading: '1. Security Controls (HTTPS, Isolation & Cloudflare Edge Ready)',
            body: [
              'Delivered over enforced HTTPS with self-hosted assets, zero third-party trackers, rel="noopener noreferrer" link isolation, and zero dynamic HTML or eval execution.',
              'The repository also ships ready-to-activate Cloudflare Pages edge security layers (functions/_middleware.ts and _headers) enforcing strict CSP, HSTS, X-Frame-Options: DENY, Permissions-Policy, and GET/HEAD method restriction.',
            ],
          },
          {
            heading: '2. External Links & Trademarks',
            body: [
              'Links to external platforms such as GitHub, Google Play, App Store, and itch.io are governed by their own policies. All third-party product names and marks belong to their respective owners.',
            ],
          },
          {
            heading: '3. Responsible Disclosure (RFC 9116)',
            body: [
              'Security reports can be sent directly to ceriicode@gmail.com as published in /.well-known/security.txt.',
            ],
          },
          {
            heading: '4. Intellectual Property',
            body: [
              'Unless stated otherwise, the design system, copy, custom vector graphics, and source code belong to Mehmet Çakır / Ceriicode.',
            ],
          },
        ],
      },
    },
  },
};
