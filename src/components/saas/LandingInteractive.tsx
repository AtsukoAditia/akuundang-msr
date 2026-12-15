"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import type { SaasInvitation, ThemeId } from "@/types/saas";
import { SAAS_THEMES } from "@/lib/saas/themes";
import ThemeRenderer from "./ThemeRenderer";

export default function LandingInteractive({
  seedInvitations,
}: {
  seedInvitations: SaasInvitation[];
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    seedInvitations[0]?.slug ?? "raka-nadira"
  );
  const activeSeed = useMemo(
    () =>
      seedInvitations.find((i) => i.slug === selectedSlug) ?? seedInvitations[0],
    [seedInvitations, selectedSlug]
  );

  const [customHeadline, setCustomHeadline] = useState("");
  const [guestName, setGuestName] = useState("Bapak H. Hendrawan");
  const [themeOverride, setThemeOverride] = useState<ThemeId | null>(null);

  const currentThemeId = themeOverride ?? activeSeed?.themeId ?? "kampung-senja";

  const liveInvitation: SaasInvitation = useMemo(
    () => ({
      ...activeSeed,
      themeId: currentThemeId,
      payload: {
        ...activeSeed.payload,
        headline: customHeadline.trim() || activeSeed.payload.headline,
      },
    }),
    [activeSeed, currentThemeId, customHeadline]
  );

  const hadirCount = activeSeed.guests.filter(
    (g) => g.rsvpStatus === "hadir"
  ).length;
  const totalPax = activeSeed.guests.reduce(
    (acc, g) => acc + (g.rsvpStatus === "hadir" ? g.pax : 0),
    0
  );

  return (
    <section className="border-b border-[#DEDBD3] bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Editorial Pitch + Interactive Controls */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 min-w-0 space-y-6 sm:space-y-8"
        >
          <div className="space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#1F4E3D]">
              Undangan Digital &amp; Manajemen Tamu
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.06] tracking-tight text-[#141413]">
              Satu tautan rapi untuk undangan, RSVP, dan buku tamu hari-H.
            </h1>
            <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed">
              Cocok untuk pernikahan, aqiqah, pengajian, hingga ulang tahun.
              Lengkap dengan tombol <em>Buka Undangan</em>, musik latar, galeri,
              pelacakan WhatsApp, dan ganti tema instan tanpa kehilangan data tamu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/buat"
              className="min-h-[44px] inline-flex items-center gap-2 bg-[#141413] text-[#FAF9F6] px-5 py-3 font-mono text-xs uppercase tracking-wider hover:bg-[#1F4E3D] transition-colors"
            >
              Buat Draf Gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard"
              className="min-h-[44px] inline-flex items-center gap-2 border border-[#141413] text-[#141413] px-5 py-3 font-mono text-xs uppercase tracking-wider hover:bg-[#141413] hover:text-[#FAF9F6] transition-colors"
            >
              Buka Dashboard Demo
            </Link>
          </div>

          {/* Live Simulator Controls */}
          <div className="border border-[#DEDBD3] bg-white p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#DEDBD3] pb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#1F4E3D]">
                Pratinjau &amp; Simulasi Acara
              </span>
              <span className="font-mono text-[11px] text-[#5C5B57]">
                {hadirCount} konfirmasi · {totalPax} pax
              </span>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5B57] mb-1.5">
                Pilih Contoh Acara Indonesia
              </label>
              <div className="flex flex-wrap gap-1.5">
                {seedInvitations.map((inv) => {
                  const active = inv.slug === activeSeed.slug;
                  return (
                    <button
                      key={inv.slug}
                      type="button"
                      onClick={() => {
                        setSelectedSlug(inv.slug);
                        setThemeOverride(null);
                        setCustomHeadline("");
                      }}
                      className={`px-2.5 py-1.5 font-mono text-[11px] border transition-colors ${
                        active
                          ? "border-[#141413] bg-[#141413] text-white"
                          : "border-[#DEDBD3] bg-[#FAF9F6] text-[#5C5B57] hover:border-[#141413]"
                      }`}
                    >
                      {inv.payload.eventType === "pernikahan"
                        ? "Nikahan"
                        : inv.payload.eventType === "aqiqah"
                          ? "Aqiqah"
                          : inv.payload.eventType === "pengajian"
                            ? "Pengajian"
                            : inv.slug.includes("alya")
                              ? "Ultah Anak"
                              : "Gala 50th"}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5B57] mb-1">
                  Ubah Nama Acara / Mempelai
                </label>
                <input
                  type="text"
                  value={customHeadline}
                  onChange={(e) => setCustomHeadline(e.target.value)}
                  placeholder={activeSeed.payload.headline}
                  className="w-full min-h-[40px] border border-[#DEDBD3] bg-[#FAF9F6] px-3 py-2 text-sm text-[#141413] focus:outline-none focus:border-[#1F4E3D]"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5B57] mb-1">
                  Nama Tamu (?to=...)
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full min-h-[40px] border border-[#DEDBD3] bg-[#FAF9F6] px-3 py-2 text-sm text-[#141413] focus:outline-none focus:border-[#1F4E3D]"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5B57] mb-1.5">
                Ganti Tema Instan (Data Tetap Utuh)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SAAS_THEMES.map((t) => {
                  const active = currentThemeId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeOverride(t.id)}
                      className={`border px-2.5 py-2 text-left transition-colors ${
                        active
                          ? "border-[#1F4E3D] bg-[#FAF9F6]"
                          : "border-[#DEDBD3] bg-white hover:border-[#141413]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: t.palette.accent }}
                        />
                        {active && <Check className="w-3 h-3 text-[#1F4E3D]" />}
                      </div>
                      <div className="mt-1 font-mono text-[11px] font-medium text-[#141413] truncate">
                        {t.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Live ThemeRenderer Viewport with Cover Gate */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-7 min-w-0 border border-[#141413] bg-white overflow-hidden"
        >
          <div className="border-b border-[#DEDBD3] bg-[#F4F2EC] px-4 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-[#5C5B57]">
            <span className="truncate">
              akuundang.my.id/u/{liveInvitation.slug}?to=
              {encodeURIComponent(guestName || "Tamu")}
            </span>
            <Link
              href={`/u/${liveInvitation.slug}?theme=${currentThemeId}&to=${encodeURIComponent(
                guestName || "Tamu Undangan"
              )}`}
              className="text-[#1F4E3D] hover:underline shrink-0"
            >
              Buka Penuh →
            </Link>
          </div>
          <div className="h-[580px] sm:h-[640px] overflow-y-auto">
            <ThemeRenderer
              key={`${liveInvitation.slug}-${currentThemeId}`}
              invitation={liveInvitation}
              guestName={guestName || "Tamu Undangan"}
              previewMode
              compact
              requireCover
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
