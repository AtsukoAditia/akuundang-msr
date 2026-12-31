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
    <header className="sticky top-0 z-40 border-b border-[#EEDFD9] bg-[#FDF6F3]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-baseline gap-2.5 text-[#2D161E] hover:opacity-80"
        >
          <span className="font-serif text-2xl font-semibold tracking-tight text-[#9D174D]">AkuUndang</span>
          <span className="hidden sm:inline text-xs font-medium text-[#B88A44]">
            Bridal Atelier
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? "text-[#9D174D] font-semibold"
                    : "text-[#6B5058] hover:text-[#2D161E]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/buat"
            className="inline-flex items-center rounded-full bg-[#9D174D] text-white px-5 py-2 text-xs font-semibold shadow-sm shadow-[#9D174D]/25 hover:bg-[#831843] transition-colors"
          >
            Mulai Gratis
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/buat"
            className="rounded-full bg-[#9D174D] text-white px-4 py-1.5 text-xs font-semibold"
          >
            Buat
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-full border border-[#EEDFD9] bg-white p-2 text-[#2D161E]"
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
        <div className="md:hidden border-t border-[#EEDFD9] bg-[#FDF6F3] px-4 py-4 space-y-2">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-2xl py-2.5 px-4 border text-sm ${
                activePath === item.href
                  ? "border-[#9D174D] bg-white text-[#9D174D] font-semibold"
                  : "border-[#EEDFD9] bg-white text-[#2D161E]"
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
    <footer className="border-t border-[#EEDFD9] bg-[#FFFBF9] text-[#2D161E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-serif text-2xl font-semibold text-[#9D174D]">AkuUndang</div>
          <p className="text-xs text-[#6B5058] max-w-md">
            Platform undangan digital &amp; manajemen tamu untuk pernikahan,
            aqiqah, pengajian, ulang tahun, dan syukuran keluarga di Indonesia.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#6B5058]">
          <Link href="/tema" className="hover:text-[#9D174D]">
            Tema
          </Link>
          <Link href="/buat" className="hover:text-[#9D174D]">
            Buat Draf
          </Link>
          <Link href="/dashboard" className="hover:text-[#9D174D]">
            Dashboard
          </Link>
          <Link href="/privacy" className="hover:text-[#2D161E]">
            Privasi
          </Link>
        </div>
      </div>
    </footer>
  );
}
