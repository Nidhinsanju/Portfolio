"use client";

import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import type { SanitySiteSettings } from "@/types/sanity";

const ICON_MAP: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

const FALLBACK_LINKS = [
  { platform: "GitHub",   value: "Nidhinsanju",        href: "https://github.com/Nidhinsanju",             color: "text-neon-cyan" },
  { platform: "LinkedIn", value: "Nidhinsanju",        href: "https://www.linkedin.com/in/nidhinsanju/",   color: "text-neon-purple" },
  { platform: "Email",    value: "nidhinsanjuk@gmail.com", href: "mailto:nidhinsanjuk@gmail.com",          color: "text-neon-pink" },
];

export default function ContactSection({ settings }: { settings: SanitySiteSettings | null }) {
  const links = settings?.socialLinks?.length ? settings.socialLinks : FALLBACK_LINKS;

  return (
    <section id="contact" className="relative py-24 md:py-40 overflow-hidden bg-background">
      {/* Background marquee */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full opacity-[0.03] select-none pointer-events-none">
        <div
          className="flex whitespace-nowrap font-orbitron text-[20vw] font-black tracking-tighter"
          style={{ animation: "marquee 20s linear infinite" }}
        >
          CONTACT • LET&apos;S TALK • GET IN TOUCH • AVAILABLE •&nbsp;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          <Reveal variant="slide-up">
            <p className="font-mono text-neon-cyan text-xs mb-6 tracking-[0.5em] uppercase opacity-70">
              The Next Step
            </p>
          </Reveal>

          <Reveal variant="scale" duration={1.5}>
            <h2 className="font-orbitron text-[15vw] md:text-[10rem] font-black leading-none tracking-tighter mb-8 md:mb-12">
              LET&apos;S <span className="text-gradient">TALK</span>
            </h2>
          </Reveal>

          <div className="w-full max-w-5xl grid md:grid-cols-3 gap-8 mt-20">
            {links.map((link, i) => {
              const Icon = ICON_MAP[link.platform.toLowerCase()] ?? Mail;
              return (
                <Reveal key={i} delay={0.1 * i} variant="slide-up">
                  <Magnetic>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center p-8 md:p-12 glass rounded-[2.5rem] border-white/5 hover:border-white/20 transition-all duration-500"
                    >
                      <div className={`p-6 rounded-3xl bg-white/5 ${link.color} mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <p className="font-mono text-[10px] text-white/40 uppercase tracking-[0.3em] mb-2">{link.platform}</p>
                      <p className="font-orbitron text-lg font-bold text-white group-hover:text-neon-cyan transition-colors">{link.value}</p>
                      <ArrowUpRight className="w-5 h-5 text-white/20 mt-6 group-hover:text-white transition-colors" />
                    </a>
                  </Magnetic>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="slide-up" delay={0.5}>
            <div className="mt-32 p-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-full inline-block group">
              <Magnetic>
                <a
                  href="mailto:nidhinsanjuk@gmail.com"
                  className="px-10 py-5 md:px-16 md:py-6 bg-background rounded-full font-orbitron text-base md:text-xl font-bold tracking-widest text-white block group-hover:bg-transparent group-hover:text-background transition-all duration-300"
                >
                  START A PROJECT
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
