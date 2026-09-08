"use client";

import { StoryItem } from "@/types/invitation";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { Heart } from "lucide-react";
import Image from "next/image";
import ScrollReveal from "@/components/animation/ScrollReveal";
import StaggerChildren, { StaggerItem } from "@/components/animation/StaggerChildren";
import { motion } from "motion/react";

interface Props {
  story: StoryItem[];
}

export default function StorySection({ story }: Props) {
  if (!story.length) return null;

  return (
    <section id="story" className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-0 w-72 h-72 rounded-full blur-[80px] pointer-events-none"
        style={{ background: "rgba(var(--theme-accent-rgb), 0.04)" }}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="section-title">Kisah Kami</h2>
            <div className="ornament-line mt-4">
              <div className="deco-dot" />
            </div>
            <p className="section-subtitle mt-4">
              Perjalanan cinta yang membawa kami ke hari bahagia ini
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren className="relative" stagger={0.15}>
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px pointer-events-none"
            style={{
              background: "linear-gradient(to bottom, transparent, rgba(var(--theme-accent-rgb), 0.3), transparent)",
            }}
          />

          {story.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <StaggerItem key={item.title}>
                <div
                  className={`relative mb-10 flex items-start gap-6 md:gap-10 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 top-1 z-10 -translate-x-1/2">
                    <div className="relative">
                      <motion.div
                        className="flex h-7 w-7 items-center justify-center rounded-full"
                        style={{
                          background: "rgba(var(--theme-accent-rgb), 0.12)",
                          boxShadow: "0 0 0 6px rgba(var(--theme-accent-rgb), 0.06)",
                        }}
                        whileInView={{ scale: [0, 1.2, 1] }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Heart
                          className="h-3.5 w-3.5"
                          style={{ fill: "rgb(var(--theme-accent-rgb))", color: "rgb(var(--theme-accent-rgb))" }}
                        />
                      </motion.div>
                    </div>
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-14 md:ml-0 md:w-1/2 ${
                      isLeft ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <motion.div
                      className="rounded-2xl p-5 border shadow-sm hover:shadow-md transition-shadow duration-300"
                      style={{
                        background: "rgba(255, 255, 255, 0.92)",
                        borderColor: "rgba(var(--theme-accent-rgb), 0.12)",
                      }}
                      whileHover={{ y: -2 }}
                    >
                      {/* Date badge */}
                      <div
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-3"
                        style={{
                          background: "rgba(var(--theme-accent-rgb), 0.10)",
                        }}
                      >
                        <Heart
                          className="h-3 w-3"
                          style={{ fill: "rgb(var(--theme-accent-rgb))", color: "rgb(var(--theme-accent-rgb))" }}
                        />
                        <span
                          className="text-xs font-medium"
                          style={{ color: "rgb(var(--theme-accent-rgb))" }}
                        >
                          {format(new Date(item.date), "dd MMMM yyyy", { locale: localeId })}
                        </span>
                      </div>

                      <h3
                        className="font-display text-lg font-bold mb-2"
                        style={{ color: "rgb(var(--theme-primary-rgb))" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "rgba(var(--theme-primary-rgb), 0.65)" }}
                      >
                        {item.description}
                      </p>

                      {item.imageUrl && (
                        <div className="mt-4 relative aspect-[4/3] overflow-hidden rounded-xl"
                          style={{ border: "1px solid rgba(var(--theme-accent-rgb), 0.15)" }}
                        >
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-700 hover:scale-105"
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      )}
                    </motion.div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
