'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '@/config/site';
import ScrollReveal from '@/components/animation/ScrollReveal';

interface FAQ {
  q: string;
  a: string;
  category: 'umum' | 'fitur' | 'pembayaran' | 'teknis';
}

const faqs: FAQ[] = [
  {
    q: 'Apa itu AdaUndangan?',
    a: 'AdaUndangan adalah platform undangan pernikahan digital — website undangan personal yang bisa dibagikan via link. Tanpa aplikasi, tanpa ribet. Tamu cukup klik link untuk melihat detail acara, konfirmasi kehadiran, kirim ucapan, dan simpan ke kalender.',
    category: 'umum',
  },
  {
    q: 'Berapa lama undangan aktif?',
    a: 'Tergantung paket: Basic aktif 3 bulan, Standard 6 bulan, Premium 12 bulan, dan Custom sesuai kesepakatan. Masa aktif dihitung sejak undangan dipublikasikan.',
    category: 'umum',
  },
  {
    q: 'Apakah bisa ganti tema setelah jadi?',
    a: 'Bisa! Di paket Standard ke atas, kamu bebas ganti tema kapan saja — 5 pilihan tema elegan: Classic, Elegant, Modern, Rustic, dan Minimalist. Tinggal pilih di dashboard, langsung update.',
    category: 'fitur',
  },
  {
    q: 'Fitur RSVP & Buku Tamu bagaimana cara kerjanya?',
    a: 'Tamu isi form konfirmasi hadir/tidak + ucapan. Data otomatis tersimpan rapi di Google Spreadsheet yang kami sediakan. Kamu bisa pantau real-time siapa yang hadir, berapa jumlah tamu, dan baca semua ucapan.',
    category: 'fitur',
  },
  {
    q: 'Apakah tamu perlu install aplikasi?',
    a: 'Tidak perlu sama sekali! Undangan bisa dibuka langsung di browser HP, tablet, atau laptop. Cukup bagikan link — semudah kirim chat WhatsApp.',
    category: 'umum',
  },
  {
    q: 'Bagaimana cara pembayaran?',
    a: 'Transfer bank / e-wallet. Setelah transfer, kirim bukti via WhatsApp, tim kami verifikasi dalam hitungan menit dan undangan langsung kami buatkan. Proses cepat, tidak berhari-hari.',
    category: 'pembayaran',
  },
  {
    q: 'Apakah bisa custom domain?',
    a: 'Bisa di paket Premium ke atas. Misalnya: rina-andi.com atau pernikahan-rina-andi.web.id. Untuk paket Basic & Standard, subdomain default: rina-andi.adaundangan.atsukoaditia.my.id.',
    category: 'fitur',
  },
  {
    q: 'Apakah ada batasan jumlah tamu?',
    a: 'Tidak ada batasan! Sebanyak apapun tamu undanganmu, semua bisa akses link yang sama. Setiap tamu juga mendapat sapaan personal dengan namanya di undangan.',
    category: 'umum',
  },
  {
    q: 'Bagaimana jika ada revisi setelah jadi?',
    a: 'Revisi detail (tanggal, alamat, foto, teks) gratis 3x di semua paket. Untuk revisi desain major, kontak tim kami — kami bantu semaksimal mungkin.',
    category: 'teknis',
  },
  {
    q: 'Apakah undangan bisa dibuka offline?',
    a: 'Untuk akses awal perlu internet. Tapi setelah dibuka sekali, sebagian konten bisa di-cache browser — jadi kalau sinyal hilang sebentar, undangan tetap bisa dilihat.',
    category: 'teknis',
  },
];

const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'umum', label: 'Umum' },
  { id: 'fitur', label: 'Fitur' },
  { id: 'pembayaran', label: 'Pembayaran' },
  { id: 'teknis', label: 'Teknis' },
] as const;

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return faqs.filter((f) => {
      if (filter !== 'all' && f.category !== filter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!f.q.toLowerCase().includes(q) && !f.a.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [filter, search]);

  return (
    <section id="faq" className="relative px-6 py-24 overflow-hidden" style={{ backgroundColor: 'rgb(255, 253, 247)' }}>
      <div className="absolute inset-0 bg-noise-texture opacity-[0.02]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gold/5 blur-3xl rounded-full" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <ScrollReveal>
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-3">Pertanyaan</p>
            <h2 className="section-title">
              Yang Sering Ditanyakan
            </h2>
            <div className="ornament-line mt-4"><div className="deco-dot" /></div>
            <p className="section-subtitle mt-4">Punya pertanyaan? Mungkin sudah ada jawabannya di sini</p>
          </div>
        </ScrollReveal>

        {/* Search + Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-burgundy/30" />
            <input
              type="text"
              placeholder="Cari pertanyaan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gold/15 bg-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold/30 transition-all shadow-sm placeholder:text-burgundy/30 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filter === cat.id
                    ? 'bg-burgundy text-ivory shadow-md'
                    : 'bg-ivory text-burgundy/60 border border-gold/15 hover:border-gold/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-12 text-burgundy/40 text-sm">
              Tidak ada hasil untuk &ldquo;{search}&rdquo;
            </div>
          )}
          {filtered.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <motion.div
                key={`${faq.q}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                viewport={{ once: true }}
                className={`rounded-2xl border bg-white transition-all ${
                  isOpen ? 'border-gold/20 shadow-md' : 'border-gold/10 shadow-sm hover:shadow-card'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left gap-4"
                >
                  <span className={`font-semibold text-sm transition-colors ${isOpen ? 'text-burgundy' : 'text-burgundy/80'}`}>
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isOpen ? 'bg-gold/15 rotate-180' : 'bg-ivory border border-gold/10'
                    }`}
                  >
                    <ChevronDown className={`w-3.5 h-3.5 ${isOpen ? 'text-gold' : 'text-burgundy/40'}`} />
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-burgundy/60 leading-relaxed text-sm">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.3}>
          <div className="text-center mt-14">
            <p className="text-sm text-burgundy/50 mb-4">Masih ada pertanyaan?</p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-600 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Chat WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
