"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed left-0 top-0 h-0.5 z-[100] w-full origin-left"
      style={{
        scaleX,
        height: "3px",
        transformOrigin: "left",
        background: "linear-gradient(90deg, rgb(var(--theme-primary-rgb)), rgb(var(--theme-accent-rgb)))",
      }}
    />
  );
}
