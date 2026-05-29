"use client";

import { motion } from "framer-motion";

export function AmbientGlow() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Glow Blob 1: Warm Gold */}
      <motion.div
        className="absolute w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-primary/10 dark:bg-primary/5 blur-[80px] md:blur-[140px]"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 100, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          top: "10%",
          left: "-10%",
        }}
      />

      {/* Glow Blob 2: Warm Copper / Espresso */}
      <motion.div
        className="absolute w-[250px] md:w-[500px] h-[250px] md:h-[500px] rounded-full bg-accent/20 dark:bg-accent/5 blur-[80px] md:blur-[140px]"
        animate={{
          x: [0, -100, 60, 0],
          y: [0, 80, -90, 0],
          scale: [1, 0.85, 1.15, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          bottom: "20%",
          right: "-5%",
        }}
      />

      {/* Glow Blob 3: Creamy Vanilla */}
      <motion.div
        className="absolute w-[200px] md:w-[400px] h-[200px] md:h-[400px] rounded-full bg-secondary/30 dark:bg-secondary/5 blur-[60px] md:blur-[120px]"
        animate={{
          x: [0, 50, -30, 0],
          y: [0, 90, 40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          top: "45%",
          left: "35%",
        }}
      />
    </div>
  );
}
