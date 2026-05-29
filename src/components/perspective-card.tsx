"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface PerspectiveCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function PerspectiveCard({ children, className = "", onClick }: PerspectiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Motion values for x/y mouse percentages relative to the card's center
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Soft spring config for physics feel
  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);

  // Glare/Highlight positioning values
  const glareX = useSpring(useTransform(x, [-0.5, 0.5], ["0%", "100%"]), springConfig);
  const glareY = useSpring(useTransform(y, [-0.5, 0.5], ["0%", "100%"]), springConfig);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Calculate mouse position relative to card boundaries
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Convert to normalized coordinates (-0.5 to 0.5)
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="perspective-[1000px] w-full h-full cursor-pointer"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`w-full h-full rounded-2xl relative overflow-hidden transition-shadow duration-300 ${
          isHovered ? "shadow-2xl border-primary/30" : "shadow-md border-border/10"
        } ${className}`}
      >
        {/* Shine glare overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-40"
          style={{
            background: `radial-gradient(circle 120px at ${glareX} ${glareY}, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 80%)`,
          }}
          animate={{ opacity: isHovered ? 0.35 : 0 }}
        />
        
        {/* Child elements */}
        <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }} className="w-full h-full flex flex-col">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
