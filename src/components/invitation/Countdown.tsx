"use client";

import { motion, AnimatePresence } from "motion/react";
import { Heart } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

interface Props {
  targetDate: string;
}

function calcDiff(target: Date) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

function FlipUnit({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0");
  const [prev, setPrev] = useState(display);
  const [topFlipping, setTopFlipping] = useState(false);
  const [bottomFlipping, setBottomFlipping] = useState(false);

  useEffect(() => {
    if (display !== prev) {
      setTopFlipping(true);
      const t1 = setTimeout(() => {
        setPrev(display);
      }, 300);
      const t2 = setTimeout(() => {
        setTopFlipping(false);
        setBottomFlipping(true);
      }, 300);
      const t3 = setTimeout(() => {
        setBottomFlipping(false);
      }, 600);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }
  }, [display, prev]);

  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Card with flip effect */}
      <div className="relative w-[72px] h-[88px] sm:w-[88px] sm:h-[104px] md:w-28 md:h-32 rounded-2xl overflow-hidden"
        style={{ background: "rgb(var(--theme-primary-rgb))", boxShadow: "0 8px 32px rgba(var(--theme-primary-rgb), 0.4), inset 0 1px 0 rgba(255,255,255,0.1)" }}
      >
        {/* Subtle top sheen */}
        <div className="absolute inset-0 pointer-events-none z-20"
          style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 40%)" }}
        />

        {/* Top half — shows prev, flips down to reveal new */}
        <div className="absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-t-2xl"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <div className="absolute inset-0 flex items-end justify-center">
            <span
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold"
              style={{ color: "rgb(var(--theme-accent-rgb))", transform: "translateY(50%)" }}
            >
              {display}
            </span>
          </div>
          {/* Top flip flap */}
          <AnimatePresence>
            {topFlipping && (
              <motion.div
                className="absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-t-2xl origin-bottom flex items-end justify-center"
                style={{ background: "rgba(255,255,255,0.06)" }}
                initial={{ rotateX: 0 }}
                animate={{ rotateX: -90 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.6, 1] }}
              >
                <span
                  className="font-display text-3xl sm:text-4xl md:text-5xl font-bold"
                  style={{ color: "rgb(var(--theme-accent-rgb))", transform: "translateY(50%)" }}
                >
                  {prev}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom half — shows new value, flips up */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden rounded-b-2xl"
          style={{ background: "rgba(0,0,0,0.15)" }}
        >
          <div className="absolute inset-0 flex items-start justify-center">
            <span
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold"
              style={{ color: "rgb(var(--theme-accent-rgb))", opacity: 0.85, transform: "translateY(-50%)" }}
            >
              {display}
            </span>
          </div>
          {/* Bottom flip flap */}
          <AnimatePresence>
            {bottomFlipping && (
              <motion.div
                className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden rounded-b-2xl origin-top flex items-start justify-center"
                style={{ background: "rgba(0,0,0,0.15)" }}
                initial={{ rotateX: 90 }}
                animate={{ rotateX: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.6, 1] }}
              >
                <span
                  className="font-display text-3xl sm:text-4xl md:text-5xl font-bold"
                  style={{ color: "rgb(var(--theme-accent-rgb))", opacity: 0.85, transform: "translateY(-50%)" }}
                >
                  {display}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center divider line — glossy */}
        <div className="absolute inset-x-0 top-1/2 z-10 h-px"
          style={{
            background: "linear-gradient(90deg, rgba(0,0,0,0.3), rgba(255,255,255,0.08), rgba(0,0,0,0.3))",
            transform: "translateY(-50%)",
          }}
        />

        {/* Left edge bevel */}
        <div className="absolute left-0 top-0 bottom-0 w-px"
          style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.1), transparent, rgba(255,255,255,0.1))" }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-px"
          style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.2), transparent, rgba(0,0,0,0.2))" }}
        />
      </div>

      {/* Label */}
      <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium"
        style={{ color: "rgba(var(--theme-primary-rgb), 0.5)" }}
      >
        {label}
      </span>
    </motion.div>
  );
}

export default function Countdown({ targetDate }: Props) {
  const target = useMemo(() => new Date(targetDate), [targetDate]);
  const [remaining, setRemaining] = useState(() => calcDiff(target));
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let last = 0;
    const tick = (time: number) => {
      if (time - last >= 1000) {
        setRemaining(calcDiff(target));
        last = time;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target]);

  if (!remaining) {
    return (
      <section className="relative overflow-hidden px-6 py-24 text-center"
        style={{ background: "rgb(var(--theme-primary-rgb))" }}
      >
        <div className="absolute inset-0 bg-noise-texture opacity-[0.03]" />
        {/* Radial glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(var(--theme-accent-rgb), 0.15), transparent)" }}
        />
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
            style={{ background: "rgba(var(--theme-accent-rgb), 0.15)" }}
          >
            <Heart
              className="h-8 w-8"
              style={{ color: "rgb(var(--theme-accent-rgb))", fill: "rgb(var(--theme-accent-rgb))" }}
            />
          </motion.div>
          <p
            className="font-display text-2xl md:text-3xl font-bold"
            style={{ color: "rgb(var(--theme-accent-rgb))" }}
          >
            Acara Telah Dimulai!
          </p>
          <p
            className="mt-3 text-sm"
            style={{ color: "rgb(var(--theme-bg-rgb))", opacity: 0.6 }}
          >
            Terima kasih atas kehadiran Anda
          </p>
        </motion.div>
      </section>
    );
  }

  const units = [
    { label: "Hari", value: remaining.days },
    { label: "Jam", value: remaining.hours },
    { label: "Menit", value: remaining.minutes },
    { label: "Detik", value: remaining.seconds },
  ];

  return (
    <section className="relative overflow-hidden px-6 py-20 sm:py-24"
      style={{ background: "rgb(var(--theme-primary-rgb))" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.03]" />
      {/* Ambient glows */}
      <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(var(--theme-accent-rgb), 0.08) 0%, transparent 70%)" }}
      />
      <div className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(var(--theme-accent-rgb), 0.06) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-lg">
        {/* Header */}
        <motion.h2
          className="mb-10 text-center text-[11px] uppercase tracking-[0.4em] font-medium"
          style={{ color: "rgb(var(--theme-accent-rgb))", opacity: 0.75 }}
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 0.75, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Menghitung Hari
        </motion.h2>

        {/* Flip units */}
        <div className="flex justify-center gap-3 sm:gap-4 md:gap-6">
          {units.map((u) => (
            <FlipUnit key={u.label} value={u.value} label={u.label} />
          ))}
        </div>

        {/* Timezone note */}
        <motion.p
          className="mt-8 text-center text-[11px]"
          style={{ color: "rgb(var(--theme-bg-rgb))", opacity: 0.35 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.35 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Waktu Indonesia Barat ( WIB )
        </motion.p>
      </div>
    </section>
  );
}
