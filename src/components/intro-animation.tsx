"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export function IntroAnimation() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "reveal" | "exit" | "done">("loading");

  useEffect(() => {
    // Phase 1: Smooth, irregular percentage progress ticking (simulates loading luxury assets)
    let current = 0;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 8) + 3; // Random smooth increments
      current = Math.min(current + increment, 100);
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        // Wait a small moment, then progress to Phase 2: Logo Reveal
        setTimeout(() => {
          setPhase("reveal");
        }, 300);

        // Progress to Phase 3: Curtain Exit
        setTimeout(() => {
          setPhase("exit");
        }, 1500);

        // Final Phase: Complete
        setTimeout(() => {
          setPhase("done");
        }, 2600);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  if (phase === "done") return null;

  // Custom bezier curve ease for elegant, slow-out luxury motion
  const luxuryEase = [0.76, 0, 0.24, 1] as const;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      
      {/* Multi-layered exit curtain */}
      {/* Layer 1: Warm Secondary / Ivory background */}
      <motion.div
        initial={{ y: 0 }}
        animate={phase === "exit" ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 1.1, ease: luxuryEase }}
        className="absolute inset-0 bg-secondary/80 dark:bg-muted/80 z-[101]"
      />

      {/* Layer 2: Gold highlight curtain */}
      <motion.div
        initial={{ y: 0 }}
        animate={phase === "exit" ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 1.25, ease: luxuryEase, delay: 0.05 }}
        className="absolute inset-0 bg-primary z-[102]"
      />

      {/* Layer 3: Solid Dark/Light core curtain carrying the loader */}
      <motion.div
        initial={{ y: 0 }}
        animate={phase === "exit" ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 1.4, ease: luxuryEase, delay: 0.1 }}
        className="absolute inset-0 bg-background z-[103] flex flex-col items-center justify-center pointer-events-auto"
      >
        
        {/* Phase 1 & 2 Loading Elements */}
        <AnimatePresence mode="wait">
          {phase === "loading" && (
            <motion.div
              key="loading-stage"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-col items-center justify-center relative w-64 h-64"
            >
              {/* Decorative golden circle drawing */}
              <svg className="w-56 h-56 -rotate-90">
                <motion.circle
                  cx="112"
                  cy="112"
                  r="100"
                  stroke="var(--primary)"
                  strokeWidth="2"
                  fill="transparent"
                  strokeDasharray="628"
                  initial={{ strokeDashoffset: 628 }}
                  animate={{ strokeDashoffset: 628 - (progress * 628) / 100 }}
                  transition={{ ease: "linear" }}
                  className="opacity-70"
                />
              </svg>
              
              {/* Digital percentage counter inside circle */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif text-5xl font-light text-primary tracking-tight">
                  {progress}%
                </span>
                <span className="text-[10px] tracking-widest text-muted-foreground uppercase mt-2">
                  Praliné Pâtisserie
                </span>
              </div>
            </motion.div>
          )}

          {phase === "reveal" && (
            <motion.div
              key="reveal-stage"
              initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(5px)" }}
              transition={{ duration: 0.8, ease: luxuryEase }}
              className="flex flex-col items-center justify-center"
            >
              <div className="relative w-40 h-40 md:w-56 md:h-56 mb-4">
                <Image 
                  src="/logo.png" 
                  alt="Praliné Pâtisserie Logo" 
                  fill
                  className="object-contain"
                  priority 
                />
              </div>
              
              {/* Luxury Typography Brand Name reveal */}
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                className="text-3xl md:text-5xl font-serif font-semibold tracking-wide bg-gradient-to-r from-primary via-gold-light to-gold-dark bg-clip-text text-transparent text-center"
              >
                Praliné Pâtisserie
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-xs uppercase tracking-widest text-muted-foreground mt-2"
              >
                Pure Pastry Art & Specialty Coffee
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
