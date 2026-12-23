# BengkelFoto v1.0

Studio foto pribadi di browser. Login dengan **kode akses** (tanpa Google).

## Kode akses

Edit `src/config.ts`:

```ts
export const ACCESS_CODES = ['BENGKEL2024', 'FOTO123']
```

Default: `BENGKEL2024` atau `FOTO123`

## Lokal

```bash
npm install
npm run dev
```

## Cloudflare Pages

| Setting | Nilai |
|---------|-------|
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| **Deploy command** | **(kosongkan)** |

## Fitur

- Login kode (sesi 30 hari)
- 14 fitur: studio, edit, produk, desain, konten, video
- Upload → style/rasio/prompt → generate → download
- Riwayat di perangkat (localStorage)
- Proses gambar di browser (tanpa API eksternal)

## Ganti kode akses setelah deploy

1. Ubah `ACCESS_CODES` di `src/config.ts`
2. Commit & push → Cloudflare rebuild otomatis
