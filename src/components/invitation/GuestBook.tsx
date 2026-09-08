"use client";

import { GuestBookEntry } from "@/types/invitation";
import { Heart, RefreshCw, MessageCircle } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ScrollReveal from "@/components/animation/ScrollReveal";

interface Props {
  slug: string;
  enabled: boolean;
}

function EntryBubble({ entry, index }: { entry: GuestBookEntry; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl p-4 border shadow-sm hover:shadow-md transition-shadow duration-300"
      style={{
        background: index % 2 === 0 ? "white" : "rgba(var(--theme-bg-rgb), 0.5)",
        borderColor: "rgba(var(--theme-accent-rgb), 0.12)",
      }}
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="h-7 w-7 rounded-full flex items-center justify-center"
            style={{ background: "rgba(var(--theme-accent-rgb), 0.15)" }}
          >
            <Heart
              className="h-3 w-3"
              style={{ fill: "rgb(var(--theme-accent-rgb))", color: "rgb(var(--theme-accent-rgb))" }}
            />
          </div>
          <p className="font-display font-bold text-sm" style={{ color: "rgb(var(--theme-primary-rgb))" }}>
            {entry.guestName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {entry.attendance === "HADIR" && (
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-medium text-green-700">
              Hadir
            </span>
          )}
          <span className="text-xs" style={{ color: "rgba(var(--theme-primary-rgb), 0.3)" }}>
            {new Date(entry.timestamp).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
            })}
          </span>
        </div>
      </div>
      {entry.message && (
        <p className="text-sm leading-relaxed" style={{ color: "rgba(var(--theme-primary-rgb), 0.65)" }}>
          {entry.message}
        </p>
      )}
      {entry.guestCount > 0 && (
        <p className="mt-1 text-xs" style={{ color: "rgba(var(--theme-primary-rgb), 0.35)" }}>
          +{entry.guestCount} tamu
        </p>
      )}
    </motion.div>
  );
}

export default function GuestBook({ slug, enabled }: Props) {
  const [entries, setEntries] = useState<GuestBookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ponytail: scroll to top only if user explicitly clicks a "view all" or navigates to this section
  const fetchEntries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/guestbook?slug=${encodeURIComponent(slug)}`);
      if (!res.ok) throw new Error("Gagal memuat buku tamu");
      const data = await res.json();
      setEntries(data.entries ?? []);
    } catch {
      setError("Gagal memuat buku tamu");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (enabled) fetchEntries();
  }, [enabled, fetchEntries]);

  if (!enabled) return null;

  return (
    <section id="guestbook" className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="section-title">Buku Tamu</h2>
            <div className="ornament-line mt-4"><div className="deco-dot" /></div>
            <p className="section-subtitle mt-4">
              Ucapan dan doa dari para tamu undangan
            </p>
          </div>
        </ScrollReveal>

        {loading && (
          <div className="flex flex-col items-center gap-3 py-12">
            <RefreshCw className="h-6 w-6 animate-spin" style={{ color: "rgb(var(--theme-accent-rgb))" }} />
            <p className="text-sm" style={{ color: "rgba(var(--theme-primary-rgb), 0.4)" }}>Memuat...</p>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
            <p className="mb-3 text-sm text-red-500">{error}</p>
            <button
              type="button"
              onClick={fetchEntries}
              className="text-sm underline"
              style={{ color: "rgb(var(--theme-accent-rgb))" }}
            >
              Coba lagi
            </button>
          </div>
        )}

        {!loading && !error && entries.length === 0 && (
          <motion.div
            className="flex flex-col items-center gap-4 py-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="relative">
              <MessageCircle className="h-12 w-12" style={{ color: "rgba(var(--theme-primary-rgb), 0.1)" }} />
              <Heart className="absolute -bottom-1 -right-1 h-4 w-4 animate-heartbeat"
                style={{ fill: "rgba(var(--theme-accent-rgb), 0.3)", color: "rgba(var(--theme-accent-rgb), 0.5)" }}
              />
            </div>
            <p className="text-sm" style={{ color: "rgba(var(--theme-primary-rgb), 0.4)" }}>
              Belum ada ucapan. Jadilah yang pertama!
            </p>
          </motion.div>
        )}

        {!loading && !error && entries.length > 0 && (
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {entries.map((entry, i) => (
                <EntryBubble key={entry.id} entry={entry} index={i} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
