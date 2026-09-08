"use client";

import { motion } from "motion/react";
import { Heart } from "lucide-react";
import ScrollReveal from "@/components/animation/ScrollReveal";

interface Props {
  coupleName1: string;
  coupleName2: string;
  closingMessage?: string;
}

export default function ClosingSection({ coupleName1, coupleName2, closingMessage }: Props) {
  const message =
    closingMessage ??
    "Atas kehadiran dan doa restu yang telah diberikan, kami mengucapkan terima kasih yang sebesar-besarnya.";

  return (
    <section className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 45% 50% at 50% 50%, rgba(var(--theme-accent-rgb), 0.08) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 3) * 15}%`,
            background: "rgb(var(--theme-accent-rgb))",
          }}
          animate={{ y: [0, -20, 0], opacity: [0.15, 0.4, 0.15], scale: [1, 1.3, 1] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <ScrollReveal>
          <motion.div
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
            style={{ background: "rgba(var(--theme-accent-rgb), 0.10)" }}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart className="h-7 w-7" style={{ fill: "rgba(var(--theme-accent-rgb), 0.3)", color: "rgb(var(--theme-accent-rgb))" }} />
          </motion.div>

          <p className="mb-8 text-sm leading-relaxed"
            style={{ color: "rgba(var(--theme-primary-rgb), 0.65)" }}
          >
            {message}
          </p>

          <div className="ornament-line mb-6">
            <div className="deco-dot" />
          </div>

          <p className="font-display text-4xl font-bold shimmer-gold mb-3">
            {coupleName1} & {coupleName2}
          </p>

          <p className="text-xs uppercase tracking-[0.3em] mt-4"
            style={{ color: "rgba(var(--theme-primary-rgb), 0.4)" }}
          >
            Kami yang berbahagia
          </p>

          <div className="ornament-line mt-6">
            <div className="deco-dot" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
