"use client";

import { Button } from "@/components/ui/Button";
import { AudioConfig } from "@/types/invitation";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  audio: AudioConfig;
  autoPlay?: boolean;
}

export default function MusicController({ audio, autoPlay }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const el = new Audio(audio.src);
    el.loop = true;
    el.preload = "auto";
    el.volume = 0.4;
    audioRef.current = el;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);

    return () => {
      el.pause();
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      audioRef.current = null;
    };
  }, [audio.src]);

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, [autoPlay]);

  const toggle = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="fixed bottom-5 right-5 z-40"
    >
      {/* Pulse ring when playing */}
      {isPlaying && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "rgba(var(--theme-accent-rgb), 0.25)",
            filter: "blur(8px)",
          }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
      )}

      <Button
        variant="outline"
        onClick={toggle}
        className="relative rounded-full h-12 w-12 backdrop-blur-sm shadow-lg border transition-all hover:scale-105 p-0"
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          borderColor: "rgba(var(--theme-accent-rgb), 0.3)",
          color: "rgb(var(--theme-primary-rgb))",
        }}
        aria-label={isPlaying ? "Hentikan musik" : "Putar musik"}
      >
        {/* Spinning border when playing */}
        {isPlaying && (
          <motion.div
            className="absolute -inset-0.5 rounded-full -z-10"
            style={{
              border: "2px dashed rgba(var(--theme-accent-rgb), 0.4)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        )}
        <motion.span
          animate={isPlaying ? { rotate: [0, -10, 10, -10, 0], scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0, repeatDelay: 3 }}
        >
          {isPlaying ? (
            <Volume2 className="h-5 w-5" />
          ) : (
            <VolumeX className="h-5 w-5" />
          )}
        </motion.span>
      </Button>
    </motion.div>
  );
}
