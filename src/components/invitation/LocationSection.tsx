"use client";

import { WeddingEvent } from "@/types/invitation";
import { ExternalLink, MapPin } from "lucide-react";
import ScrollReveal from "@/components/animation/ScrollReveal";
import StaggerChildren, { StaggerItem } from "@/components/animation/StaggerChildren";
import { motion } from "motion/react";

interface Props {
  events: WeddingEvent[];
}

export default function LocationSection({ events }: Props) {
  const withMaps = events.filter((e) => e.mapsUrl);
  if (!withMaps.length) return null;

  return (
    <section id="location" className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgba(255, 255, 255, 0.6)" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <ScrollReveal>
          <div className="text-center mb-14">
            <motion.div
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full"
              style={{ background: "rgba(var(--theme-accent-rgb), 0.12)" }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <MapPin className="h-7 w-7" style={{ color: "rgb(var(--theme-accent-rgb))" }} />
            </motion.div>
            <h2 className="section-title">Lokasi</h2>
            <p className="section-subtitle mt-3">Temukan lokasi acara kami</p>
          </div>
        </ScrollReveal>

        <StaggerChildren className="space-y-12" stagger={0.2}>
          {withMaps.map((event) => (
            <StaggerItem key={event.id}>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <h3 className="text-center font-display text-xl font-bold mb-3"
                  style={{ color: "rgb(var(--theme-primary-rgb))" }}
                >
                  {event.title}
                </h3>

                <div className="flex items-start justify-center gap-2 text-sm mb-5"
                  style={{ color: "rgba(var(--theme-primary-rgb), 0.65)" }}
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "rgba(var(--theme-accent-rgb), 0.6)" }}
                  />
                  <span>{event.address}</span>
                </div>

                {event.mapsEmbedUrl && (
                  <div className="overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
                    style={{
                      border: "1px solid rgba(var(--theme-accent-rgb), 0.15)",
                    }}
                  >
                    <iframe
                      src={event.mapsEmbedUrl}
                      width="100%"
                      height="280"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Lokasi ${event.title}`}
                    />
                  </div>
                )}

                {event.mapsUrl && (
                  <div className="text-center mt-5">
                    <motion.a
                      href={event.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium shadow-sm transition-all duration-200"
                      style={{
                        background: "white",
                        borderWidth: "1px",
                        borderColor: "rgba(var(--theme-accent-rgb), 0.25)",
                        color: "rgb(var(--theme-primary-rgb))",
                      }}
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <MapPin className="h-4 w-4" />
                      Buka di Google Maps
                      <ExternalLink className="h-3 w-3" style={{ opacity: 0.5 }} />
                    </motion.a>
                  </div>
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
