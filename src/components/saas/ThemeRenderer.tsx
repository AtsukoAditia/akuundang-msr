"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  Check,
  Copy,
  Gift,
  HeartHandshake,
  MapPin,
  Music,
  Pause,
  Play,
  Send,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import type {
  GuestRecord,
  RsvpStatus,
  SaasInvitation,
  ThemeId,
} from "@/types/saas";
import { formatRupiah, getTierCapabilities } from "@/lib/saas/pricing";
import { BacksoundPlayer } from "@/lib/saas/backsound";

interface ThemeStyleTokens {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  accentInk: string;
  isDark: boolean;
  centered: boolean;
  archFrame: boolean;
}

const THEME_TOKENS: Record<ThemeId, ThemeStyleTokens> = {
  "swiss-editorial": {
    bg: "#FDF6F3",
    surface: "#FFFFFF",
    ink: "#2D161E",
    muted: "#6B5058",
    border: "#EEDFD9",
    accent: "#9D174D",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: false,
    archFrame: false,
  },
  "kampung-senja": {
    bg: "#F6EDE2",
    surface: "#FFFBF5",
    ink: "#2A1E17",
    muted: "#6B574B",
    border: "#E2D0BC",
    accent: "#B54E2F",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: false,
  },
  sakinah: {
    bg: "#F3F6F1",
    surface: "#FFFFFF",
    ink: "#18241E",
    muted: "#52665B",
    border: "#D4DFD3",
    accent: "#2D6A4F",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: true,
  },
  "istana-putri": {
    bg: "#FDF5F8",
    surface: "#FFFFFF",
    ink: "#2B1922",
    muted: "#705361",
    border: "#EED5DF",
    accent: "#A83B68",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: true,
  },
  "noir-celebration": {
    bg: "#131416",
    surface: "#1B1D20",
    ink: "#F4F1EA",
    muted: "#A39F96",
    border: "#2E3036",
    accent: "#C8A464",
    accentInk: "#131416",
    isDark: true,
    centered: false,
    archFrame: false,
  },
  "warm-ivory": {
    bg: "#F6EDE2",
    surface: "#FFFBF5",
    ink: "#2A1E17",
    muted: "#6B574B",
    border: "#E2D0BC",
    accent: "#B54E2F",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: false,
  },
  "obsidian-modern": {
    bg: "#131416",
    surface: "#1B1D20",
    ink: "#F4F1EA",
    muted: "#A39F96",
    border: "#2E3036",
    accent: "#C8A464",
    accentInk: "#131416",
    isDark: true,
    centered: false,
    archFrame: false,
  },
  "embun-botani": {
    bg: "#F4F7F2",
    surface: "#FFFFFF",
    ink: "#1D2B22",
    muted: "#53685A",
    border: "#D4DFD1",
    accent: "#3F6B4E",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: true,
  },
  "mawar-klasik": {
    bg: "#FAF2F0",
    surface: "#FFFFFF",
    ink: "#2D1B1E",
    muted: "#6F5055",
    border: "#E6D0CC",
    accent: "#8C3B4A",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: false,
  },
  "zamrud-anggun": {
    bg: "#EEF3F0",
    surface: "#FFFFFF",
    ink: "#12231B",
    muted: "#4E6359",
    border: "#CCD9D1",
    accent: "#1B5E42",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: false,
    archFrame: false,
  },
  "gading-ningrat": {
    bg: "#F9F5EC",
    surface: "#FFFDF8",
    ink: "#241E16",
    muted: "#685E4F",
    border: "#E2D7C1",
    accent: "#8B6B2E",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: false,
  },
  "terakota-lengka": {
    bg: "#F7F1EB",
    surface: "#FFFFFF",
    ink: "#261C16",
    muted: "#6B584E",
    border: "#E2D3C8",
    accent: "#A8543A",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: true,
  },
  "pelangi-kecil": {
    bg: "#FFF9EE",
    surface: "#FFFFFF",
    ink: "#1E2430",
    muted: "#5E6472",
    border: "#EDE0C8",
    accent: "#D96B27",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: false,
  },
  "nur-hikmah": {
    bg: "#F5F3EC",
    surface: "#FFFFFF",
    ink: "#1A2228",
    muted: "#56636C",
    border: "#D8D6CC",
    accent: "#2B5B6C",
    accentInk: "#FFFFFF",
    isDark: false,
    centered: true,
    archFrame: true,
  },
};

function formatIndonesianDate(dateStr: string): string {
  try {
    const dt = new Date(`${dateStr}T00:00:00`);
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(dt);
  } catch {
    return dateStr;
  }
}

function getCountdownParts(dateStr: string) {
  const target = new Date(`${dateStr}T09:00:00`).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, passed: diff === 0 };
}

export interface ThemeRendererProps {
  invitation: SaasInvitation;
  guestName?: string;
  guestToken?: string;
  previewMode?: boolean;
  compact?: boolean;
  requireCover?: boolean;
  onRsvpSuccess?: (updated: SaasInvitation) => void;
}

export default function ThemeRenderer({
  invitation,
  guestName = "Tamu Undangan",
  guestToken,
  previewMode = false,
  compact = false,
  requireCover = true,
  onRsvpSuccess,
}: ThemeRendererProps) {
  const tokens =
    THEME_TOKENS[invitation.themeId] ?? THEME_TOKENS["swiss-editorial"];
  const { payload, tier, guests } = invitation;
  const caps = getTierCapabilities(tier);

  const [isOpened, setIsOpened] = useState(!requireCover);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(() =>
    getCountdownParts(payload.eventDate)
  );

  const playerRef = useRef<BacksoundPlayer | null>(null);

  // RSVP form state
  const [rsvpName, setRsvpName] = useState(
    guestName && guestName !== "Tamu Undangan" ? guestName : ""
  );
  const [rsvpStatus, setRsvpStatus] =
    useState<Exclude<RsvpStatus, "pending">>("hadir");
  const [pax, setPax] = useState(1);
  const [wishMessage, setWishMessage] = useState("");
  const [envelopeConfirmed, setEnvelopeConfirmed] = useState(false);
  const [envelopeAmount, setEnvelopeAmount] = useState("200000");
  const [envelopeAccount, setEnvelopeAccount] = useState(
    payload.bankAccounts[0]?.bankName ?? ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [localWishes, setLocalWishes] = useState<GuestRecord[]>(
    guests.filter((g) => g.wishMessage.trim().length > 0)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdownParts(payload.eventDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [payload.eventDate]);

  useEffect(() => {
    return () => {
      playerRef.current?.stop();
    };
  }, []);

  const toggleMusic = () => {
    if (!playerRef.current) {
      playerRef.current = new BacksoundPlayer();
    }
    if (musicPlaying) {
      playerRef.current.stop();
      setMusicPlaying(false);
    } else {
      const ok = playerRef.current.start(invitation.themeId, payload.musicUrl);
      setMusicPlaying(ok);
    }
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    if (!playerRef.current) {
      playerRef.current = new BacksoundPlayer();
    }
    if (!musicPlaying) {
      const ok = playerRef.current.start(invitation.themeId, payload.musicUrl);
      setMusicPlaying(ok);
    }
  };

  const wishes = useMemo(() => {
    if (previewMode) return localWishes;
    return guests.filter((g) => g.wishMessage.trim().length > 0);
  }, [guests, localWishes, previewMode]);

  const handleCopy = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;

    if (previewMode) {
      const simGuest: GuestRecord = {
        id: `sim-${Date.now()}`,
        name: rsvpName.trim(),
        phone: "",
        normalizedPhone: "",
        group: "Pratinjau",
        token: "preview",
        waSentAt: null,
        firstOpenedAt: new Date().toISOString(),
        rsvpStatus,
        pax: rsvpStatus === "tidak-hadir" ? 0 : pax,
        wishMessage: wishMessage.trim(),
        rsvpAt: new Date().toISOString(),
        envelopeConfirmed,
        envelopeAmount: envelopeConfirmed ? Number(envelopeAmount) || 0 : 0,
        envelopeAccount,
        checkedInAt: null,
      };
      if (simGuest.wishMessage) {
        setLocalWishes((prev) => [simGuest, ...prev]);
      }
      setSubmitNotice(
        "Simulasi RSVP & ucapan berhasil ditambahkan di pratinjau."
      );
      setWishMessage("");
      return;
    }

    setSubmitting(true);
    setSubmitNotice(null);
    try {
      const res = await fetch(`/api/saas/invitations/${invitation.id}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: guestToken,
          guestName: rsvpName.trim(),
          rsvpStatus,
          pax,
          wishMessage: wishMessage.trim(),
          envelopeConfirmed: caps.canUseEnvelope ? envelopeConfirmed : false,
          envelopeAmount: caps.canUseEnvelope ? Number(envelopeAmount) || 0 : 0,
          envelopeAccount: caps.canUseEnvelope ? envelopeAccount : "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitNotice(data.error || "Gagal mengirim konfirmasi.");
      } else {
        setSubmitNotice(
          "Terima kasih, konfirmasi kehadiran & ucapan Anda telah tersimpan."
        );
        setWishMessage("");
        if (onRsvpSuccess && data.invitation) {
          onRsvpSuccess(data.invitation);
        }
      }
    } catch {
      setSubmitNotice("Terjadi gangguan jaringan. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  const showWatermark = !caps.canRemoveWatermark;
  const coverPhoto =
    payload.coverImage ||
    "https://placehold.co/1200x800/EFECE4/1F4E3D.svg?text=Foto+Sampul+(1200x800)";

  return (
    <div
      style={{ backgroundColor: tokens.bg, color: tokens.ink }}
      className={`relative min-h-full w-full overflow-x-hidden font-sans antialiased transition-colors duration-300 ${
        compact ? "text-sm" : ""
      }`}
    >
      {/* COVER GATE: Tombol "Buka Undangan" */}
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="cover-gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[540px] sm:min-h-[680px] flex flex-col justify-between p-5 sm:p-10"
          >
            <div
              style={{ borderColor: tokens.border }}
              className="border-b pb-3 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em]"
            >
              <span style={{ color: tokens.accent }}>{payload.eventLabel}</span>
              <span style={{ color: tokens.muted }}>{payload.city}</span>
            </div>

            <div className="max-w-3xl mx-auto w-full py-6 sm:py-10 grid md:grid-cols-12 gap-6 sm:gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="md:col-span-6"
              >
                <div
                  style={{
                    borderColor: tokens.border,
                    backgroundColor: tokens.surface,
                  }}
                  className={`border p-2.5 ${
                    tokens.archFrame ? "rounded-t-full overflow-hidden" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverPhoto}
                    alt={payload.headline}
                    className={`w-full aspect-[4/3] object-cover ${
                      tokens.archFrame ? "rounded-t-full" : ""
                    }`}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="md:col-span-6 space-y-5 text-center md:text-left"
              >
                <div
                  style={{ color: tokens.muted }}
                  className="font-mono text-xs uppercase tracking-[0.16em]"
                >
                  {formatIndonesianDate(payload.eventDate)}
                </div>
                <h1 className="font-serif text-3xl sm:text-5xl leading-[1.08] tracking-tight">
                  {payload.headline}
                </h1>

                <div
                  style={{
                    borderColor: tokens.border,
                    backgroundColor: tokens.surface,
                  }}
                  className="border p-4 space-y-1"
                >
                  <div
                    style={{ color: tokens.muted }}
                    className="font-mono text-[10px] uppercase tracking-widest"
                  >
                    Kepada Yth. Bapak/Ibu/Saudara/i
                  </div>
                  <div
                    style={{ color: tokens.accent }}
                    className="font-serif text-xl sm:text-2xl font-medium"
                  >
                    {guestName}
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleOpenInvitation}
                  style={{
                    backgroundColor: tokens.accent,
                    color: tokens.accentInk,
                  }}
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2.5 shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  Buka Undangan
                </motion.button>

                <div
                  style={{ color: tokens.muted }}
                  className="font-mono text-[10px] flex items-center justify-center md:justify-start gap-1.5"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>
                    Musik latar ({payload.musicTitle || "Instrumen"}) akan
                    diputar otomatis
                  </span>
                </div>
              </motion.div>
            </div>

            <div
              style={{ borderColor: tokens.border, color: tokens.muted }}
              className="border-t pt-3 text-center font-mono text-[10px] uppercase tracking-widest"
            >
              Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="invitation-content"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top Editorial Bar */}
            <div
              style={{
                borderColor: tokens.border,
                backgroundColor: tokens.bg,
              }}
              className="sticky top-0 z-30 border-b px-4 sm:px-6 py-3 flex items-center justify-between gap-3"
            >
              <span
                style={{ color: tokens.muted }}
                className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] truncate"
              >
                {payload.eventLabel}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                {requireCover && (
                  <button
                    type="button"
                    onClick={() => setIsOpened(false)}
                    style={{ borderColor: tokens.border, color: tokens.muted }}
                    className="border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider hover:opacity-80"
                  >
                    Tutup Sampul
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleMusic}
                  style={{
                    borderColor: tokens.accent,
                    backgroundColor: musicPlaying
                      ? tokens.accent
                      : tokens.surface,
                    color: musicPlaying ? tokens.accentInk : tokens.ink,
                  }}
                  className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider"
                  title={payload.musicTitle || "Musik Latar"}
                >
                  {musicPlaying ? (
                    <Pause className="w-3 h-3" />
                  ) : (
                    <Play className="w-3 h-3" />
                  )}
                  <Music
                    className={`w-3 h-3 ${musicPlaying ? "animate-pulse" : ""}`}
                  />
                  <span>{musicPlaying ? "Musik Aktif" : "Putar Musik"}</span>
                </button>
              </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
              {/* Hero Header + Cover Photo */}
              <motion.header
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                style={{ borderColor: tokens.border }}
                className="border-b pb-10 space-y-8"
              >
                <div
                  className={
                    tokens.centered
                      ? "text-center max-w-2xl mx-auto space-y-4"
                      : "grid md:grid-cols-12 gap-6 items-end"
                  }
                >
                  <div
                    className={
                      tokens.centered ? "space-y-4" : "md:col-span-8 space-y-4"
                    }
                  >
                    <div
                      style={{
                        borderColor: tokens.border,
                        backgroundColor: tokens.surface,
                      }}
                      className="inline-block border px-3 py-1.5 font-mono text-xs"
                    >
                      Kepada Yth.{" "}
                      <strong style={{ color: tokens.accent }}>
                        {guestName}
                      </strong>
                    </div>
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.08]">
                      {payload.headline}
                    </h1>
                    <p
                      style={{ color: tokens.muted }}
                      className="text-sm sm:text-base leading-relaxed"
                    >
                      {payload.openingGreeting}
                    </p>
                  </div>

                  <div
                    className={
                      tokens.centered
                        ? "pt-4 flex flex-wrap justify-center gap-4 font-mono text-xs"
                        : "md:col-span-4 md:text-right space-y-1 font-mono text-xs"
                    }
                    style={{ color: tokens.muted }}
                  >
                    <div className="uppercase tracking-widest">
                      {formatIndonesianDate(payload.eventDate)}
                    </div>
                    <div style={{ color: tokens.ink }} className="font-medium">
                      {payload.city}
                    </div>
                  </div>
                </div>

                {/* Cover Asset Placeholder */}
                <div
                  style={{
                    borderColor: tokens.border,
                    backgroundColor: tokens.surface,
                  }}
                  className="border p-2 sm:p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverPhoto}
                    alt={`Sampul ${payload.headline}`}
                    className="w-full max-h-[420px] object-cover"
                  />
                </div>

                {/* Live Countdown */}
                <div className="grid grid-cols-4 gap-2 sm:gap-4">
                  {[
                    { label: "Hari", val: countdown.days },
                    { label: "Jam", val: countdown.hours },
                    { label: "Menit", val: countdown.minutes },
                    { label: "Detik", val: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      style={{
                        borderColor: tokens.border,
                        backgroundColor: tokens.surface,
                      }}
                      className="border py-3 sm:py-4 text-center"
                    >
                      <div
                        style={{ color: tokens.accent }}
                        className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums"
                      >
                        {String(unit.val).padStart(2, "0")}
                      </div>
                      <div
                        style={{ color: tokens.muted }}
                        className="font-mono text-[10px] uppercase tracking-widest mt-1"
                      >
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.header>

              {/* Quote Block */}
              {payload.quote.text && (
                <motion.section
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    borderColor: tokens.border,
                    backgroundColor: tokens.surface,
                  }}
                  className="border p-6 sm:p-8"
                >
                  <blockquote className="font-serif text-lg sm:text-2xl leading-relaxed italic">
                    &ldquo;{payload.quote.text}&rdquo;
                  </blockquote>
                  {payload.quote.source && (
                    <p
                      style={{ color: tokens.accent }}
                      className="mt-3 font-mono text-xs uppercase tracking-widest"
                    >
                      — {payload.quote.source}
                    </p>
                  )}
                </motion.section>
              )}

              {/* Profil Acara + Portrait Photo */}
              <motion.section
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2
                    className="font-mono text-xs uppercase tracking-[0.2em]"
                    style={{ color: tokens.muted }}
                  >
                    01 / Profil Acara
                  </h2>
                  {payload.dressCode && (
                    <span
                      style={{
                        borderColor: tokens.border,
                        color: tokens.muted,
                      }}
                      className="border px-2.5 py-1 font-mono text-[10px]"
                    >
                      Busana: {payload.dressCode}
                    </span>
                  )}
                </div>

                <div
                  className={`grid gap-6 ${
                    payload.secondaryPerson ? "md:grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {[payload.primaryPerson, payload.secondaryPerson]
                    .filter((p): p is NonNullable<typeof p> => Boolean(p))
                    .map((person, idx) => (
                      <div
                        key={person.fullName + idx}
                        style={{
                          borderColor: tokens.border,
                          backgroundColor: tokens.surface,
                        }}
                        className="border p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center sm:items-start"
                      >
                        <div
                          style={{ borderColor: tokens.border }}
                          className={`w-28 sm:w-32 shrink-0 border p-1 ${
                            tokens.archFrame
                              ? "rounded-t-full overflow-hidden"
                              : ""
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={
                              person.photoUrl ||
                              "https://placehold.co/600x800/EFECE4/141413.svg?text=Foto+Profil+(600x800)"
                            }
                            alt={person.fullName}
                            className={`w-full aspect-[3/4] object-cover ${
                              tokens.archFrame ? "rounded-t-full" : ""
                            }`}
                          />
                        </div>
                        <div className="space-y-2 text-center sm:text-left">
                          {person.childOrder && (
                            <p
                              style={{ color: tokens.accent }}
                              className="font-mono text-[11px] uppercase tracking-widest"
                            >
                              {person.childOrder}
                            </p>
                          )}
                          <h3 className="font-serif text-2xl sm:text-3xl">
                            {person.fullName}
                          </h3>
                          {person.parentLine && (
                            <p
                              style={{ color: tokens.muted }}
                              className="text-sm leading-relaxed"
                            >
                              {person.parentLine}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </motion.section>

              {/* Rangkaian Sesi Acara */}
              <motion.section
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <h2
                  className="font-mono text-xs uppercase tracking-[0.2em]"
                  style={{ color: tokens.muted }}
                >
                  02 / Jadwal &amp; Lokasi
                </h2>
                <div
                  className={`grid gap-6 ${
                    payload.sessions.length > 1
                      ? "md:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {payload.sessions.map((session) => (
                    <div
                      key={session.id}
                      style={{
                        borderColor: tokens.border,
                        backgroundColor: tokens.surface,
                      }}
                      className="border p-5 sm:p-6 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-serif text-2xl">
                            {session.title}
                          </h3>
                          <span
                            style={{ color: tokens.accent }}
                            className="font-mono text-xs font-medium"
                          >
                            {session.startTime} – {session.endTime}{" "}
                            {session.timezone}
                          </span>
                        </div>
                        <div
                          style={{ color: tokens.muted }}
                          className="flex items-start gap-2 text-sm"
                        >
                          <Calendar className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>{formatIndonesianDate(session.date)}</span>
                        </div>
                        <div
                          style={{ color: tokens.muted }}
                          className="flex items-start gap-2 text-sm"
                        >
                          <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                          <div>
                            <div
                              style={{ color: tokens.ink }}
                              className="font-medium"
                            >
                              {session.venueName}
                            </div>
                            <div>{session.address}</div>
                          </div>
                        </div>
                      </div>

                      {session.mapsUrl && (
                        <a
                          href={session.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            borderColor: tokens.border,
                            color: tokens.ink,
                          }}
                          className="min-h-[42px] inline-flex items-center justify-center border px-4 py-2 font-mono text-xs uppercase tracking-wider hover:opacity-80"
                        >
                          Buka Google Maps
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Cerita / Rundown */}
              {payload.stories.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <h2
                    className="font-mono text-xs uppercase tracking-[0.2em]"
                    style={{ color: tokens.muted }}
                  >
                    03 / Cerita &amp; Rangkaian Momen
                  </h2>
                  <div
                    style={{ borderColor: tokens.border }}
                    className="border-t divide-y"
                  >
                    {payload.stories.map((item) => (
                      <div
                        key={item.id}
                        style={{ borderColor: tokens.border }}
                        className="py-5 grid sm:grid-cols-12 gap-2 sm:gap-4"
                      >
                        <div
                          style={{ color: tokens.accent }}
                          className="sm:col-span-2 font-mono text-sm font-medium"
                        >
                          {item.year}
                        </div>
                        <div className="sm:col-span-4 font-serif text-xl">
                          {item.title}
                        </div>
                        <div
                          style={{ color: tokens.muted }}
                          className="sm:col-span-6 text-sm leading-relaxed"
                        >
                          {item.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.section>
              )}

              {/* Galeri Foto (placehold.co dengan keterangan ukuran) */}
              {payload.gallery.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2
                      className="font-mono text-xs uppercase tracking-[0.2em]"
                      style={{ color: tokens.muted }}
                    >
                      04 / Galeri Momen
                    </h2>
                    <span
                      style={{ color: tokens.muted }}
                      className="font-mono text-[10px]"
                    >
                      Ketuk foto untuk memperbesar
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    {payload.gallery.map((imgUrl, idx) => (
                      <motion.button
                        key={imgUrl + idx}
                        type="button"
                        whileHover={{ y: -3 }}
                        onClick={() => setLightboxImg(imgUrl)}
                        style={{
                          borderColor: tokens.border,
                          backgroundColor: tokens.surface,
                        }}
                        className="border p-1.5 text-left overflow-hidden group"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imgUrl}
                          alt={`Galeri ${idx + 1}`}
                          className="w-full aspect-[4/5] object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </motion.button>
                    ))}
                  </div>
                </motion.section>
              )}

              {/* Amplop Digital */}
              {payload.bankAccounts.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2
                      className="font-mono text-xs uppercase tracking-[0.2em]"
                      style={{ color: tokens.muted }}
                    >
                      05 / Tanda Kasih &amp; Amplop Digital
                    </h2>
                    <Gift
                      className="w-4 h-4"
                      style={{ color: tokens.accent }}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {payload.bankAccounts.map((acc) => (
                      <div
                        key={acc.id}
                        style={{
                          borderColor: tokens.border,
                          backgroundColor: tokens.surface,
                        }}
                        className="border p-5 flex items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <div
                            style={{ color: tokens.accent }}
                            className="font-mono text-xs uppercase tracking-wider"
                          >
                            {acc.bankName}
                          </div>
                          <div className="font-mono text-base sm:text-lg font-medium tracking-tight truncate">
                            {acc.accountNumber}
                          </div>
                          <div
                            style={{ color: tokens.muted }}
                            className="text-xs truncate"
                          >
                            a.n. {acc.accountHolder}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(acc.id, acc.accountNumber)}
                          style={{
                            borderColor: tokens.border,
                            color: tokens.ink,
                          }}
                          className="min-h-[40px] border px-3 py-1.5 font-mono text-xs inline-flex items-center gap-1.5 shrink-0"
                        >
                          {copiedId === acc.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Disalin
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Salin
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.section>
              )}

              {/* RSVP & Ucapan */}
              <motion.section
                id="rsvp-section"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2
                    className="font-mono text-xs uppercase tracking-[0.2em]"
                    style={{ color: tokens.muted }}
                  >
                    06 / Konfirmasi Kehadiran &amp; Ucapan
                  </h2>
                  <HeartHandshake
                    className="w-4 h-4"
                    style={{ color: tokens.accent }}
                  />
                </div>
                <div className="grid md:grid-cols-12 gap-6 sm:gap-8">
                  <form
                    onSubmit={handleRsvpSubmit}
                    style={{
                      borderColor: tokens.border,
                      backgroundColor: tokens.surface,
                    }}
                    className="md:col-span-6 min-w-0 border p-5 sm:p-6 space-y-4"
                  >
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider mb-1.5">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        required
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        placeholder="Contoh: Budi Santoso"
                        style={{
                          borderColor: tokens.border,
                          backgroundColor: tokens.bg,
                          color: tokens.ink,
                        }}
                        className="w-full min-h-[44px] border px-3 py-2 text-sm focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider mb-1.5">
                          Kehadiran
                        </label>
                        <select
                          value={rsvpStatus}
                          onChange={(e) =>
                            setRsvpStatus(
                              e.target.value as "hadir" | "tidak-hadir" | "ragu"
                            )
                          }
                          style={{
                            borderColor: tokens.border,
                            backgroundColor: tokens.bg,
                            color: tokens.ink,
                          }}
                          className="w-full min-h-[44px] border px-3 py-2 text-sm focus:outline-none"
                        >
                          <option value="hadir">Hadir</option>
                          <option value="ragu">Masih Ragu</option>
                          <option value="tidak-hadir">Berhalangan</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider mb-1.5">
                          Jumlah Tamu
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          disabled={rsvpStatus === "tidak-hadir"}
                          value={rsvpStatus === "tidak-hadir" ? 0 : pax}
                          onChange={(e) => setPax(Number(e.target.value) || 1)}
                          style={{
                            borderColor: tokens.border,
                            backgroundColor: tokens.bg,
                            color: tokens.ink,
                          }}
                          className="w-full min-h-[44px] border px-3 py-2 text-sm focus:outline-none disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider mb-1.5">
                        Ucapan &amp; Doa
                      </label>
                      <textarea
                        rows={3}
                        value={wishMessage}
                        onChange={(e) => setWishMessage(e.target.value)}
                        placeholder="Tulis doa atau pesan singkat untuk tuan rumah..."
                        style={{
                          borderColor: tokens.border,
                          backgroundColor: tokens.bg,
                          color: tokens.ink,
                        }}
                        className="w-full border px-3 py-2 text-sm focus:outline-none"
                      />
                    </div>

                    {caps.canUseEnvelope && payload.bankAccounts.length > 0 && (
                      <div
                        style={{ borderColor: tokens.border }}
                        className="border-t pt-4 space-y-3"
                      >
                        <label className="flex items-center gap-2 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={envelopeConfirmed}
                            onChange={(e) =>
                              setEnvelopeConfirmed(e.target.checked)
                            }
                          />
                          <span>Saya sudah mengirim amplop digital</span>
                        </label>

                        {envelopeConfirmed && (
                          <div className="grid grid-cols-2 gap-3">
                            <select
                              value={envelopeAccount}
                              onChange={(e) =>
                                setEnvelopeAccount(e.target.value)
                              }
                              style={{
                                borderColor: tokens.border,
                                backgroundColor: tokens.bg,
                                color: tokens.ink,
                              }}
                              className="min-h-[40px] border px-2.5 py-1.5 text-xs"
                            >
                              {payload.bankAccounts.map((acc) => (
                                <option key={acc.id} value={acc.bankName}>
                                  {acc.bankName}
                                </option>
                              ))}
                            </select>
                            <input
                              type="number"
                              min={10000}
                              step={50000}
                              value={envelopeAmount}
                              onChange={(e) =>
                                setEnvelopeAmount(e.target.value)
                              }
                              placeholder="Nominal (Rp)"
                              style={{
                                borderColor: tokens.border,
                                backgroundColor: tokens.bg,
                                color: tokens.ink,
                              }}
                              className="min-h-[40px] border px-2.5 py-1.5 text-xs font-mono"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      style={{
                        backgroundColor: tokens.accent,
                        color: tokens.accentInk,
                      }}
                      className="w-full min-h-[46px] py-2.5 px-4 font-mono text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {submitting ? "Menyimpan..." : "Kirim Konfirmasi"}
                    </button>

                    {submitNotice && (
                      <p
                        style={{ color: tokens.accent }}
                        className="text-xs leading-relaxed"
                      >
                        {submitNotice}
                      </p>
                    )}
                  </form>

                  {/* Daftar Ucapan */}
                  <div className="md:col-span-6 min-w-0 space-y-3">
                    <div
                      className="flex items-center justify-between font-mono text-xs"
                      style={{ color: tokens.muted }}
                    >
                      <span>Ucapan Terbaru</span>
                      <span>{wishes.length} pesan</span>
                    </div>
                    <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                      {wishes.length === 0 ? (
                        <div
                          style={{
                            borderColor: tokens.border,
                            color: tokens.muted,
                          }}
                          className="border p-5 text-sm"
                        >
                          Belum ada ucapan yang masuk. Jadilah yang pertama
                          menulis doa restu.
                        </div>
                      ) : (
                        wishes.map((w) => (
                          <div
                            key={w.id}
                            style={{
                              borderColor: tokens.border,
                              backgroundColor: tokens.surface,
                            }}
                            className="border p-4 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-medium text-sm">
                                {w.name}
                              </span>
                              <span
                                style={{ color: tokens.accent }}
                                className="font-mono text-[10px] uppercase tracking-wider"
                              >
                                {w.rsvpStatus}
                                {w.envelopeConfirmed && w.envelopeAmount > 0
                                  ? ` · ${formatRupiah(w.envelopeAmount)}`
                                  : ""}
                              </span>
                            </div>
                            <p
                              style={{ color: tokens.muted }}
                              className="text-sm leading-relaxed"
                            >
                              {w.wishMessage}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Closing & Watermark */}
              <footer
                style={{ borderColor: tokens.border }}
                className="border-t pt-8 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <p style={{ color: tokens.muted }} className="text-sm max-w-lg">
                  {payload.closingNote}
                </p>
                {showWatermark && (
                  <Link
                    href="/"
                    style={{
                      borderColor: tokens.border,
                      color: tokens.muted,
                    }}
                    className="border px-3 py-1 font-mono text-[11px] uppercase tracking-wider shrink-0"
                  >
                    Dibuat dengan AkuUndang
                  </Link>
                )}
              </footer>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal untuk Galeri */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-white p-2 border border-black"
            >
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="absolute -top-3 -right-3 bg-[#2D161E] text-white p-2 rounded-full"
                aria-label="Tutup foto"
              >
                <X className="w-4 h-4" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxImg}
                alt="Pratinjau galeri"
                className="w-full max-h-[80vh] object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
