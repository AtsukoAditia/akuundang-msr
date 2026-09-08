"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [0, 0, 1]);

  return (
    <motion.div
      style={{ opacity }}
      initial={{ y: 20 }}
      animate={{ y: 0 }}
      className="fixed bottom-5 right-[5.5rem] z-40"
    >
      <motion.button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md shadow-lg border transition-all"
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          borderColor: "rgba(var(--theme-accent-rgb), 0.25)",
          color: "rgb(var(--theme-primary-rgb))",
        }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Kembali ke atas"
      >
        <ChevronUp className="h-5 w-5" />
      </motion.button>
    </motion.div>
  );
}
