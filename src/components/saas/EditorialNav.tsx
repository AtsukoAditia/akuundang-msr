"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function EditorialNav({ activePath = "/" }: { activePath?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/tema", label: "Katalog Tema" },
    { href: "/buat", label: "Buat Undangan" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/u/raka-nadira?to=Bapak+Ahmad", label: "Contoh Live" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#DEDBD3] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-baseline gap-2.5 text-[#141413] hover:opacity-80"
        >
          <span className="font-serif text-2xl tracking-tight">AkuUndang</span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-[#1F4E3D]">
            Editorial SaaS
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? "text-[#1F4E3D] font-medium"
                    : "text-[#5C5B57] hover:text-[#141413]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/buat"
            className="inline-flex items-center bg-[#141413] text-[#FAF9F6] px-4 py-2 font-mono text-xs uppercase tracking-wider hover:bg-[#1F4E3D] transition-colors"
          >
            Mulai Gratis
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/buat"
            className="bg-[#141413] text-[#FAF9F6] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider"
          >
            Buat
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="border border-[#DEDBD3] bg-white p-2 text-[#141413]"
            aria-label="Toggle menu navigasi"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DEDBD3] bg-[#FAF9F6] px-4 py-4 space-y-2">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-2.5 px-3 border text-sm ${
                activePath === item.href
                  ? "border-[#1F4E3D] bg-white text-[#1F4E3D] font-medium"
                  : "border-[#DEDBD3] bg-white text-[#141413]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export function EditorialFooter() {
  return (
    <footer className="border-t border-[#DEDBD3] bg-[#FAF9F6] text-[#141413]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-serif text-xl">AkuUndang</div>
          <p className="text-xs text-[#5C5B57] max-w-md">
            Platform undangan digital &amp; manajemen tamu untuk pernikahan,
            aqiqah, pengajian, ulang tahun, dan syukuran keluarga di Indonesia.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#5C5B57]">
          <Link href="/tema" className="hover:text-[#141413]">
            Tema
          </Link>
          <Link href="/buat" className="hover:text-[#141413]">
            Buat Draf
          </Link>
          <Link href="/dashboard" className="hover:text-[#141413]">
            Dashboard
          </Link>
          <Link href="/privacy" className="hover:text-[#141413]">
            Privasi
          </Link>
        </div>
      </div>
    </footer>
  );
}
