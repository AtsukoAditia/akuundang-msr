"use client";

import { Person } from "@/types/invitation";
import { Heart } from "lucide-react";
import Image from "next/image";
import { motion } from "motion/react";
import ScrollReveal from "@/components/animation/ScrollReveal";

interface Props {
  groom: Person;
  bride: Person;
}

function PersonCard({ person, direction }: { person: Person; direction: "left" | "right" }) {
  const displayName = person.nickname ? `${person.name} (${person.nickname})` : person.name;

  return (
    <ScrollReveal direction={direction} className="flex-1 max-w-sm w-full">
      <div className="flex flex-col items-center gap-6">
        {/* Photo with rotating gold ring — improved */}
        <div className="relative">
          {/* Rotating dashed ring */}
          <motion.div
            className="absolute rounded-full"
            style={{
              inset: "-10px",
              border: "1.5px dashed rgba(var(--theme-accent-rgb), 0.35)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          {/* Outer subtle glow ring */}
          <motion.div
            className="absolute rounded-full"
            style={{
              inset: "-4px",
              border: "1px solid rgba(var(--theme-accent-rgb), 0.25)",
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          {/* Photo */}
          <div
            className="relative h-52 w-52 md:h-60 md:w-60 overflow-hidden rounded-full border-4 shadow-md"
            style={{
              borderColor: "rgba(var(--theme-accent-rgb), 0.5)",
              boxShadow: "0 12px 40px rgba(var(--theme-primary-rgb), 0.15), 0 0 0 6px rgba(var(--theme-accent-rgb), 0.08)",
            }}
          >
            {person.photoUrl ? (
              <Image
                src={person.photoUrl}
                alt={person.name}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 208px, 240px"
              />
            ) : (
              <div
                className="h-full w-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, rgba(var(--theme-primary-rgb), 0.08), rgba(var(--theme-accent-rgb), 0.12))" }}
              >
                <Heart className="h-12 w-12 opacity-30" style={{ color: "rgb(var(--theme-accent-rgb))" }} />
              </div>
            )}
          </div>
          {/* Corner accents */}
          <div
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
            style={{ background: "rgba(var(--theme-accent-rgb), 0.5)" }}
          />
          <div
            className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full"
            style={{ background: "rgba(var(--theme-accent-rgb), 0.3)" }}
          />
        </div>

        {/* Name + info */}
        <div className="text-center space-y-2.5">
          <h3
            className="font-display text-2xl md:text-3xl font-bold"
            style={{ color: "rgb(var(--theme-primary-rgb))" }}
          >
            {displayName}
          </h3>
          {person.childOrder && (
            <p
              className="text-sm font-medium capitalize tracking-wide"
              style={{ color: "rgb(var(--theme-accent-rgb))" }}
            >
              {person.childOrder}
            </p>
          )}
          <div className="ornament-line">
            <div className="deco-dot" />
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "rgba(var(--theme-primary-rgb), 0.6)" }}
          >
            Putra/i dari Bpk. {person.fatherName} & Ibu {person.motherName}
          </p>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function CoupleSection({ groom, bride }: Props) {
  return (
    <section id="couple" className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />

      {/* Subtle ambient glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(var(--theme-accent-rgb), 0.05)" }}
      />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(var(--theme-primary-rgb), 0.04)" }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="section-title">Mempelai</h2>
            <div className="ornament-line mt-4">
              <div className="deco-dot" />
            </div>
            <p className="section-subtitle mt-4">
              Dengan penuh rasa syukur, kami memperkenalkan kedua mempelai
            </p>
          </div>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-12 md:gap-16">
          <PersonCard person={groom} direction="left" />

          {/* Center heart connector */}
          <div className="flex flex-col items-center gap-4 py-4 md:pt-28">
            <motion.div
              className="hidden md:block h-20 w-px"
              style={{
                background: "linear-gradient(to bottom, transparent, rgba(var(--theme-accent-rgb), 0.35), transparent)",
              }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center justify-center h-10 w-10 rounded-full"
              style={{ background: "rgba(var(--theme-accent-rgb), 0.10)", boxShadow: "0 0 0 8px rgba(var(--theme-accent-rgb), 0.06)" }}
            >
              <Heart
                className="h-5 w-5"
                style={{ color: "rgb(var(--theme-accent-rgb))", fill: "rgb(var(--theme-accent-rgb))" }}
              />
            </motion.div>
            <motion.div
              className="hidden md:block h-20 w-px"
              style={{
                background: "linear-gradient(to bottom, transparent, rgba(var(--theme-accent-rgb), 0.35), transparent)",
              }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
          </div>

          <PersonCard person={bride} direction="right" />
        </div>
      </div>
    </section>
  );
}
