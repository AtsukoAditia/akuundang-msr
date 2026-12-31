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
    <section className="relative overflow-hidden border-b border-[#EEDFD9] bg-gradient-to-br from-[#FDF6F3] via-[#FFF9F6] to-[#FCEFF4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Romantic Editorial Pitch + Interactive Controls */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 min-w-0 space-y-6 sm:space-y-8"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FCE7F3] px-3.5 py-1 text-xs font-semibold text-[#9D174D]">
              Undangan Digital &amp; Manajemen Tamu
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.06] tracking-tight text-[#2D161E]">
              Satu tautan rapi untuk undangan, RSVP, dan buku tamu hari-H.
            </h1>
            <p className="text-sm sm:text-base text-[#6B5058] leading-relaxed">
              Cocok untuk pernikahan, aqiqah, pengajian, hingga ulang tahun.
              Lengkap dengan tombol <em>Buka Undangan</em>, musik latar, galeri,
              pelacakan WhatsApp, dan ganti tema instan tanpa kehilangan data tamu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/buat"
              className="min-h-[46px] inline-flex items-center gap-2 rounded-full bg-[#9D174D] text-white px-6 py-3 text-sm font-semibold shadow-md shadow-[#9D174D]/25 hover:bg-[#831843] transition-colors"
            >
              Buat Draf Gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard"
              className="min-h-[46px] inline-flex items-center gap-2 rounded-full border border-[#9D174D]/35 bg-white text-[#9D174D] px-6 py-3 text-sm font-semibold hover:bg-[#FDF2F8] transition-colors"
            >
              Buka Dashboard Demo
            </Link>
          </div>

          {/* Live Simulator Controls */}
          <div className="rounded-3xl border border-[#EEDFD9] bg-white p-5 sm:p-6 space-y-4 shadow-[0_14px_36px_-14px_rgba(157,23,77,0.12)]">
            <div className="flex items-center justify-between border-b border-[#F4E8E3] pb-3">
              <span className="text-xs font-semibold text-[#9D174D]">
                Pratinjau &amp; Simulasi Acara
              </span>
              <span className="text-xs text-[#6B5058]">
                {hadirCount} konfirmasi · {totalPax} pax
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6B5058] mb-2">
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
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                        active
                          ? "border-[#9D174D] bg-[#9D174D] text-white"
                          : "border-[#EEDFD9] bg-[#FDF6F3] text-[#6B5058] hover:border-[#9D174D]/50"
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
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-1">
                  Ubah Nama Acara / Mempelai
                </label>
                <input
                  type="text"
                  value={customHeadline}
                  onChange={(e) => setCustomHeadline(e.target.value)}
                  placeholder={activeSeed.payload.headline}
                  className="w-full min-h-[40px] border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm text-[#2D161E] focus:outline-none focus:border-[#9D174D]"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-1">
                  Nama Tamu (?to=...)
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full min-h-[40px] border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm text-[#2D161E] focus:outline-none focus:border-[#9D174D]"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-1.5">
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
                          ? "border-[#9D174D] bg-[#FDF6F3]"
                          : "border-[#EEDFD9] bg-white hover:border-[#2D161E]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: t.palette.accent }}
                        />
                        {active && <Check className="w-3 h-3 text-[#9D174D]" />}
                      </div>
                      <div className="mt-1 font-mono text-[11px] font-medium text-[#2D161E] truncate">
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
          className="lg:col-span-7 min-w-0 border border-[#2D161E] bg-white overflow-hidden"
        >
          <div className="border-b border-[#EEDFD9] bg-[#F4F2EC] px-4 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-[#6B5058]">
            <span className="truncate">
              akuundang.my.id/u/{liveInvitation.slug}?to=
              {encodeURIComponent(guestName || "Tamu")}
            </span>
            <Link
              href={`/u/${liveInvitation.slug}?theme=${currentThemeId}&to=${encodeURIComponent(
                guestName || "Tamu Undangan"
              )}`}
              className="text-[#9D174D] hover:underline shrink-0"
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
