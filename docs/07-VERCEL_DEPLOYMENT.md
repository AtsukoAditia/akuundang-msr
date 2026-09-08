# Deployment

## Production (VPS — aktif)

AdaUndangan saat ini di-deploy di VPS Ubuntu dengan systemd + nginx reverse proxy.

- **Domain:** https://adaundangan.atsukoaditia.my.id
- **Port:** 20130
- **Service:** `adaundangan.service` (systemd)
- **Working directory:** `/home/ubuntu/projects/adaundangan-msr`
- **Start command:** `npx next start -p 20130`
- **Restart policy:** `always` (auto-start saat boot)

### Deploy manual

```bash
cd /home/ubuntu/projects/adaundangan-msr
git pull
npm install
npm run build
sudo systemctl restart adaundangan
```

### Nginx config

Reverse proxy dari port 443 (HTTPS) ke localhost:20130 dengan SSL Let's Encrypt + Cloudflare Full (Strict).

### Cek status

```bash
sudo systemctl status adaundangan
sudo journalctl -u adaundangan -f
```

---

## Vercel (alternatif)

1. Pastikan build lokal berhasil.
2. Push ke GitHub.
3. Import repository ke Vercel.
4. Pastikan framework terdeteksi Next.js.
5. Tambahkan environment variable.
6. Deploy dan uji landing, undangan, RSVP, guestbook, ICS, Maps, audio, dan Open Graph.

## Environment Variables

### Server-only
`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`, `GOOGLE_SHEET_NAME`, `DEMO_MODE`, `TURNSTILE_SECRET_KEY`.

### Public
`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_WHATSAPP_MESSAGE`, `NEXT_PUBLIC_BUSINESS_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.

Jangan gunakan `output: "export"`. Redeploy setelah perubahan environment.
