"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center overflow-hidden"
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          key={progress}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="font-orbitron text-7xl md:text-9xl font-black text-white tracking-tighter"
        >
          {progress}%
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-8 font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase"
        >
          NIDHIN SANJU • SYSTEM LOAD
        </motion.p>

        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[80vw] h-px bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-neon-cyan"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="absolute inset-0 -z-10 bg-grid opacity-5" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute w-[500px] h-[500px] bg-neon-cyan/20 blur-[150px] rounded-full"
      />
    </motion.div>
  );
}
