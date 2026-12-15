# AkuUndang (`akuundang.my.id`)

Platform SaaS undangan digital & manajemen tamu beridentitas visual **Modern Editorial & Swiss Grid** untuk berbagai acara di Indonesia (Pernikahan, Tasyakuran Aqiqah, Ulang Tahun, Pengajian & Walimatussafar).

## Fitur Utama

- **Pemisahan Konten & Tema (`InvitationPayload` vs `ThemeRenderer`):** Ganti tema kapan saja tanpa kehilangan daftar tamu, status kirim WhatsApp, RSVP, ucapan, maupun rekap amplop digital.
- **12 Tema Orisinal Lintas Kategori:**
  - **Floral:** `Embun Botani`, `Mawar Klasik`
  - **Elegan:** `Zamrud Anggun`, `Gading Ningrat`
  - **Minimalis:** `Swiss Editorial`, `Terakota Lengka`
  - **Playful:** `Pustaka Ceria`, `Pelangi Kecil`
  - **Islami:** `Teduh Safa`, `Nur Hikmah`
  - **Adat:** `Senja Nusantara`
  - **Dark:** `Malam Kencana`
- **Layar Sampul ("Buka Undangan") & Backsound:** Setiap undangan publik diawali layar sampul dengan sapaan personal tamu (`?to=...`) dan tombol **Buka Undangan** yang memutar musik latar (Web Audio API atau `musicUrl` kustom).
- **Dashboard Tuan Rumah (`/dashboard`):**
  - Manajemen tamu, impor CSV massal (`nama,nomor,grup`), normalisasi nomor WA (`08...` -> `628...`), generator pesan WA personal, dan pelacakan status (`waSentAt` & `firstOpenedAt`).
  - Rekap **RSVP** (Hadir/Tidak Hadir/Ragu + pax), **Ucapan**, **Konfirmasi Amplop Digital**, ekspor CSV, dan cetak rekap.
  - **Buku Tamu Hari-H:** Pencarian cepat nama/token untuk *check-in* tamu di lokasi.
  - **Model Tier & Upgrade Selisih:** Paket `Gratis` (Rp0, maks. 50 tamu), `Basic` (Rp20.000), `Plus` (Rp50.000), `Premium` (Rp100.000), dan `Custom` (Mulai Rp120.000) dengan perhitungan otomatis selisih harga saat upgrade.

## Rute Aplikasi

- `/` — Landing page editorial dengan *live preview* interaktif, simulasi acara, katalog singkat, tabel harga, dan FAQ.
- `/tema` — Katalog 12 tema dengan filter jenis acara, gaya visual, dan tier paket.
- `/buat` — Pembuatan draf undangan cepat.
- `/dashboard` — Dashboard tuan rumah (Tamu & WA, Editor Konten & Tema, Buku Tamu Hari-H, Upgrade Tier).
- `/u/[slug]` — Halaman undangan publik (mendukung `?to=`, `?token=`, dan `?theme=`).
- `/api/saas/invitations/...` — REST API manajemen undangan, tamu, RSVP, dan upgrade order (`data/saas-store.json`).

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript 5
- **Styling & Animasi:** Tailwind CSS, `motion/react`, `lucide-react`
- **Validasi & Testing:** `zod`, Vitest, Testing Library, Playwright
- **Server VPS:** Node.js v20, PM2 (`akuundang` di port `20130`), Nginx reverse proxy, Let's Encrypt, Cloudflare

## Perintah Pengembangan & Deployment

```bash
# Menjalankan unit test
npm run test -- --run

# Lint & Typecheck
npm run lint
npx tsc --noEmit

# Build produksi & bersihkan cache build
npm run build
rm -rf .next/cache

# Restart proses PM2 di port 20130
pm2 restart akuundang --update-env
```
