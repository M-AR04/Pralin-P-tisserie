"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<"default" | "pointer" | "view" | "order">("default");
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorSpringX = useSpring(cursorX, springConfig);
  const cursorSpringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if the device is mobile/touch-enabled
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Check hierarchy for interactive elements
      const clickable = target.closest("button, a, input, select, textarea, [role='button']");
      const viewable = target.closest("[data-cursor='view']");
      const orderable = target.closest("[data-cursor='order']");

      if (orderable) {
        setCursorType("order");
      } else if (viewable) {
        setCursorType("view");
      } else if (clickable) {
        setCursorType("pointer");
      } else {
        setCursorType("default");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  const variants = {
    default: {
      width: 20,
      height: 20,
      backgroundColor: "rgba(212, 175, 55, 0.15)",
      border: "1px solid rgba(212, 175, 55, 0.5)",
    },
    pointer: {
      width: 48,
      height: 48,
      backgroundColor: "rgba(212, 175, 55, 0.1)",
      border: "1.5px solid rgba(212, 175, 55, 0.9)",
    },
    view: {
      width: 64,
      height: 64,
      backgroundColor: "var(--primary)",
      border: "1px solid var(--primary)",
    },
    order: {
      width: 72,
      height: 72,
      backgroundColor: "var(--foreground)",
      border: "1px solid var(--foreground)",
    }
  };

  return (
    <>
      {/* Outer Ring Cursor */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden"
        style={{
          x: cursorSpringX,
          y: cursorSpringY,
        }}
        animate={cursorType}
        variants={variants}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.2 }}
      >
        {cursorType === "view" && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-semibold tracking-wider text-primary-foreground uppercase font-sans"
          >
            View
          </motion.span>
        )}
        {cursorType === "order" && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-semibold tracking-wider text-background uppercase font-sans"
          >
            Order
          </motion.span>
        )}
      </motion.div>

      {/* Inner Dot Cursor */}
      <motion.div
        className="fixed w-1.5 h-1.5 bg-primary rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
    </>
  );
}
