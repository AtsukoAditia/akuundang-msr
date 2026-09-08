import Link from 'next/link';
import { NAV_LINKS } from '@/config/landing';
import { SITE_NAME, WHATSAPP_LINK } from '@/config/site';
import { Heart, Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-burgundy overflow-hidden">
      {/* Subtle floral ornament — soft gradient blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-gold/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-gold/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Decorative line ornament */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative z-10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Main footer grid */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="mb-2 font-display text-xl font-bold text-gold">{SITE_NAME}</h3>
              <p className="text-sm text-ivory/60 leading-relaxed mb-5">
                Undangan pernikahan digital yang elegan, personal, dan mudah dibagikan. Satu tautan untuk hari bahagia Anda.
              </p>
              {/* Social icons */}
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-ivory/10 flex items-center justify-center text-ivory/70 hover:bg-gold/20 hover:text-gold transition-all"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-ivory/10 flex items-center justify-center text-ivory/70 hover:bg-gold/20 hover:text-gold transition-all"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="w-9 h-9 rounded-full bg-ivory/10 flex items-center justify-center text-ivory/70 hover:bg-gold/20 hover:text-gold transition-all"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="mailto:halo@adaundangan.id"
                  aria-label="Email"
                  className="w-9 h-9 rounded-full bg-ivory/10 flex items-center justify-center text-ivory/70 hover:bg-gold/20 hover:text-gold transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-gold/60">Navigasi</h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-ivory/60 hover:text-ivory transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-gold/60">Informasi</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/privacy" className="text-sm text-ivory/60 hover:text-ivory transition-colors">
                    Kebijakan Privasi
                  </Link>
                </li>
                <li>
                  <a href="#paket" className="text-sm text-ivory/60 hover:text-ivory transition-colors">
                    Daftar Harga
                  </a>
                </li>
                <li>
                  <a href="#cara-pesan" className="text-sm text-ivory/60 hover:text-ivory transition-colors">
                    Cara Pesan
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-gold/60">Hubungi Kami</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center group-hover:bg-gold/30 transition-colors">
                      <span className="text-[10px]">💬</span>
                    </span>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:halo@adaundangan.id"
                    className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                      <Mail className="w-3 h-3" />
                    </span>
                    halo@adaundangan.id
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ivory/10 pt-8">
            <p className="text-xs text-ivory/40">&copy; 2026 {SITE_NAME}. Hak cipta dilindungi.</p>
            <div className="flex items-center gap-1.5 text-xs text-ivory/40">
              Dibuat dengan <Heart className="w-3 h-3 text-gold fill-gold" /> di Indonesia
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
