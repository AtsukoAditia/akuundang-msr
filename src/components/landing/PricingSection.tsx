'use client';

import { PRICING_PACKAGES } from '@/config/landing';
import { WHATSAPP_LINK } from '@/config/site';
import { Check, Sparkles, Shield, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollReveal from '@/components/animation/ScrollReveal';
import StaggerChildren, { StaggerItem } from '@/components/animation/StaggerChildren';

export default function PricingSection() {
  return (
    <section id="paket" className="relative px-6 py-24 overflow-hidden" style={{ backgroundColor: 'rgb(253, 247, 224)' }}>
      <div className="absolute inset-0 bg-noise-texture opacity-[0.02]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-burgundy/5 blur-3xl rounded-full" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-3">Harga</p>
            <h2 className="section-title">Paket Harga</h2>
            <div className="ornament-line mt-4"><div className="deco-dot" /></div>
            <p className="section-subtitle mt-4">Pilih paket yang sesuai kebutuhan Anda</p>
          </div>
        </ScrollReveal>

        <StaggerChildren className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 items-start" stagger={0.1}>
          {PRICING_PACKAGES.map((pkg) => {
            const isStandard = pkg.name === 'Standard';
            const isHighlight = (pkg.highlight ?? false) || isStandard;

            return (
              <StaggerItem key={pkg.name}>
                <motion.div
                  className={`relative rounded-2xl p-6 h-full flex flex-col transition-all duration-300 group ${
                    isHighlight
                      ? 'border-2 border-transparent bg-clip-padding shadow-2xl scale-105 z-10'
                      : 'border border-gold/15 bg-white shadow-sm hover:shadow-card-hover'
                  }`}
                  style={
                    isHighlight
                      ? {
                          backgroundImage:
                            'linear-gradient(white, white), linear-gradient(135deg, #d4af37, #fbbf24)',
                          backgroundOrigin: 'padding-box, border-box',
                          backgroundClip: 'padding-box, border-box',
                          borderColor: 'transparent',
                        }
                      : undefined
                  }
                  whileHover={{ y: isHighlight ? -2 : -6, scale: isHighlight ? 1.05 : 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {/* Popular badge */}
                  {isHighlight && (
                    <>
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-gold to-amber-400 px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-burgundy shadow-lg">
                          <Sparkles className="h-3 w-3" />
                          {isStandard ? 'Populer' : 'Terlaris'}
                        </span>
                      </div>

                      {/* Trust badge */}
                      {isStandard && (
                        <motion.div
                          className="mt-6 mb-2 flex items-center justify-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3 py-1.5"
                          initial={{ scale: 0.9, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          <Zap className="h-3.5 w-3.5 text-amber-500" />
                          <span className="text-xs font-semibold text-amber-800">90% pilih Standard</span>
                        </motion.div>
                      )}
                    </>
                  )}

                  {/* Glow behind highlight card */}
                  {isHighlight && (
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  )}

                  <div className="relative">
                    <div className="mb-1">
                      <h3 className="font-display text-xl font-bold text-burgundy">{pkg.name}</h3>
                      <p className={`font-display text-3xl font-bold mt-2 ${isHighlight ? 'text-burgundy' : 'text-burgundy'}`}>{pkg.price}</p>
                      <p className="text-xs text-burgundy/40 mt-1">{pkg.features.length} fitur tersedia</p>
                    </div>

                    <ul className="my-6 space-y-3 flex-1">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm text-burgundy/70">
                          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors">
                            <Check size={11} className="text-gold" />
                          </div>
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                        isHighlight
                          ? 'bg-gradient-to-br from-gold to-amber-400 text-burgundy hover:shadow-gold-md shadow-gold-sm'
                          : 'bg-burgundy text-ivory hover:bg-burgundy-600'
                      }`}
                    >
                      Pesan
                    </a>

                    {/* Extra trust indicator */}
                    {isHighlight && (
                      <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-burgundy/50">
                        <Shield className="h-3.5 w-3.5 text-gold" />
                        <span>Pembayaran aman & garansi revisi</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
