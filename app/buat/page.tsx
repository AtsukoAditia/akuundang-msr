"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { EditorialFooter, EditorialNav } from "@/components/saas/EditorialNav";
import { SAAS_THEMES } from "@/lib/saas/themes";
import type { EventType, ThemeId } from "@/types/saas";

function BuatForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTheme = (searchParams.get("theme") as ThemeId) || "swiss-editorial";

  const [eventType, setEventType] = useState<EventType>("pernikahan");
  const [primaryName, setPrimaryName] = useState("");
  const [secondaryName, setSecondaryName] = useState("");
  const [slug, setSlug] = useState("");
  const [eventDate, setEventDate] = useState("2027-03-21");
  const [city, setCity] = useState("Jakarta");
  const [venueName, setVenueName] = useState("Balai Kartini");
  const [themeId, setThemeId] = useState<ThemeId>(initialTheme);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const computedHeadline =
    eventType === "pernikahan"
      ? `${primaryName || "Raka"} & ${secondaryName || "Nadira"}`
      : primaryName || "Acara Keluarga";

  const handleSlugAuto = (val: string) => {
    const clean = val
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    setSlug(clean);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/saas/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug:
            slug ||
            computedHeadline
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          eventType,
          headline: computedHeadline,
          primaryName: primaryName.trim(),
          secondaryName:
            eventType === "pernikahan" ? secondaryName.trim() : undefined,
          eventDate,
          city: city.trim(),
          venueName: venueName.trim(),
          themeId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal membuat draf undangan.");
        setSubmitting(false);
        return;
      }
      router.push(`/dashboard?id=${data.invitation.slug}`);
    } catch {
      setError("Gagal menghubungi server.");
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 space-y-8">
      <div className="border-b border-[#EEDFD9] pb-6 space-y-2">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9D174D]">
          Pembuatan Cepat
        </div>
        <h1 className="font-serif text-4xl">Buat Draf Undangan Baru</h1>
        <p className="text-sm text-[#6B5058]">
          Mulai gratis dalam 30 detik. Anda bisa melengkapi jadwal, cerita, rekening
          amplop, dan daftar tamu di Dashboard Tuan Rumah.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border border-[#EEDFD9] bg-white p-6 sm:p-8 space-y-6"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1.5">
              Jenis Acara
            </label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value as EventType)}
              className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2.5 text-sm"
            >
              <option value="pernikahan">Pernikahan</option>
              <option value="aqiqah">Tasyakuran Aqiqah</option>
              <option value="ulang-tahun">Ulang Tahun</option>
              <option value="pengajian">Pengajian / Doa Bersama</option>
            </select>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1.5">
              Tema Awal
            </label>
            <select
              value={themeId}
              onChange={(e) => setThemeId(e.target.value as ThemeId)}
              className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2.5 text-sm"
            >
              {SAAS_THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.minTier === "free" ? "Gratis" : `Paket ${t.minTier}`})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1.5">
              {eventType === "pernikahan" ? "Nama Mempelai Pria" : "Nama Tokoh / Anak"}
            </label>
            <input
              type="text"
              required
              value={primaryName}
              onChange={(e) => {
                setPrimaryName(e.target.value);
                if (!slug) {
                  handleSlugAuto(
                    eventType === "pernikahan"
                      ? `${e.target.value}-${secondaryName || "pasangan"}`
                      : e.target.value
                  );
                }
              }}
              placeholder="Contoh: Bagas Pratama"
              className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2.5 text-sm"
            />
          </div>

          {eventType === "pernikahan" && (
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1.5">
                Nama Mempelai Wanita
              </label>
              <input
                type="text"
                required
                value={secondaryName}
                onChange={(e) => setSecondaryName(e.target.value)}
                placeholder="Contoh: Nadia Putri"
                className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2.5 text-sm"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1.5">
            Tautan Undangan (Slug)
          </label>
          <div className="flex items-center border border-[#EEDFD9] bg-[#FDF6F3]">
            <span className="px-3 py-2.5 font-mono text-xs text-[#6B5058] border-r border-[#EEDFD9]">
              akuundang.my.id/u/
            </span>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => handleSlugAuto(e.target.value)}
              placeholder="bagas-nadia"
              className="flex-1 bg-transparent px-3 py-2.5 font-mono text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1.5">
              Tanggal Acara
            </label>
            <input
              type="date"
              required
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1.5">
              Kota
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1.5">
              Nama Lokasi / Gedung
            </label>
            <input
              type="text"
              required
              value={venueName}
              onChange={(e) => setVenueName(e.target.value)}
              className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2.5 text-sm"
            />
          </div>
        </div>

        {error && (
          <div className="border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#2D161E] text-white py-3 px-5 font-mono text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2 hover:bg-[#9D174D] transition-colors disabled:opacity-60"
        >
          {submitting ? "Membuat Draf..." : "Simpan Draf & Masuk ke Dashboard"}
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

export default function BuatPage() {
  return (
    <div className="min-h-screen bg-[#FDF6F3] text-[#2D161E] flex flex-col">
      <EditorialNav activePath="/buat" />
      <main className="flex-1">
        <React.Suspense fallback={<div className="p-8 text-sm">Memuat...</div>}>
          <BuatForm />
        </React.Suspense>
      </main>
      <EditorialFooter />
    </div>
  );
}
