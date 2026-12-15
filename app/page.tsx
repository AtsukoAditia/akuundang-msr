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
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413]">
      <EditorialNav activePath="/" />

      <main>
        {seeds.length > 0 && <LandingInteractive seedInvitations={seeds} />}

        {/* 3-Step Workflow */}
        <section className="border-b border-[#DEDBD3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#1F4E3D]">
                  Alur Kerja
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                  Dari draf hingga buku tamu hari-H dalam satu alur.
                </h2>
              </div>
              <Link
                href="/buat"
                className="font-mono text-xs uppercase tracking-wider text-[#1F4E3D] hover:underline"
              >
                Buat Draf Sekarang →
              </Link>
            </div>

            <div className="grid md:grid-cols-3 border-t border-l border-[#DEDBD3]">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="border-r border-b border-[#DEDBD3] bg-white p-6 sm:p-7 space-y-4"
                >
                  <div className="font-mono text-xs text-[#1F4E3D]">
                    {step.num}
                  </div>
                  <h3 className="font-serif text-2xl">{step.title}</h3>
                  <p className="text-sm text-[#5C5B57] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Theme Catalog Preview (5 Themes + Indonesian Events) */}
        <section className="border-b border-[#DEDBD3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#1F4E3D]">
                  Koleksi Tema &amp; Contoh Acara Indonesia
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                  Beragam nuansa untuk pernikahan, aqiqah, ulang tahun, &amp; pengajian.
                </h2>
              </div>
              <Link
                href="/tema"
                className="font-mono text-xs uppercase tracking-wider text-[#1F4E3D] hover:underline"
              >
                Lihat Semua ({SAAS_THEMES.length} Tema) →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SAAS_THEMES.slice(0, 6).map((theme) => (
                <div
                  key={theme.id}
                  className="border border-[#DEDBD3] bg-white flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div
                    className="h-44 p-6 border-b border-[#DEDBD3] flex flex-col justify-between"
                    style={{
                      backgroundColor: theme.palette.bg,
                      color: theme.palette.ink,
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                      <span>{theme.style}</span>
                      <span style={{ color: theme.palette.accent }}>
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
                    <p className="text-sm text-[#5C5B57] leading-relaxed">
                      {theme.description}
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-[#DEDBD3]">
                      <Link
                        href={`/u/${theme.sampleSlug}?theme=${theme.id}&to=Bapak+Ahmad`}
                        className="font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#1F4E3D]"
                      >
                        Buka Contoh →
                      </Link>
                      <Link
                        href={`/buat?theme=${theme.id}`}
                        className="border border-[#141413] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider hover:bg-[#141413] hover:text-white transition-colors"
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
        <section className="border-b border-[#DEDBD3]" id="harga">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-10">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#1F4E3D]">
                Harga Transparan
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                Sekali bayar seumur hidup. Upgrade cukup bayar selisihnya.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#DEDBD3]">
              {TIER_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`border-r border-b border-[#DEDBD3] p-6 flex flex-col justify-between gap-6 ${
                    plan.highlighted
                      ? "bg-white ring-1 ring-inset ring-[#1F4E3D]"
                      : "bg-[#FAF9F6]"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#1F4E3D]">
                        {plan.name}
                      </span>
                      {plan.highlighted && (
                        <span className="font-mono text-[10px] uppercase tracking-wider bg-[#1F4E3D] text-white px-2 py-0.5">
                          Populer
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="font-serif text-3xl">{plan.priceLabel}</div>
                      <div className="font-mono text-[11px] text-[#5C5B57] mt-1">
                        {plan.billingNote}
                      </div>
                    </div>
                    <p className="text-xs text-[#5C5B57] leading-relaxed">
                      {plan.summary}
                    </p>
                    <ul className="space-y-2 pt-2 border-t border-[#DEDBD3]">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[#141413]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#1F4E3D] mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={plan.id === "custom" ? "/dashboard?tab=upgrade" : "/buat"}
                    className={`w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                      plan.highlighted
                        ? "bg-[#141413] text-white border-[#141413] hover:bg-[#1F4E3D] hover:border-[#1F4E3D]"
                        : "border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-white"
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
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#1F4E3D]">
                Tanya Jawab
              </div>
              <h2 className="font-serif text-3xl">
                Hal yang sering ditanyakan.
              </h2>
            </div>
            <div className="lg:col-span-8 border-t border-[#DEDBD3] divide-y divide-[#DEDBD3]">
              {FAQS.map((item) => (
                <div key={item.q} className="py-5 space-y-2">
                  <h3 className="font-medium text-base text-[#141413]">
                    {item.q}
                  </h3>
                  <p className="text-sm text-[#5C5B57] leading-relaxed">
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
