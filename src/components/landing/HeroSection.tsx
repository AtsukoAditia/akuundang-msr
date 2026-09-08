'use client';

import Link from 'next/link';
import { DEMO_SLUG, WHATSAPP_LINK } from '@/config/site';
import { motion } from 'motion/react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden" style={{ backgroundColor: '#6B0F1A' }}>
      {/* Solid burgundy background — always visible, no Tailwind dependency */}
      <div className="absolute inset-0 z-0" style={{ backgroundColor: '#6B0F1A' }}>
        {/* Gradient mesh overlay for depth */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #5A0D16 0%, #6B0F1A 30%, #7A1122 60%, #6B0F1A 100%)' }} />
        
        {/* Animated mesh overlay */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating gradient orbs */}
          <motion.div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full"
            animate={{ x: [0, 40, 0], y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ filter: 'blur(60px)', background: 'radial-gradient(circle, rgba(197, 165, 114, 0.15) 0%, transparent 70%)' }}
          />
          <motion.div
            className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full"
            animate={{ x: [0, -30, 0], y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            style={{ filter: 'blur(50px)', background: 'radial-gradient(circle, rgba(232, 136, 136, 0.12) 0%, transparent 70%)' }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full"
            animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            style={{ filter: 'blur(40px)', background: 'radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%)' }}
          />
        </div>

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              left: `${10 + (i % 4) * 25}%`,
              top: `${15 + Math.floor(i / 4) * 20}%`,
              background: 'rgba(197, 165, 114, 0.4)',
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: 4 + i * 0.3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      {/* Floating mockup card effect */}
      <div className="absolute top-1/4 right-4 sm:right-8 lg:right-16 z-10 hidden md:block">
        <motion.div
          className="relative w-64 h-40 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden"
          animate={{ y: [-10, 10, -10], rotate: [-2, 2, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
          <div className="absolute top-4 left-4 w-16 h-16 rounded-lg bg-white/20 backdrop-blur-sm" />
          <div className="absolute bottom-4 left-4 right-4 h-2 rounded-full bg-white/20" />
          <div className="absolute top-4 right-4 flex gap-1">
            {[1, 2, 3].map((d) => (
              <div key={d} className="w-2 h-2 rounded-full bg-white/30" />
            ))}
          </div>
          {/* Glow effect */}
          <div className="absolute -inset-1 rounded-2xl -z-10" style={{ background: 'linear-gradient(135deg, rgba(197, 165, 114, 0.1), transparent)' }} />
        </motion.div>
      </div>

      <div className="absolute bottom-1/4 left-4 sm:left-8 lg:left-16 z-10 hidden md:block">
        <motion.div
          className="relative w-56 h-36 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden"
          animate={{ y: [10, -10, 10], rotate: [2, -2, 2] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
          <div className="absolute top-4 left-4 w-12 h-12 rounded-lg bg-white/20 backdrop-blur-sm" />
          <div className="absolute bottom-4 left-4 right-4 h-1.5 rounded-full bg-white/20" />
          <div className="absolute top-4 right-4 flex gap-1">
            {[1, 2].map((d) => (
              <div key={d} className="w-1.5 h-1.5 rounded-full bg-white/30" />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-4xl px-6 text-center">
        {/* Top badge */}
        <motion.div
          className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/15 px-4 py-2 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Heart className="h-3.5 w-3.5" style={{ color: '#C5A572', fill: '#C5A572' }} />
          <span className="text-xs uppercase tracking-widest text-white/90">Undangan Pernikahan Digital</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl mb-6 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[#FFD700]">Bagikan Hari Bahagia</span>
          <br />
          <span className="text-white">dalam Satu Tautan</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          Buat website undangan pernikahan yang elegan, personal, dan mudah dibagikan.
          Tanpa aplikasi, tanpa ribet — cukup satu link.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              href={`/${DEMO_SLUG}`}
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-all"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #FBBF24)', color: '#6B0F1A', boxShadow: '0 4px 16px rgba(197, 165, 114, 0.25)' }}
            >
              Lihat Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 backdrop-blur-sm px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/15 hover:border-white/40"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
          >
            <Sparkles className="h-4 w-4" />
            Pesan Sekarang
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll</span>
            <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
              <motion.div
                className="w-1 h-1.5 rounded-full bg-white/50"
                animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
