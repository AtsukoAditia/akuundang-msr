# Feature Audit Checklist

Gunakan dokumen ini untuk audit fitur AdaUndangan.

Last audit: 2026-08-14

## Landing page

- [x] Navbar responsif.
- [x] Hero.
- [x] Section fitur.
- [x] Paket harga.
- [x] Cara pemesanan.
- [x] Demo (live demo di /demo-dan-demo).
- [x] Testimoni.
- [x] FAQ.
- [x] Kontak WhatsApp.
- [x] Footer.

## Undangan

- [x] `/[slug]` tersedia.
- [x] Slug tidak ditemukan menampilkan 404.
- [x] Metadata dinamis.
- [x] Nama tamu dari query `to`.
- [x] Cover mengunci scroll.
- [x] Musik berjalan setelah klik.
- [x] Kontrol musik.
- [x] Profil mempelai.
- [x] Detail acara multi-event.
- [x] Countdown.
- [x] Kisah cinta opsional.
- [x] Galeri.
- [x] Lightbox.
- [x] Google Maps.
- [x] Google Calendar.
- [x] ICS.
- [x] Amplop digital opsional.
- [x] RSVP.
- [x] Buku tamu.
- [x] Closing.

## Backend

- [x] `POST /api/rsvp`.
- [x] `GET /api/guestbook`.
- [x] `GET /api/calendar/[slug]`.
- [x] Server validation.
- [x] Honeypot.
- [x] Demo mode.
- [x] Google Sheets mode.
- [x] Approved-only filter.
- [x] Error handling aman.

## Quality

- [x] Lint.
- [x] Typecheck.
- [x] Test (73 tests, 12 files).
- [x] Build.
- [x] Mobile 320px.
- [x] Mobile 390px.
- [x] Tablet.
- [x] Desktop.
- [x] Accessibility keyboard.
- [x] Tidak ada secret client-side.
