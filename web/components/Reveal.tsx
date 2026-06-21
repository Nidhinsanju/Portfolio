"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  variant?: "slide-up" | "slide-right" | "slide-left" | "fade-in" | "scale";
  className?: string;
}

export default function Reveal({
  children,
  delay = 0.2,
  duration = 0.6,
  variant = "slide-up",
  className,
}: RevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px 0px" });

  let yOffset = 0;
  let xOffset = 0;
  let scale = 1;

  switch (variant) {
    case "slide-up":   yOffset = 50;  break;
    case "slide-right": xOffset = -50; break;
    case "slide-left":  xOffset = 50;  break;
    case "scale":       scale = 0.8;   break;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset, x: xOffset, scale }}
      animate={isInView ? { opacity: 1, y: 0, x: 0, scale: 1 } : {}}
      transition={{ duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
