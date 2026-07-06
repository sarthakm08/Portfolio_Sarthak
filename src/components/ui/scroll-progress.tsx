"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[100] h-1 origin-left bg-gradient-to-r from-[#007279] via-[#00A3AC] to-[#FFAA40] shadow-[0_0_15px_rgba(255,170,64,0.8)]"
      style={{ scaleX }}
    />
  );
}
