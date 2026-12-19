# BengkelFoto — Prototype

Prototype frontend aplikasi AI Photo Studio.

Dibuat dengan **Vite + React + TypeScript + Tailwind CSS**.  
Siap di-deploy ke **Cloudflare Pages**.

## Fitur Prototype

- Halaman Login (mock Google + email)
- Dashboard dengan 14 fitur AI (kategori + search)
- Halaman detail fitur (upload → processing → result)
- Responsive (HP & desktop)

> **Catatan:** Semua proses AI masih simulasi. Belum terhubung ke API AI sungguhan.

---

## Cara Jalankan Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:5173  
Klik **Lanjutkan dengan Google** atau **Lanjutkan** untuk masuk (mock login).

---

## Deploy ke Cloudflare Pages (via GitHub)

### Build settings Cloudflare Pages

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Build output directory:** `dist`

Setiap push ke `main` akan otomatis deploy ulang.

---

## Struktur Folder

```
bengkelfoto/
├── public/favicon.svg
├── src/
│   ├── components/ (Layout, FeatureCard)
│   ├── data/features.ts
│   ├── pages/ (Login, Dashboard, FeaturePage)
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Langkah Selanjutnya (Production)

| Fitur | Saran Tools |
|-------|-------------|
| Auth | Clerk / Supabase Auth |
| Payment QRIS | Midtrans / Xendit |
| AI Generation | Replicate / Fal.ai |
| Storage | Cloudflare R2 |
| Backend | Cloudflare Workers |
| Database | Cloudflare D1 / Supabase |

---

## License

Prototype ini bebas dipakai untuk belajar & proyek pribadi.
