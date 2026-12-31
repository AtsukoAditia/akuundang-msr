import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { EditorialFooter, EditorialNav } from "@/components/saas/EditorialNav";
import LandingInteractive from "@/components/saas/LandingInteractive";
import { listInvitations } from "@/lib/saas/store";
import { TIER_PLANS } from "@/lib/saas/pricing";
import { SAAS_THEMES } from "@/lib/saas/themes";
import { SITE_NAME, SITE_URL } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Undangan Digital & Manajemen Tamu`,
  description:
    "Platform undangan digital modern dengan tombol buka undangan, backsound musik latar, manajemen tamu WhatsApp, RSVP, amplop digital, dan buku tamu check-in hari-H.",
  openGraph: {
    title: SITE_NAME,
    description: "Undangan digital & manajemen tamu berkarakter editorial.",
    url: SITE_URL,
    type: "website",
  },
};

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Susun Konten & Pilih Tema",
    desc: "Isi profil acara, jadwal akad/tasyakuran, foto galeri, dan rekening amplop dalam satu struktur data. Ganti tema kapan saja tanpa mengetik ulang.",
  },
  {
    num: "02",
    title: "Impor Tamu & Kirim WA Personal",
    desc: "Unggah daftar tamu CSV, nomor 08 otomatis dinormalisasi ke 628, lalu bagikan tautan unik dengan sapaan personal per tamu.",
  },
  {
    num: "03",
    title: "Pantau RSVP, Amplop & Check-In",
    desc: "Lihat siapa yang sudah membuka undangan, rekap kehadiran & pax, konfirmasi amplop digital, hingga check-in tamu di lokasi.",
  },
];

const FAQS = [
  {
    q: "Apakah semua undangan memiliki tombol Buka Undangan dan musik latar?",
    a: "Ya. Setiap halaman undangan publik diawali layar sampul dengan sapaan personal tamu dan tombol Buka Undangan yang langsung memutar musik latar secara halus.",
  },
  {
    q: "Apakah data tamu hilang jika saya mengganti tema?",
    a: "Tidak. Data acara, daftar tamu, status kirim WA, RSVP, ucapan, dan rekap amplop tersimpan terpisah dari komponen tema sehingga Anda bebas berganti tema kapan saja.",
  },
  {
    q: "Bagaimana skema biaya jika saya mulai dari paket Gratis lalu upgrade?",
    a: "Anda cukup membayar selisih harga dari paket sebelumnya. Misalnya dari Basic (Rp20.000) ke Plus (Rp50.000), Anda hanya membayar Rp30.000.",
  },
  {
    q: "Acara apa saja yang didukung di AkuUndang?",
    a: "Pernikahan (Akad & Resepsi), Tasyakuran Aqiqah, Ulang Tahun Anak & Dewasa, hingga Pengajian & Walimatussafar.",
  },
];

export default function HomePage() {
  const seeds = listInvitations().slice(0, 5);

  return (
    <div className="min-h-screen bg-[#FDF6F3] text-[#2D161E]">
      <EditorialNav activePath="/" />

      <main>
        {seeds.length > 0 && <LandingInteractive seedInvitations={seeds} />}

        {/* 3-Step Workflow */}
        <section className="border-b border-[#EEDFD9] bg-white/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FCE7F3] px-3.5 py-1 text-xs font-semibold text-[#9D174D]">
                  Alur Kerja
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-[#2D161E]">
                  Dari draf hingga buku tamu hari-H dalam satu alur.
                </h2>
              </div>
              <Link
                href="/buat"
                className="text-sm font-semibold text-[#9D174D] hover:text-[#7B123C] hover:underline"
              >
                Buat Draf Sekarang →
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-3xl border border-[#EEDFD9] bg-white p-7 sm:p-8 space-y-4 shadow-[0_12px_36px_-14px_rgba(157,23,77,0.10)] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF2F8] font-serif text-xl font-semibold text-[#9D174D]">
                    {step.num}
                  </div>
                  <h3 className="font-serif text-2xl text-[#2D161E]">{step.title}</h3>
                  <p className="text-sm text-[#6B5058] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Theme Catalog Preview (5 Themes + Indonesian Events) */}
        <section className="border-b border-[#EEDFD9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-semibold text-[#92400E]">
                  Koleksi Tema &amp; Contoh Acara Indonesia
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-[#2D161E]">
                  Beragam nuansa untuk pernikahan, aqiqah, ulang tahun, &amp; pengajian.
                </h2>
              </div>
              <Link
                href="/tema"
                className="text-sm font-semibold text-[#9D174D] hover:text-[#7B123C] hover:underline"
              >
                Lihat Semua ({SAAS_THEMES.length} Tema) →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SAAS_THEMES.slice(0, 6).map((theme) => (
                <div
                  key={theme.id}
                  className="overflow-hidden rounded-3xl border border-[#EEDFD9] bg-white flex flex-col justify-between shadow-[0_10px_32px_-14px_rgba(157,23,77,0.10)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(157,23,77,0.18)]"
                >
                  <div
                    className="h-44 p-6 border-b border-[#EEDFD9] flex flex-col justify-between"
                    style={{
                      backgroundColor: theme.palette.bg,
                      color: theme.palette.ink,
                    }}
                  >
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="rounded-full bg-white/70 px-2.5 py-0.5 backdrop-blur-sm text-[#2D161E]">
                        {theme.style}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 font-semibold"
                        style={{ color: theme.palette.accent, backgroundColor: "rgba(255,255,255,0.75)" }}
                      >
                        {theme.minTier === "free"
                          ? "Gratis"
                          : `Paket ${theme.minTier}`}
                      </span>
                    </div>
                    <div>
                      <div className="font-serif text-3xl">{theme.name}</div>
                      <div className="text-xs opacity-75 mt-1">
                        {theme.tagline}
                      </div>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <p className="text-sm text-[#6B5058] leading-relaxed">
                      {theme.description}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-[#F4E8E3]">
                      <Link
                        href={`/u/${theme.sampleSlug}?theme=${theme.id}&to=Bapak+Ahmad`}
                        className="text-xs font-semibold text-[#9D174D] hover:underline"
                      >
                        Buka Contoh →
                      </Link>
                      <Link
                        href={`/buat?theme=${theme.id}`}
                        className="rounded-full bg-[#9D174D] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#831843] transition-colors"
                      >
                        Pakai Tema
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transparent Pricing */}
        <section className="border-b border-[#EEDFD9] bg-white/60" id="harga">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FCE7F3] px-3.5 py-1 text-xs font-semibold text-[#9D174D]">
                Harga Transparan
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-[#2D161E]">
                Sekali bayar seumur hidup. Upgrade cukup bayar selisihnya.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {TIER_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-3xl border p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 ${
                    plan.highlighted
                      ? "bg-white border-[#9D174D] ring-2 ring-[#9D174D]/15 shadow-[0_18px_42px_-12px_rgba(157,23,77,0.22)]"
                      : "bg-[#FFFBF9] border-[#EEDFD9] shadow-[0_8px_24px_-12px_rgba(157,23,77,0.08)]"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#9D174D]">
                        {plan.name}
                      </span>
                      {plan.highlighted && (
                        <span className="rounded-full bg-[#9D174D] text-white px-2.5 py-0.5 text-[10px] font-semibold">
                          Populer
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="font-serif text-3xl text-[#2D161E]">{plan.priceLabel}</div>
                      <div className="text-[11px] text-[#6B5058] mt-1">
                        {plan.billingNote}
                      </div>
                    </div>
                    <p className="text-xs text-[#6B5058] leading-relaxed">
                      {plan.summary}
                    </p>
                    <ul className="space-y-2 pt-3 border-t border-[#F4E8E3]">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[#2D161E]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#9D174D] mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={plan.id === "custom" ? "/dashboard?tab=upgrade" : "/buat"}
                    className={`w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 px-4 text-xs font-semibold transition-colors ${
                      plan.highlighted
                        ? "bg-[#9D174D] text-white hover:bg-[#831843] shadow-md shadow-[#9D174D]/25"
                        : "border border-[#9D174D]/30 text-[#9D174D] hover:bg-[#9D174D] hover:text-white"
                    }`}
                  >
                    {plan.id === "free" ? "Coba Gratis" : "Pilih Paket"}
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-semibold text-[#92400E]">
                Tanya Jawab
              </div>
              <h2 className="font-serif text-3xl text-[#2D161E]">
                Hal yang sering ditanyakan.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-3">
              {FAQS.map((item) => (
                <div key={item.q} className="rounded-2xl border border-[#EEDFD9] bg-white p-6 space-y-2 shadow-[0_6px_20px_-10px_rgba(157,23,77,0.08)]">
                  <h3 className="font-serif text-xl font-semibold text-[#2D161E]">
                    {item.q}
                  </h3>
                  <p className="text-sm text-[#6B5058] leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <EditorialFooter />
    </div>
  );
}
