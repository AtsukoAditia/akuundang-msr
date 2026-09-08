"use client";

import { GalleryImage } from "@/types/invitation";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { useCallback, useEffect, useState, useRef } from "react";
import ScrollReveal from "@/components/animation/ScrollReveal";
import StaggerChildren, { StaggerItem } from "@/components/animation/StaggerChildren";

interface Props {
  images: GalleryImage[];
}

export default function GallerySection({ images }: Props) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const close = useCallback(() => setOpen(false), []);
  const prev = useCallback(
    () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1)),
    [images.length],
  );
  const next = useCallback(
    () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1)),
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", handler);
    // Lock body scroll
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, prev, next]);

  // Touch swipe for lightbox
  const startX = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(diff) > 60) {
      if (diff > 0) prev(); else next();
    }
  };

  if (!images.length) {
    return (
      <section id="gallery" className="relative px-6 py-24 overflow-hidden" style={{ background: "rgb(var(--theme-bg-rgb))" }}>
        <div className="absolute inset-0 bg-noise-texture opacity-[0.02]" />
        <div className="relative z-10 mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="section-title">Galeri</h2>
              <div className="ornament-line mt-4"><div className="deco-dot" /></div>
              <p className="section-subtitle mt-4">Momen-momen indah kami</p>
            </div>
          </ScrollReveal>
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-gradient-to-br from-burgundy/10 via-gold/10 to-burgundy/5 border border-gold/10 px-8 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-burgundy to-gold shadow-sm">
              <ZoomIn className="h-7 w-7 text-white/80" />
            </div>
            <p className="text-sm tracking-wide opacity-60">Galeri akan segera hadir</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.02]" />

      {/* Ambient glow */}
      <div className="absolute top-1/3 right-0 w-64 h-64 rounded-full blur-[80px] pointer-events-none"
        style={{ background: "rgba(var(--theme-accent-rgb), 0.06)" }}
      />
      <div className="absolute bottom-1/3 left-0 w-64 h-64 rounded-full blur-[80px] pointer-events-none"
        style={{ background: "rgba(var(--theme-primary-rgb), 0.04)" }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 className="section-title">Galeri</h2>
            <div className="ornament-line mt-4">
              <div className="deco-dot" />
            </div>
            <p className="section-subtitle mt-4">Momen-momen indah kami</p>
          </div>
        </ScrollReveal>

        <StaggerChildren
          className="columns-2 md:columns-3 gap-4 space-y-4"
          stagger={0.06}
        >
          {images.map((img, i) => (
            <StaggerItem key={img.src}>
              <motion.button
                type="button"
                onClick={() => { setIndex(i); setOpen(true); }}
                className="group relative block w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold/40 focus:ring-offset-2 break-inside-avoid"
                style={{ boxShadow: "0 2px 16px rgba(var(--theme-primary-rgb), 0.08)" }}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  sizes="(max-width:768px) 50vw, 33vw"
                />
                {/* Gradient hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-400 scale-75 group-hover:scale-100"
                    style={{ background: "rgba(var(--theme-accent-rgb), 0.85)" }}
                  >
                    <ZoomIn className="h-5 w-5 text-white" />
                  </div>
                </div>
              </motion.button>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(12px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* Flat dark backdrop clickable to close */}
            <div className="absolute inset-0" onClick={close} />

            {/* Backdrop — close on tap */}
            {/* Close */}
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 md:right-6 md:top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition backdrop-blur-sm border border-white/10"
              aria-label="Tutup"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev */}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-3 md:left-6 z-20 flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition backdrop-blur-sm border border-white/10 hover:scale-105"
              aria-label="Sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Image — with swipe */}
            <AnimatePresence mode="wait" custom={index}>
              <motion.div
                key={index}
                className="relative mx-auto h-[75vh] md:h-[82vh] w-[88vw] max-w-4xl z-10"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 80) prev();
                  else if (info.offset.x < -80) next();
                }}
              >
                <Image
                  src={images[index].src}
                  alt={images[index].alt}
                  fill
                  sizes="90vw"
                  className="object-contain rounded-xl"
                />
              </motion.div>
            </AnimatePresence>

            {/* Next */}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-3 md:right-6 z-20 flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition backdrop-blur-sm border border-white/10 hover:scale-105"
              aria-label="Berikutnya"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Counter + progress dots */}
            <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
              <div className="flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: i === index ? "20px" : "6px",
                      background: i === index ? "rgb(var(--theme-accent-rgb))" : "rgba(255,255,255,0.3)",
                    }}
                    aria-label={`Foto ${i + 1}`}
                  />
                ))}
              </div>
              <div className="rounded-full bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-1 text-[11px] text-white/70">
                {index + 1} / {images.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
