# Berkay Cefakar — Vinyl Portfolio

Kişisel portfolyo sitesi: projeler bir plak koleksiyonu gibi sergileniyor.
Saf HTML/CSS/JS + Three.js (CDN) — build gerektirmez, statik host'a atılabilir.

## Çalıştırma

```bash
python3 -m http.server 4173
# http://localhost:4173
```

(ES module kullandığı için `file://` ile değil, bir sunucu üzerinden açılmalı.)

## Yapı

- `index.html` — tek sayfa: hero, marquee, koleksiyon, hakkımda, deneyim, iletişim
- `css/style.css` — tasarım (CSS 3D plak rafı, modal, animasyonlar)
- `js/main.js` — proje verisi (`PROJECTS` dizisi), raf render'ı, modal, Three.js hero

## Proje ekleme / düzenleme

`js/main.js` içindeki `PROJECTS` dizisine yeni bir nesne ekle:
`name`, `tagline`, `genre`, `year`, `platform`, `cover` (CSS gradient),
`labelColor`, `desc`, `feats`, `stack`, `repo` (yoksa `null` → "private build" rozeti).

## Deploy

Vercel / Netlify / GitHub Pages'e klasörü olduğu gibi at — ekstra ayar yok.
