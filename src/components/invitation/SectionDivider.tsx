"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";

type Variant = "floral" | "wave" | "dots" | "heart";

interface Props {
  variant?: Variant;
  className?: string;
}

export default function SectionDivider({ variant = "heart", className }: Props) {
  if (variant === "floral") {
    return (
      <div className={`relative py-8 ${className ?? ""}`}>
        <motion.svg
          viewBox="0 0 800 60"
          className="mx-auto w-full max-w-2xl"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          style={{ color: "rgba(var(--theme-accent-rgb), 0.30)" }}
          initial={{ opacity: 0, scaleX: 0.8 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d="M0 30 Q200 10 400 30 Q600 50 800 30" />
          <path d="M100 30 Q200 45 300 30 Q400 15 500 30 Q600 45 700 30" />
          <ellipse cx="400" cy="28" rx="8" ry="4" className="fill-gold/20" />
          <ellipse cx="300" cy="32" rx="6" ry="3" className="fill-gold/15" />
          <ellipse cx="500" cy="26" rx="6" ry="3" className="fill-gold/15" />
          <circle cx="400" cy="30" r="2.5" className="fill-gold/50" />
        </motion.svg>
      </div>
    );
  }

  if (variant === "wave") {
    return (
      <div className={`relative overflow-hidden py-3 ${className ?? ""}`}>
        <motion.svg
          viewBox="0 0 1200 40"
          className="w-full"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          style={{ color: "rgba(var(--theme-accent-rgb), 0.20)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <path d="M0 20 Q150 5 300 20 Q450 35 600 20 Q750 5 900 20 Q1050 35 1200 20" />
          <path d="M0 25 Q150 10 300 25 Q450 40 600 25 Q750 10 900 25 Q1050 40 1200 25" />
        </motion.svg>
      </div>
    );
  }

  if (variant === "dots") {
    return (
      <motion.div
        className={`flex items-center justify-center gap-6 py-6 ${className ?? ""}`}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="h-px w-16 bg-gradient-to-r from-transparent"
          style={{ backgroundImage: `linear-gradient(to right, transparent, rgba(var(--theme-accent-rgb), 0.30))` }}
        />
        <div className="flex gap-2 items-center">
          {[0.4, 0.65, 1, 0.65, 0.4].map((o, i) => (
            <motion.span
              key={i}
              className="w-1.5 h-1.5 rounded-full block"
              style={{ background: "rgb(var(--theme-accent-rgb))", opacity: o }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
            />
          ))}
        </div>
        <div className="h-px w-16"
          style={{ backgroundImage: `linear-gradient(to left, transparent, rgba(var(--theme-accent-rgb), 0.30))` }}
        />
      </motion.div>
    );
  }

  // heart (default) — enhanced
  return (
    <motion.div
      className={`flex items-center justify-center gap-4 py-5 ${className ?? ""}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="h-px w-16"
        style={{ background: `linear-gradient(to right, transparent, rgba(var(--theme-accent-rgb), 0.30))` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart className="h-4 w-4 fill-gold/30 text-gold/50" />
      </motion.div>
      <motion.div
        className="h-px w-16"
        style={{ background: `linear-gradient(to left, transparent, rgba(var(--theme-accent-rgb), 0.30))` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  );
}
