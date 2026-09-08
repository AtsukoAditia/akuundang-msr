'use client';

import { LANDING_FEATURES } from '@/config/landing';
import {
  Calendar,
  Clock,
  Gift,
  Heart,
  Image,
  Images,
  MapPin,
  MessageSquare,
  Music,
  Shield,
  Smartphone,
  UserCheck,
  CalendarDays,
} from 'lucide-react';
import { motion } from 'motion/react';
import ScrollReveal from '@/components/animation/ScrollReveal';
import StaggerChildren, { StaggerItem } from '@/components/animation/StaggerChildren';

const iconMap: Record<string, React.ElementType> = {
  Heart,
  Smartphone,
  Calendar,
  CalendarDays,
  Image,
  Images,
  Music,
  Shield,
  MapPin,
  Clock,
  Gift,
  MessageSquare,
  UserCheck,
};

const popularFeatures = new Set(['Desain Elegan', 'Nama Tamu Personal', 'RSVP & Buku Tamu', 'Galeri Foto']);

export default function FeaturesSection() {
  return (
    <section id="fitur" className="relative px-6 py-24 overflow-hidden" style={{ backgroundColor: '#FFFBF0' }}>
      <div className="absolute inset-0 bg-noise-texture opacity-[0.02]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gold/5 blur-3xl rounded-full" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-3">Fitur</p>
            <h2 className="section-title">Fitur Unggulan</h2>
            <div className="ornament-line mt-4"><div className="deco-dot" /></div>
            <p className="section-subtitle mt-4">Semua yang Anda butuhkan untuk undangan digital yang berkesan</p>
          </div>
        </ScrollReveal>

        <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {LANDING_FEATURES.map((f) => {
            const Icon = iconMap[f.icon] ?? Heart;
            const isPopular = popularFeatures.has(f.title);
            return (
              <StaggerItem key={f.title}>
                <motion.div
                  className="group relative rounded-2xl border border-gold/15 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 hover:border-gold/25"
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {/* Popular badge */}
                  {isPopular && (
                    <div className="absolute -top-2 -right-2 rounded-full bg-gradient-to-br from-gold to-amber-400 text-[10px] font-bold text-burgundy px-2.5 py-0.5 shadow-sm">
                      Populer
                    </div>
                  )}

                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="relative">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 group-hover:bg-gold/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Icon size={24} className="text-gold group-hover:text-gold-600 transition-colors" />
                    </div>
                    <h3 className="mb-2 font-display text-lg font-semibold text-burgundy group-hover:text-burgundy-600 transition-colors">
                      {f.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-burgundy/60">{f.description}</p>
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
