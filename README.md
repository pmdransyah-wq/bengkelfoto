# Mantra Foto — Prototype

Prototype frontend aplikasi AI Photo Studio mirip [Mantra Foto](https://mantrafoto.com).

Dibuat dengan **Vite + React + TypeScript + Tailwind CSS**.  
Siap di-deploy ke **Cloudflare Pages**.

## Fitur Prototype

- Halaman Login (mock Google + email)
- Dashboard dengan 14 fitur AI (kategori + search)
- Halaman detail fitur (upload → processing → result)
- Responsive (HP & desktop)
- Design system warna oranye (brand)

> **Catatan:** Semua proses AI masih simulasi. Belum terhubung ke API AI sungguhan.

---

## Cara Jalankan Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Buka http://localhost:5173
```

Klik **Lanjutkan dengan Google** atau **Lanjutkan** untuk masuk (mock login).

---

## Deploy ke Cloudflare Pages (via GitHub)

### 1. Push ke GitHub

```bash
git init
git add .
git commit -m "Initial prototype Mantra Foto"
git branch -M main
git remote add origin https://github.com/USERNAME/mantra-foto-prototype.git
git push -u origin main
```

### 2. Deploy di Cloudflare Pages

1. Buka [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages**
2. Pilih **Connect to Git** → hubungkan repo GitHub kamu
3. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (biarkan default)
4. Klik **Save and Deploy**

Selesai. Setiap push ke `main` akan otomatis deploy ulang.

### 3. Custom Domain (opsional)

Di halaman project Cloudflare Pages → **Custom domains** → tambahkan domain kamu.

---

## Struktur Folder

```
mantra-foto-prototype/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── FeatureCard.tsx
│   │   └── Layout.tsx
│   ├── data/
│   │   └── features.ts          # Daftar 14 fitur
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── FeaturePage.tsx
│   │   └── Login.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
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
| Auth (Google + Email) | [Clerk](https://clerk.com) atau [Supabase Auth](https://supabase.com) |
| Payment QRIS | Midtrans / Xendit |
| AI Image Generation | [Replicate](https://replicate.com), [Fal.ai](https://fal.ai), Flux |
| Hapus Background | [remove.bg API](https://www.remove.bg) atau model open-source |
| Storage foto | Cloudflare R2 |
| Backend / API | Cloudflare Workers |
| Database user | Cloudflare D1 atau Supabase |

Contoh arsitektur target:

```
User → Cloudflare Pages (Frontend)
         ↓
      Cloudflare Workers (API)
         ↓
   ┌─────┴─────┬────────────┐
   │           │            │
Replicate   R2 Storage   D1 / Supabase
(AI)        (foto)       (user + order)
```

---

## License

Prototype ini bebas dipakai untuk belajar & proyek pribadi.
