# Mehmet Çakır · Ceriicode — Kişisel Portfolyo Sitesi

Koyu Editorial & Mimari tasarım diliyle, **Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion** kullanılarak hazırlanmış çift dilli (`TR / EN`) kişisel yazılımcı sitesi.

## Geliştirme & Derleme

```bash
npm install
npm run dev      # Yerel geliştirme sunucusu
npm run build    # TypeScript tip kontrolü + üretim derlemesi (dist/)
npm run preview  # Üretim derlemesini önizle
```

## Yeni Proje Ekleme

Tüm projeler tek bir dosyadan yönetilir: `src/data/projects.ts`.

1. Ekran görüntüsü ekleyeceksen görseli `public/projects/` klasörüne koy.
2. `src/data/projects.ts` içindeki `PROJECTS` dizisinde mevcut vitrin slotunu güncelle ya da yeni obje ekle:
   - `status`: `'live'` veya `'in-progress'`
   - `image`: `'/projects/proje-kapak.webp'` (boş bırakılırsa mimari SVG görsel kullanılır)
   - `links`: `{ live, github, itch }`

## Marka, İletişim ve Sosyal Bağlantılar

E-posta adresleri, sosyal bağlantılar, konum ve metinler tek dosyadan düzenlenir: `src/data/site.ts`.
