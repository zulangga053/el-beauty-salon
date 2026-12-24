# Development Tasks

> Updated: booking preselection plan. Full implementation plan: `/Users/macbookpro/.opencode/plan/el-beauty-booking-preselect.md`

## Feature: Preselect Layanan/Paket pada Booking

### Task 1 — Centralize booking options ✅

- [x] Buat data opsi booking terpusat.
- [x] Reuse layanan yang sudah ada.
- [x] Reuse `packages` dari `src/data/priceList.ts`.
- [x] Hindari duplikasi daftar layanan/paket di `Booking.tsx`.

**Acceptance criteria:**

- [x] Dropdown mengambil layanan dan paket dari sumber terpusat.
- [x] Nama opsi sama dengan label CTA.
- [x] Tidak ada opsi duplikat.

**Verification:**

- [x] `npm run typecheck`.
- [x] `npm run build`.

### Task 2 — Add booking deep-link helper

- [x] Buat helper URL booking.
- [x] Encode nilai service menggunakan `URLSearchParams`.
- [x] Terapkan pada CTA layanan.
- [x] Terapkan pada CTA paket.

**Acceptance criteria:**

- [x] CTA layanan menghasilkan parameter `service` valid.
- [x] CTA paket menghasilkan parameter `service` valid.
- [x] Anchor tetap mengarah ke `#booking`.

**Verification:**

- [x] Inspeksi href hasil render.
- [x] Uji karakter spasi dan simbol.

### Task 3 — Read and validate deep-link in Booking

- [x] Baca query `service` saat komponen mount.
- [x] Validasi terhadap allowlist.
- [x] Query invalid kembali ke pilihan kosong.
- [x] Jangan menimpa pilihan setelah user memilih manual.

**Acceptance criteria:**

- [x] Deep-link layanan memilih layanan otomatis.
- [x] Deep-link paket memilih paket otomatis.
- [x] Query invalid tidak merusak form.
- [x] Reload mempertahankan pilihan.
- [x] Pilihan manual tetap dipertahankan.

### Task 4 — Improve dropdown UX

- [x] Tambahkan `<optgroup label="Layanan">`.
- [x] Tambahkan `<optgroup label="Paket Treatment">`.
- [x] Pertahankan required validation.
- [x] Pastikan keyboard/focus tetap aksesibel.

### Checkpoint — Booking preselection

- [x] `npm run typecheck` lulus.
- [x] `npm run build` lulus.
- [ ] CTA layanan teruji.
- [ ] CTA paket teruji.
- [ ] Invalid query teruji.
- [ ] Manual override teruji.
- [ ] Console bersih.

## Prior release tasks

- [ ] Task 6 content: testimoni terverifikasi.
- [ ] Lighthouse aktual desktop/mobile.
- [ ] Final Vercel Preview review.
- [ ] Approval eksplisit sebelum merge `main`.
