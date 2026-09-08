'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import ScrollReveal from '@/components/animation/ScrollReveal';

const testimonials = [
  {
    name: 'Rina & Andi',
    location: 'Jakarta',
    avatar: 'RA',
    rating: 5,
    text: 'Undangan digital dari AdaUndangan bikin acara kami makin berkesan. Tamu-tamu pada bilang desainnya elegan banget! Fitur RSVP juga memudahkan kami mengatur kursi.',
    paket: 'Premium',
    date: 'Juni 2026',
  },
  {
    name: 'Sari & Budi',
    location: 'Bandung',
    avatar: 'SB',
    rating: 5,
    text: 'Proses pemesanannya super gampang, cuma 10 menit langsung jadi. Tim supportnya juga responsif banget. Recommended!',
    paket: 'Standard',
    date: 'Mei 2026',
  },
  {
    name: 'Dewi & Eko',
    location: 'Surabaya',
    avatar: 'DE',
    rating: 5,
    text: 'Awalnya ragu pakai undangan digital, tapi ternyata jauh lebih praktis. Tamu bisa langsung simpan ke kalender dan share lokasi. Keren!',
    paket: 'Standard',
    date: 'April 2026',
  },
  {
    name: 'Lina & Fajar',
    location: 'Yogyakarta',
    avatar: 'LF',
    rating: 5,
    text: 'Desainnya cantik, bisa custom tema juga. Musik latar bikin undangan makin romantis. Tamu-tamu banyak yang screenshot dan share di sosmed!',
    paket: 'Premium',
    date: 'Maret 2026',
  },
  {
    name: 'Maya & Rudi',
    location: 'Bali',
    avatar: 'MR',
    rating: 5,
    text: 'Worth it banget! Harga terjangkau tapi kualitas premium. Fitur amplop digital sangat membantu, tamu yang jauh bisa tetap kasih hadiah.',
    paket: 'Basic',
    date: 'Februari 2026',
  },
];

export default function TestimoniSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimoni" className="relative px-6 py-24 overflow-hidden" style={{ backgroundColor: '#FFF5DC' }}>
      <div className="absolute inset-0 bg-noise-texture opacity-[0.02]" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-burgundy/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-3">Testimoni</p>
            <h2 className="section-title">Kata Mereka yang Sudah Bahagia</h2>
            <div className="ornament-line mt-4"><div className="deco-dot" /></div>
            <p className="section-subtitle mt-4">Ribuan pasangan sudah mempercayakan hari bahagia mereka kepada kami</p>
          </div>
        </ScrollReveal>

        {/* Carousel */}
        <div className="relative">
          <div className="relative h-[380px] md:h-[300px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-card-hover border border-gold/10 h-full flex flex-col">
                  <Quote className="w-10 h-10 text-gold/20 mb-4" />

                  <p className="text-burgundy/70 text-[15px] leading-relaxed flex-1 italic">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </p>

                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-gold/10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-burgundy to-burgundy-700 flex items-center justify-center text-ivory font-bold text-sm ring-2 ring-gold/20">
                        {testimonials[current].avatar}
                      </div>
                      <div>
                        <p className="font-display font-bold text-burgundy text-[15px]">{testimonials[current].name}</p>
                        <p className="text-xs text-burgundy/50">{testimonials[current].location} · {testimonials[current].date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex gap-0.5 mb-1 justify-end">
                        {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                        ))}
                      </div>
                      <span className="text-[11px] px-2.5 py-1 bg-gold/10 text-gold-700 rounded-full font-medium">
                        Paket {testimonials[current].paket}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white border border-gold/15 flex items-center justify-center hover:border-gold/30 hover:bg-gold/5 transition-all shadow-sm group"
            >
              <ChevronLeft className="w-4 h-4 text-burgundy/50 group-hover:text-burgundy" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-7 bg-gradient-to-r from-burgundy to-burgundy-600'
                      : 'w-2 bg-gold/20 hover:bg-gold/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white border border-gold/15 flex items-center justify-center hover:border-gold/30 hover:bg-gold/5 transition-all shadow-sm group"
            >
              <ChevronRight className="w-4 h-4 text-burgundy/50 group-hover:text-burgundy" />
            </button>
          </div>
        </div>

        {/* Trust badges */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 mt-14 text-center">
            <div>
              <p className="font-display text-3xl font-bold text-burgundy">1000+</p>
              <p className="text-xs text-burgundy/50 mt-1">Pasangan Bahagia</p>
            </div>
            <div className="w-px h-10 bg-gold/15 hidden sm:block" />
            <div>
              <p className="font-display text-3xl font-bold text-burgundy">4.9/5</p>
              <p className="text-xs text-burgundy/50 mt-1">Rating Kepuasan</p>
            </div>
            <div className="w-px h-10 bg-gold/15 hidden sm:block" />
            <div>
              <p className="font-display text-3xl font-bold text-burgundy">98%</p>
              <p className="text-xs text-burgundy/50 mt-1">Rekomendasikan</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
