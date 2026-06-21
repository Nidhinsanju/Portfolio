"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Magnetic from "./Magnetic";
import type { SanitySiteSettings } from "@/types/sanity";

const DEFAULT_STATS = [
  { value: "2+", label: "Experience" },
  { value: "10+", label: "Projects" },
];

interface HeroSectionProps {
  settings: SanitySiteSettings | null;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRadialRef = useRef<HTMLDivElement>(null);
  const bgGridRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const heroName = settings?.heroName ?? "NIDHIN SANJU";
  const heroSubtitle =
    settings?.heroSubtitle ??
    "I build award-winning digital experiences through high-performance code and immersive animations.";
  const stats = settings?.stats?.length ? settings.stats : DEFAULT_STATS;

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.from(".char", { y: 100, opacity: 0, skewY: 10, duration: 1, stagger: 0.02, ease: "power4.out" })
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
        .from(".hero-button", { scale: 0, opacity: 0, duration: 0.5, ease: "back.out(1.7)" }, "-=0.3");

      gsap.to(bgRadialRef.current, {
        yPercent: 20, ease: "none",
        scrollTrigger: { trigger: containerRef.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(bgGridRef.current, {
        yPercent: 30, ease: "none",
        scrollTrigger: { trigger: containerRef.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(contentRef.current, {
        opacity: 0, scale: 0.8, yPercent: -10, ease: "none",
        scrollTrigger: { trigger: containerRef.current, start: "top top", end: "center top", scrub: true },
      });
    },
    { scope: containerRef }
  );

  const splitText = (text: string) =>
    text.split("").map((char, i) => (
      <span key={i} className="char inline-block">
        {char === " " ? " " : char}
      </span>
    ));

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden py-16 md:py-24"
    >
      <div ref={bgRadialRef} className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_70%)]" />
      <div ref={bgGridRef} className="absolute inset-0 bg-grid opacity-[0.15]" />

      <div ref={contentRef} className="max-w-6xl w-full mx-auto relative z-10 flex flex-col items-center text-center">
        <p className="hero-sub font-mono text-neon-cyan tracking-[0.3em] text-xs md:text-sm mb-8 uppercase opacity-80">
          Designer • Developer • Creative
        </p>

        <h1 className="font-orbitron text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-black leading-[0.9] tracking-tighter mb-8 md:mb-10 overflow-hidden">
          <div className="reveal-box">{splitText(heroName)}</div>
        </h1>

        <div className="hero-sub max-w-2xl mx-auto space-y-6">
          <p className="font-rajdhani text-lg md:text-2xl text-muted-foreground leading-relaxed">
            {heroSubtitle
              .split("award-winning")
              .flatMap((part, i) =>
                i === 0
                  ? [part, <span key="aw" className="text-white font-semibold">award-winning</span>]
                  : [part]
              )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-6">
            <Magnetic>
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="hero-button px-10 py-4 bg-white text-black font-bold font-orbitron text-sm tracking-widest hover:bg-neon-cyan transition-colors group relative overflow-hidden"
              >
                <span className="relative z-10">VIEW PROJECTS</span>
                <div className="absolute inset-0 bg-neon-cyan translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </Magnetic>

            <div className="hero-button w-px h-12 bg-border hidden md:block" />

            <div className="hero-button flex gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-left">
                  <p className="font-orbitron font-bold text-2xl text-white">{stat.value}</p>
                  <p className="font-rajdhani text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <Magnetic>
          <div
            onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
            className="p-4 cursor-pointer text-muted-foreground hover:text-white transition-colors flex flex-col items-center gap-2"
          >
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase">Scroll</span>
            <div className="w-px h-12 bg-white/20 relative overflow-hidden">
              <motion.div
                animate={{ y: [0, 48, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute top-0 left-0 w-full h-1/3 bg-neon-cyan"
              />
            </div>
          </div>
        </Magnetic>
      </motion.div>
    </section>
  );
}
