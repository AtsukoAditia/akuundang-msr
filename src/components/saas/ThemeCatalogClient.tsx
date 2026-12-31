"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Eye, X } from "lucide-react";
import type { EventType, SaasInvitation, ThemeMeta, ThemeStyle } from "@/types/saas";
import { SAAS_THEMES } from "@/lib/saas/themes";
import ThemeRenderer from "./ThemeRenderer";

const EVENT_FILTERS: Array<{ value: "all" | EventType; label: string }> = [
  { value: "all", label: "Semua Acara" },
  { value: "pernikahan", label: "Pernikahan" },
  { value: "aqiqah", label: "Aqiqah" },
  { value: "ulang-tahun", label: "Ulang Tahun" },
  { value: "pengajian", label: "Pengajian" },
];

const STYLE_FILTERS: Array<{ value: "all" | ThemeStyle; label: string }> = [
  { value: "all", label: "Semua Gaya" },
  { value: "floral", label: "Floral" },
  { value: "elegan", label: "Elegan" },
  { value: "minimalis", label: "Minimalis" },
  { value: "playful", label: "Playful" },
  { value: "islami", label: "Islami" },
  { value: "adat", label: "Adat" },
  { value: "dark", label: "Dark" },
];

const TIER_FILTERS: Array<{ value: "all" | "free" | "paid"; label: string }> = [
  { value: "all", label: "Semua Tier" },
  { value: "free", label: "Gratis" },
  { value: "paid", label: "Berbayar" },
];

export default function ThemeCatalogClient({
  sampleInvitations,
}: {
  sampleInvitations: SaasInvitation[];
}) {
  const [eventFilter, setEventFilter] = useState<"all" | EventType>("all");
  const [styleFilter, setStyleFilter] = useState<"all" | ThemeStyle>("all");
  const [tierFilter, setTierFilter] = useState<"all" | "free" | "paid">("all");
  const [previewGuest, setPreviewGuest] = useState("Ibu Ratna & Keluarga");
  const [activePreview, setActivePreview] = useState<ThemeMeta | null>(null);

  const filtered = useMemo(() => {
    return SAAS_THEMES.filter((theme) => {
      if (eventFilter !== "all" && !theme.eventTypes.includes(eventFilter)) {
        return false;
      }
      if (styleFilter !== "all" && theme.style !== styleFilter) {
        return false;
      }
      if (tierFilter === "free" && theme.minTier !== "free") {
        return false;
      }
      if (tierFilter === "paid" && theme.minTier === "free") {
        return false;
      }
      return true;
    });
  }, [eventFilter, styleFilter, tierFilter]);

  const previewInvitation = useMemo(() => {
    if (!activePreview) return null;
    const base =
      sampleInvitations.find((i) => i.slug === activePreview.sampleSlug) ??
      sampleInvitations[0];
    if (!base) return null;
    return {
      ...base,
      themeId: activePreview.id,
    };
  }, [activePreview, sampleInvitations]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-10">
      <div className="border-b border-[#EEDFD9] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9D174D]">
            Katalog Tema
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl">
            Pilih karakter visual yang paling sesuai dengan acara Anda.
          </h1>
        </div>
        <div className="w-full lg:w-72">
          <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-1.5">
            Parameter Nama Tamu (?to=...)
          </label>
          <input
            type="text"
            value={previewGuest}
            onChange={(e) => setPreviewGuest(e.target.value)}
            className="w-full border border-[#EEDFD9] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#9D174D]"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-3 gap-4 border border-[#EEDFD9] bg-white p-5">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-2">
            Jenis Acara
          </div>
          <div className="flex flex-wrap gap-1.5">
            {EVENT_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setEventFilter(f.value)}
                className={`px-2.5 py-1 font-mono text-[11px] border transition-colors ${
                  eventFilter === f.value
                    ? "border-[#2D161E] bg-[#2D161E] text-white"
                    : "border-[#EEDFD9] text-[#6B5058] hover:border-[#2D161E]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-2">
            Gaya Visual
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STYLE_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setStyleFilter(f.value)}
                className={`px-2.5 py-1 font-mono text-[11px] border transition-colors ${
                  styleFilter === f.value
                    ? "border-[#2D161E] bg-[#2D161E] text-white"
                    : "border-[#EEDFD9] text-[#6B5058] hover:border-[#2D161E]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-2">
            Tier Paket
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TIER_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setTierFilter(f.value)}
                className={`px-2.5 py-1 font-mono text-[11px] border transition-colors ${
                  tierFilter === f.value
                    ? "border-[#2D161E] bg-[#2D161E] text-white"
                    : "border-[#EEDFD9] text-[#6B5058] hover:border-[#2D161E]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="border border-[#EEDFD9] bg-white p-10 text-center space-y-3">
          <p className="text-sm text-[#6B5058]">
            Belum ada tema yang cocok dengan kombinasi filter tersebut.
          </p>
          <button
            type="button"
            onClick={() => {
              setEventFilter("all");
              setStyleFilter("all");
              setTierFilter("all");
            }}
            className="border border-[#2D161E] px-4 py-2 font-mono text-xs uppercase tracking-wider"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((theme) => (
            <div
              key={theme.id}
              className="border border-[#EEDFD9] bg-white flex flex-col justify-between"
            >
              <div
                className="h-48 p-6 border-b border-[#EEDFD9] flex flex-col justify-between"
                style={{
                  backgroundColor: theme.palette.bg,
                  color: theme.palette.ink,
                }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                  <span>{theme.style}</span>
                  <span style={{ color: theme.palette.accent }}>
                    {theme.minTier === "free" ? "Gratis" : `Min. ${theme.minTier}`}
                  </span>
                </div>
                <div>
                  <h2 className="font-serif text-3xl">{theme.name}</h2>
                  <p className="text-xs opacity-80 mt-1">{theme.tagline}</p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-[#6B5058] leading-relaxed">
                  {theme.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {theme.eventTypes.map((ev) => (
                    <span
                      key={ev}
                      className="border border-[#EEDFD9] px-2 py-0.5 font-mono text-[10px] uppercase text-[#6B5058]"
                    >
                      {ev}
                    </span>
                  ))}
                </div>
                <div className="pt-3 border-t border-[#EEDFD9] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActivePreview(theme)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#9D174D] hover:underline"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Pratinjau Live
                  </button>
                  <Link
                    href={`/buat?theme=${theme.id}`}
                    className="bg-[#2D161E] text-white px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider hover:bg-[#9D174D] transition-colors"
                  >
                    Gunakan Tema
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Live Preview Modal */}
      {activePreview && previewInvitation && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-[#2D161E] w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="border-b border-[#EEDFD9] px-5 py-3 flex items-center justify-between bg-[#FDF6F3]">
              <div className="font-mono text-xs">
                Pratinjau: <strong>{activePreview.name}</strong> · ?to=
                {previewGuest || "Tamu Undangan"}
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href={`/u/${previewInvitation.slug}?theme=${activePreview.id}&to=${encodeURIComponent(
                    previewGuest || "Tamu Undangan"
                  )}`}
                  className="font-mono text-xs text-[#9D174D] hover:underline"
                >
                  Buka Halaman Penuh →
                </Link>
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="p-1 text-[#2D161E] hover:opacity-70"
                  aria-label="Tutup pratinjau"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto flex-1">
              <ThemeRenderer
                invitation={previewInvitation}
                guestName={previewGuest || "Tamu Undangan"}
                previewMode
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
