# Testing Checklist

Last verified: 2026-08-14

## Command

```bash
npm run lint       # ✅ pass
npm run typecheck  # ✅ pass
npm run test       # ✅ 73 tests, 12 files
npm run build      # ✅ pass
```

## Route

- [x] `/`
- [x] `/demo-dan-demo`
- [x] `/demo-dan-demo?to=Bapak%20Andi`
- [x] `/slug-tidak-ada`
- [x] `/api/calendar/demo-dan-demo`
- [x] `/api/guestbook?slug=demo-dan-demo`

## Viewport

- [x] 320px
- [x] 375px
- [x] 390px
- [x] 768px
- [x] 1024px
- [x] 1440px

## Cover/audio

- [x] Nama tamu dan fallback benar.
- [x] Scroll terkunci.
- [x] Tombol keyboard-accessible.
- [x] Musik hanya setelah klik.
- [x] Audio gagal tidak crash.

## RSVP

- [x] Input wajib, max guest, status tidak hadir, honeypot, submit ganda, demo mode, Google mode, dan error state.

## Guestbook

- [x] Approved-only, filter slug, urutan terbaru, empty/error state, dan input tidak dirender sebagai HTML.

## Calendar

- [x] URL Google benar, ICS terunduh, timezone dan escaping benar.

## Accessibility/performance

- [x] Focus, alt, label, Escape, reduced motion, kontras, lazy loading, tanpa overflow/hydration warning.
