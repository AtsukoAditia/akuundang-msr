'use client';

import { motion } from 'motion/react';
import { Package, FileText, CreditCard, Rocket, Sparkles } from 'lucide-react';
import { ORDER_STEPS } from '@/config/landing';
import { WHATSAPP_LINK } from '@/config/site';
import ScrollReveal from '@/components/animation/ScrollReveal';
import StaggerChildren, { StaggerItem } from '@/components/animation/StaggerChildren';

const iconMap: Record<number, React.ElementType> = {
  1: Package,
  2: FileText,
  3: CreditCard,
  4: Rocket,
};

export default function CaraPesanSection() {
  return (
    <section id="cara-pesan" className="relative px-6 py-24 overflow-hidden" style={{ backgroundColor: '#FFFEF8' }}>
      <div className="absolute inset-0 bg-noise-texture opacity-[0.02]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-3">Langkah Mudah</p>
            <h2 className="section-title">Cara Pesan</h2>
            <div className="ornament-line mt-4"><div className="deco-dot" /></div>
            <p className="section-subtitle mt-4">Proses mudah dalam 4 langkah — undangan siap dalam hitungan menit</p>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Horizontal connector line on desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[12%] right-[12%] h-px bg-gradient-to-r from-gold/20 via-gold/40 to-gold/20" />

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" stagger={0.12}>
            {ORDER_STEPS.map((s) => {
              const Icon = iconMap[s.step] ?? Package;
              return (
                <StaggerItem key={s.step}>
                  <motion.div
                    className="relative group"
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <div className="relative bg-white rounded-2xl p-6 border border-gold/15 shadow-sm hover:shadow-card-hover hover:border-gold/25 transition-all duration-300">
                      {/* Step number */}
                      <div className="absolute -top-3.5 -left-3.5 w-9 h-9 rounded-full bg-gradient-to-br from-burgundy to-burgundy-700 flex items-center justify-center text-ivory font-bold text-sm shadow-burgundy-sm ring-2 ring-white">
                        {s.step}
                      </div>

                      {/* Icon */}
                      <div className="w-14 h-14 rounded-xl bg-gold/10 group-hover:bg-gold/20 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110">
                        <Icon className="w-7 h-7 text-gold-600" />
                      </div>

                      <h3 className="font-display font-semibold text-[16px] text-burgundy mb-1.5">{s.title}</h3>
                      <p className="text-[13px] leading-relaxed text-burgundy/60">{s.description}</p>

                      {/* Subtle glow on hover */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.3}>
          <div className="text-center mt-14">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy px-8 py-3.5 text-sm font-semibold text-ivory shadow-burgundy-sm hover:bg-burgundy-600 hover:shadow-burgundy-md transition-all group"
            >
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              Pesan Sekarang
            </a>
            <p className="mt-3 text-xs text-burgundy/40">Respon cepat via WhatsApp — tidak berhari-hari</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
