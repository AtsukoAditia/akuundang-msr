import { WeddingEvent } from "@/types/invitation";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { Calendar as CalendarIcon, Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";
import ScrollReveal from "@/components/animation/ScrollReveal";
import StaggerChildren, { StaggerItem } from "@/components/animation/StaggerChildren";

interface Props {
  events: WeddingEvent[];
  slug: string;
  coupleName: string;
}

function EventCard({ event }: { event: WeddingEvent }) {
  const startDate = new Date(event.startAt);
  const endDate = event.endAt ? new Date(event.endAt) : null;

  return (
    <StaggerItem>
      <motion.div
        className="rounded-2xl p-6 border shadow-sm hover:shadow-md transition-all duration-300"
        style={{
          background: event.isPrimary ? "rgba(var(--theme-accent-rgb), 0.04)" : "white",
          borderColor: event.isPrimary ? "rgba(var(--theme-accent-rgb), 0.25)" : "rgba(var(--theme-primary-rgb), 0.12)",
        }}
        whileHover={{ y: -3 }}
      >
        {event.isPrimary && (
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-4"
            style={{ background: "rgba(var(--theme-accent-rgb), 0.15)" }}
          >
            <span className="text-xs font-bold uppercase tracking-wide"
              style={{ color: "rgb(var(--theme-accent-rgb))" }}
            >
              Acara Utama
            </span>
          </div>
        )}

        <h3 className="font-display text-2xl font-bold mb-4"
          style={{ color: "rgb(var(--theme-primary-rgb))" }}
        >
          {event.title}
        </h3>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CalendarIcon className="h-5 w-5 mt-0.5 shrink-0"
              style={{ color: "rgba(var(--theme-accent-rgb), 0.6)" }}
            />
            <div>
              <p className="font-medium" style={{ color: "rgb(var(--theme-primary-rgb))" }}>
                {format(startDate, "EEEE, dd MMMM yyyy", { locale: localeId })}
              </p>
              {event.endAt && event.endAt !== event.startAt && (
                <p className="text-sm mt-0.5" style={{ color: "rgba(var(--theme-primary-rgb), 0.5)" }}>
                  s.d. {format(endDate!, "dd MMMM yyyy", { locale: localeId })}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 mt-0.5 shrink-0"
              style={{ color: "rgba(var(--theme-accent-rgb), 0.6)" }}
            />
            <div>
              <p className="font-medium" style={{ color: "rgb(var(--theme-primary-rgb))" }}>
                {format(startDate, "HH:mm", { locale: localeId })}
                {endDate && ` - ${format(endDate, "HH:mm", { locale: localeId })}`} WIB
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 mt-0.5 shrink-0"
              style={{ color: "rgba(var(--theme-accent-rgb), 0.6)" }}
            />
            <div>
              <p className="font-medium" style={{ color: "rgb(var(--theme-primary-rgb))" }}>
                {event.venue}
              </p>
              {event.address && (
                <p className="text-sm mt-1 leading-relaxed"
                  style={{ color: "rgba(var(--theme-primary-rgb), 0.6)" }}
                >
                  {event.address}
                </p>
              )}
            </div>
          </div>

          {event.dressCode && (
            <div className="pt-2">
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs"
                style={{
                  background: "rgba(var(--theme-accent-rgb), 0.08)",
                  color: "rgba(var(--theme-primary-rgb), 0.6)",
                }}
              >
                Dress Code: {event.dressCode}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </StaggerItem>
  );
}

export default function EventSection({ events, slug: _slug, coupleName: _coupleName }: Props) {
  // Use prefixed names to avoid unused-warning, keep full API compat.
  void _slug; void _coupleName;
  if (!events.length) return null;

  return (
    <section id="event" className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />

      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(var(--theme-accent-rgb), 0.05)" }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 className="section-title">Acara</h2>
            <div className="ornament-line mt-4">
              <div className="deco-dot" />
            </div>
            <p className="section-subtitle mt-4">
              Waktu dan tempat pelaksanaan acara
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren className="space-y-6" stagger={0.12}>
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
