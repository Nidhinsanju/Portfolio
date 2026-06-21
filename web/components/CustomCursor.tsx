"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue, type Variants } from "framer-motion";

export default function CustomCursor() {
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const cursorX = useSpring(mouseX, { damping: 25, stiffness: 400 });
  const cursorY = useSpring(mouseY, { damping: 25, stiffness: 400 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const text = target.getAttribute("data-cursor-text");
      const variant = target.getAttribute("data-cursor-variant");
      if (text) { setCursorText(text); setCursorVariant("text"); }
      else if (variant) { setCursorVariant(variant); }
      else if (target.tagName === "A" || target.tagName === "BUTTON" || target.closest("a") || target.closest("button")) {
        setCursorVariant("hover");
      } else { setCursorText(""); setCursorVariant("default"); }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, [isVisible, mouseX, mouseY]);

  const variants: Variants = {
    default: { height: 16, width: 16, backgroundColor: "hsl(var(--neon-cyan))", mixBlendMode: "difference" },
    hover:   { height: 64, width: 64, backgroundColor: "white", mixBlendMode: "difference" },
    text:    { height: 80, width: 80, backgroundColor: "white", mixBlendMode: "difference" },
    project: { height: 100, width: 100, backgroundColor: "hsl(var(--neon-purple))", mixBlendMode: "normal" },
  };

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center text-[10px] font-bold uppercase tracking-widest text-black overflow-hidden"
        style={{ translateX: cursorX, translateY: cursorY, x: "-50%", y: "-50%" }}
        variants={variants}
        animate={cursorVariant}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      >
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="whitespace-nowrap"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-white/20 pointer-events-none z-[9998]"
        style={{ translateX: cursorX, translateY: cursorY, x: "-50%", y: "-50%" }}
        animate={{ scale: cursorVariant === "default" ? 1 : 1.5, opacity: cursorVariant === "default" ? 1 : 0 }}
      />
    </>
  );
}
