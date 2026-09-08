"use client";

import { motion, AnimatePresence } from "motion/react";
import { Share2, MessageCircle, Copy, Check } from "lucide-react";
import { useState, useCallback } from "react";

interface Props {
  url: string;
  coupleName: string;
  guestName?: string;
}

export default function ShareButtons({ url, coupleName, guestName }: Props) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const message = `Undangan Pernikahan ${coupleName}${
    guestName && guestName !== "Bapak/Ibu/Saudara/i"
      ? `\nYth. ${guestName}`
      : ""
  }\n\n${url}`;

  const copyLink = useCallback(async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [url]);

  const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2">
      {/* Expanded buttons */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-2"
          >
            <motion.a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition"
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Bagikan via WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </motion.a>
            <motion.button
              type="button"
              onClick={copyLink}
              className="flex h-10 w-10 items-center justify-center rounded-full shadow-lg backdrop-blur-sm transition"
              style={{
                background: "rgba(255, 255, 255, 0.92)",
                borderWidth: "1px",
                borderColor: "rgba(var(--theme-accent-rgb), 0.25)",
                color: "rgb(var(--theme-primary-rgb))",
              }}
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Salin tautan"
            >
              {copied ? (
                <Check className="h-4 w-4" style={{ color: "rgb(22, 163, 74)" }} />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md shadow-lg border transition"
        style={{
          background: "rgba(255, 255, 255, 0.90)",
          borderColor: "rgba(var(--theme-accent-rgb), 0.25)",
          color: "rgb(var(--theme-primary-rgb))",
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label="Bagikan undangan"
      >
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <Share2 className="h-5 w-5" />
        </motion.span>
      </motion.button>
    </div>
  );
}
