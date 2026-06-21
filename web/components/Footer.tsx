"use client";

import { motion } from "framer-motion";
import { Heart, Globe, ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background pt-16 pb-8 md:pt-20 md:pb-10 border-t border-white/5 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[300px] bg-neon-cyan/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-16 mb-16 md:mb-20">
          <div className="max-w-sm space-y-6">
            <div className="font-orbitron text-3xl font-black tracking-tighter">
              NIDHIN <span className="text-neon-cyan">SANJU</span>
            </div>
            <p className="font-rajdhani text-lg text-muted-foreground leading-relaxed">
              A creative developer obsessed with performance, minimalism, and the future of web experiences.
            </p>
            <div className="flex items-center gap-2 text-neon-cyan font-mono text-xs tracking-widest uppercase">
              <Globe className="w-4 h-4" />
              <span>Based in Kerala, India</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 md:gap-24">
            <div className="space-y-6">
              <p className="font-mono text-[10px] text-white/30 uppercase tracking-[0.3em]">Social</p>
              <ul className="space-y-4 font-orbitron text-xs font-bold tracking-widest">
                <li>
                  <a href="https://www.linkedin.com/in/nidhinsanju/" target="_blank" rel="noopener noreferrer" className="hover:text-neon-cyan transition-colors flex items-center gap-1 uppercase">
                    LinkedIn <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a href="https://github.com/Nidhinsanju" target="_blank" rel="noopener noreferrer" className="hover:text-neon-cyan transition-colors flex items-center gap-1 uppercase">
                    GitHub <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a href="mailto:nidhinsanjuk@gmail.com" className="hover:text-neon-cyan transition-colors flex items-center gap-1 uppercase">
                    Email <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <p className="font-mono text-[10px] text-white/30 uppercase tracking-[0.3em]">Sections</p>
              <ul className="space-y-4 font-orbitron text-xs font-bold tracking-widest">
                <li><a href="#projects" className="hover:text-neon-cyan transition-colors uppercase">Work</a></li>
                <li><a href="#about" className="hover:text-neon-cyan transition-colors uppercase">Story</a></li>
                <li><a href="#skills" className="hover:text-neon-cyan transition-colors uppercase">Stack</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 md:pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-2 font-mono text-[10px] text-white/30 tracking-[0.2em] uppercase text-center">
            <span>© {currentYear} ALL RIGHTS RESERVED</span>
            <span className="hidden md:block mx-4">•</span>
            <span className="flex items-center gap-2">
              MADE WITH <Heart className="w-3 h-3 text-neon-pink" /> IN KERALA
            </span>
          </div>

          <Magnetic>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex items-center gap-4 py-2 px-6 rounded-full glass border-white/5 hover:border-white/20 transition-all font-orbitron text-[10px] font-bold tracking-[0.2em]"
            >
              BACK TO TOP
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-cyan group-hover:text-black transition-all">
                <ArrowUpRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform" />
              </div>
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
