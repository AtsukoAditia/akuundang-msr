'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_LINK } from '@/config/landing';

function smoothScrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setIsOpen(false);
      // small delay to allow drawer animation to start
      setTimeout(() => smoothScrollTo(href), 120);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 bg-ivory/85 backdrop-blur-xl backdrop-saturate-[1.4] ${
        scrolled ? 'border-gold/25 shadow-lg shadow-burgundy/[0.06]' : 'border-gold/15 shadow-sm'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[64px] items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-burgundy to-burgundy-700 text-gold-300 shadow-sm ring-1 ring-gold/20">
              <Heart className="h-4 w-4 fill-gold animate-heartbeat" />
              <span className="absolute inset-0 rounded-full bg-gold/15 blur-md -z-10 group-hover:bg-gold/25 transition-colors" />
            </span>
            <span className="text-[18px] font-bold text-burgundy font-display tracking-tight">
              Ada<span className="text-gold-600">Undangan</span>
            </span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className="relative px-3 py-2 text-[14px] font-medium text-burgundy/70 hover:text-burgundy transition-colors rounded-full hover:bg-burgundy/[0.04] group"
              >
                {l.label}
                <span className="absolute bottom-0.5 left-3 right-3 h-px scale-x-0 bg-gold group-hover:scale-x-100 transition-transform origin-center" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-1.5 rounded-full bg-burgundy px-5 py-2.5 text-[13px] font-semibold tracking-wide text-ivory shadow-burgundy-sm hover:bg-burgundy-600 hover:shadow-burgundy-md active:scale-[0.98] transition-all overflow-hidden group"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile button */}
          <button
            type="button"
            className="md:hidden relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/15 bg-white/80 text-burgundy backdrop-blur-sm hover:bg-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden border-t transition-all duration-300 ${
          isOpen ? 'max-h-[360px] border-gold/10 bg-ivory/95 backdrop-blur-xl' : 'max-h-0 border-transparent'
        }`}
      >
        <div className="px-4 py-4">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className="rounded-xl px-4 py-3 text-[15px] font-medium text-burgundy/80 hover:bg-burgundy/[0.05] hover:text-burgundy transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-5 py-3 text-[14px] font-semibold text-ivory shadow-burgundy-sm"
            >
              💬 Pesan Sekarang via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
