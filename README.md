# El Beauty Salon

Website landing page & booking untuk El Beauty Salon, Kota Bima.
React 19 + TypeScript + Vite + TailwindCSS v4, build single-file, deploy ke Vercel.

## Commands

- `npm run dev` — jalankan dev server
- `npm run typecheck` — cek TypeScript
- `npm run lint` — cek ESLint
- `npm run check` — typecheck + lint + build
- `npm run build` — build production ke `dist/`
- `npm run preview` — preview hasil build

## Struktur

```
index.html                 metadata SEO, JSON-LD, preload, fonts
public/                    gambar, favicon, manifest, robots.txt, sitemap.xml
src/data/business.ts       sumber tunggal data bisnis (nama, alamat, kontak, jam, sosmed)
src/data/priceList.ts      daftar harga, paket, menu makanan
src/data/bookingOptions.ts opsi layanan/paket + helper deep-link booking
src/utils/bookingValidation.ts validasi phone/jam + self-check (dijalankan di dev)
src/components/            section halaman
vercel.json                cache header aset statis
```

## Booking flow

Form booking mengirim pesan ke WhatsApp lewat `wa.me` (`whatsappUrl` di `src/data/business.ts`).
Jika popup diblokir, form menampilkan tautan fallback "Buka WhatsApp".
CTA layanan/paket memakai deep-link `/#booking?service=...` untuk preselect layanan.

## Deploy

- Jangan kerja langsung di production (`main`).
- Gunakan branch fitur, push untuk Vercel Preview Deployment, review, lalu merge ke `main` setelah approval.
- CI (`.github/workflows/ci.yml`) menjalankan `npm run check` pada PR/push ke `main`.
