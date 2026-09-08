"use client";

import { Button } from "@/components/ui/Button";
import { InvitationConfig } from "@/types/invitation";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Sparkles, Star } from "lucide-react";

interface Props {
  config: InvitationConfig;
  guestName: string;
  onOpen: () => void;
}

export default function InvitationCover({ config, guestName, onOpen }: Props) {
  const [mounted, setMounted] = useState(false);
  const couple = `${config.couple.groom.name} & ${config.couple.bride.name}`;
  const primaryEvent =
    config.events.find((e) => e.isPrimary) ?? config.events[0];
  const eventDate = primaryEvent ? new Date(primaryEvent.startAt) : null;

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const displayGuest = mounted ? guestName : "Bapak/Ibu/Saudara/i";

  // Staggered particle positions — deterministic, no layout shift
  const particles = [
    { x: "12%", y: "15%", size: 2, delay: 0 },
    { x: "80%", y: "10%", size: 1.5, delay: 0.5 },
    { x: "65%", y: "22%", size: 2, delay: 1.2 },
    { x: "25%", y: "72%", size: 1, delay: 0.8 },
    { x: "88%", y: "55%", size: 2.5, delay: 1.8 },
    { x: "45%", y: "82%", size: 1.5, delay: 2.2 },
    { x: "7%", y: "45%", size: 1, delay: 1.5 },
    { x: "92%", y: "78%", size: 1.5, delay: 0.3 },
    { x: "55%", y: "5%", size: 2, delay: 2.5 },
    { x: "35%", y: "88%", size: 1, delay: 1.0 },
  ];

  return (
    <AnimatePresence>
      <motion.section
        id="cover"
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
        style={{ background: "rgb(var(--theme-primary-rgb))" }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Background image */}
        {config.hero.backgroundImage && (
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url(${config.hero.backgroundImage})` }}
          />
        )}

        {/* Layered gradient overlay — richer than single overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              180deg,
              rgba(var(--theme-primary-rgb), 0.92) 0%,
              rgba(var(--theme-primary-rgb), 0.7) 40%,
              rgba(var(--theme-primary-rgb), 0.75) 60%,
              rgba(var(--theme-primary-rgb), 0.92) 100%
            )`,
          }}
        />
        <div className="absolute inset-0 bg-noise-texture opacity-[0.03]" />

        {/* Subtle radial glow at center */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(var(--theme-accent-rgb), 0.12) 0%, transparent 70%)",
          }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size,
                background: "rgb(var(--theme-accent-rgb))",
                opacity: 0.35,
              }}
              animate={{
                y: [0, -(18 + p.size * 4), 0],
                opacity: [0.2, 0.7, 0.2],
                scale: [1, 1.6, 1],
              }}
              transition={{
                duration: 3.5 + (i % 3) * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: p.delay,
              }}
            />
          ))}
        </div>

        {/* Top ornament */}
        <motion.div
          className="absolute top-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="h-px w-14 bg-gradient-to-r from-transparent to-rgb-accent opacity-60" />
              <Sparkles
                className="h-4 w-4 animate-float"
                style={{ color: "rgb(var(--theme-accent-rgb))" }}
              />
              <div className="h-px w-14 bg-gradient-to-l from-transparent to-rgb-accent opacity-60" />
            </div>
          </div>
        </motion.div>

        {/* Main content card — elegant centered layout */}
        <div className="relative z-10 flex flex-col items-center gap-7 p-8 text-center max-w-md mx-auto">
          {/* Ornamental top divider */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="h-px flex-1"
              style={{
                background: "linear-gradient(to right, transparent, rgb(var(--theme-accent-rgb)))",
              }}
            />
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "rgb(var(--theme-accent-rgb))" }}
            />
            <div
              className="h-px flex-1"
              style={{
                background: "linear-gradient(to left, transparent, rgb(var(--theme-accent-rgb)))",
              }}
            />
          </motion.div>

          {/* Category label */}
          <motion.p
            className="text-[11px] uppercase tracking-[0.45em]"
            style={{
              color: "rgb(var(--theme-accent-rgb))",
              opacity: 0.85,
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Undangan Pernikahan
          </motion.p>

          {/* Couple names — shimmer gold */}
          <motion.h1
            className="font-display text-4xl md:text-5xl font-bold leading-tight"
            style={{ color: "rgb(var(--theme-accent-rgb))" }}
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {couple}
          </motion.h1>

          {/* Date */}
          {eventDate && (
            <motion.p
              className="text-sm tracking-[0.2em]"
              style={{ color: "rgb(var(--theme-bg-rgb))", opacity: 0.75 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ delay: 1.15 }}
            >
              {format(eventDate, "dd MMMM yyyy", { locale: localeId })}
            </motion.p>
          )}

          {/* Guest envelope card */}
          <motion.div
            className="mt-2 rounded-2xl px-8 py-5 backdrop-blur-md border"
            style={{
              background: "rgba(var(--theme-bg-rgb), 0.08)",
              borderColor: "rgba(var(--theme-accent-rgb), 0.25)",
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="text-[10px] uppercase tracking-[0.3em]"
              style={{ color: "rgb(var(--theme-bg-rgb))", opacity: 0.5 }}
            >
              Kepada Yth.
            </p>
            <p
              className="mt-1.5 text-lg font-display font-semibold"
              style={{ color: "rgb(var(--theme-bg-rgb))" }}
            >
              {displayGuest}
            </p>
          </motion.div>

          {/* Open button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.65, duration: 0.7 }}
          >
            <Button
              onClick={onOpen}
              className="relative overflow-hidden group mt-1"
              style={{
                background: "rgb(var(--theme-accent-rgb))",
                color: "rgb(var(--theme-primary-rgb))",
              }}
              aria-label="Buka undangan"
            >
              {/* Shine sweep on hover */}
              <motion.span
                className="absolute inset-0 bg-white/20 translate-x-[-100%] skew-x-[-20deg]"
                animate={undefined}
                whileHover={{ x: ["-[100%]"], transition: { duration: 0.5 } }}
              />
              <span className="relative flex items-center gap-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
                Buka Undangan
              </span>
            </Button>
          </motion.div>

          {/* Bottom ornament */}
          <motion.div
            className="flex items-center gap-2 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1.8 }}
          >
            <Star
              className="h-3 w-3"
              style={{ color: "rgb(var(--theme-accent-rgb))" }}
            />
            <div
              className="h-px w-20"
              style={{
                background: "linear-gradient(to right, rgb(var(--theme-accent-rgb)), transparent)",
              }}
            />
          </motion.div>

          {/* Powered by */}
          <motion.p
            className="text-[10px]"
            style={{ color: "rgb(var(--theme-bg-rgb))", opacity: 0.25 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            transition={{ delay: 2 }}
          >
            Powered by AdaUndangan
          </motion.p>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
