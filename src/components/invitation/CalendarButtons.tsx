"use client";

import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { WeddingEvent } from "@/types/invitation";
import { CalendarPlus, Download } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  /** Render buttons for a single event (when used inside an event card) */
  event?: WeddingEvent;
  /** Render buttons for all events (when used as standalone section) */
  events?: WeddingEvent[];
  slug: string;
  coupleName: string;
}

export default function CalendarButtons({
  event,
  events,
  slug,
  coupleName,
}: Props) {
  const items = event ? [event] : (events ?? []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {items.map((ev) => (
        <div key={ev.id} className="flex gap-2">
          <motion.a
            href={buildGoogleCalendarUrl(ev, coupleName)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition"
            style={{
              background: "white",
              borderWidth: "1px",
              borderColor: "rgba(var(--theme-accent-rgb), 0.25)",
              color: "rgb(var(--theme-primary-rgb))",
            }}
            whileHover={{ y: -1, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <CalendarPlus className="h-4 w-4" />
            Google Calendar
          </motion.a>
          <motion.a
            href={`/api/calendar/${slug}?event=${ev.id}`}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition"
            style={{
              background: "white",
              borderWidth: "1px",
              borderColor: "rgba(var(--theme-accent-rgb), 0.25)",
              color: "rgb(var(--theme-primary-rgb))",
            }}
            whileHover={{ y: -1, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download className="h-4 w-4" />
            .ics
          </motion.a>
        </div>
      ))}
    </div>
  );
}
