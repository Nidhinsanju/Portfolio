"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Magnetic from "./Magnetic";
import Image from "next/image";

const navLinks = [
  { label: "STACK", href: "#skills" },
  { label: "WORK", href: "#projects" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? "py-4" : "py-8"}`}
      >
        <div
          className={`max-w-[95%] mx-auto px-4 md:px-8 py-3 md:py-4 rounded-full transition-all duration-500 flex items-center justify-between ${
            isScrolled ? "bg-black/50 backdrop-blur-2xl border border-white/10 shadow-2xl" : ""
          }`}
        >
          <Magnetic>
            <a href="#" className="font-orbitron text-2xl font-black tracking-tighter flex items-center gap-2 group">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-neon-cyan/50 transition-all duration-500">
                <Image src="/logo.png" alt="Logo" width={40} height={40} className="object-cover p-1" />
              </div>
            </a>
          </Magnetic>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => (
              <Magnetic key={link.label}>
                <button
                  onClick={() => scrollToSection(link.href)}
                  className="relative px-6 py-2 font-mono text-[10px] tracking-[0.3em] text-white/50 hover:text-white transition-colors uppercase group"
                >
                  {link.label}
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-neon-cyan origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </button>
              </Magnetic>
            ))}

            <div className="ml-4 w-px h-6 bg-white/10" />

            <Magnetic>
              <button
                onClick={() => scrollToSection("#contact")}
                className="ml-4 px-6 py-2 bg-white text-black font-orbitron text-[10px] font-black tracking-widest rounded-full hover:bg-neon-cyan transition-colors"
              >
                LET&apos;S CHAT
              </button>
            </Magnetic>
          </div>

          {/* Mobile toggle */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-3 bg-white/5 rounded-2xl text-foreground"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center p-8 md:hidden"
          >
            <div className="flex flex-col items-center gap-12">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  onClick={() => scrollToSection(link.href)}
                  className="font-orbitron text-4xl font-black text-white hover:text-neon-cyan transition-colors tracking-tighter"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
            <div className="absolute bottom-20 flex flex-col items-center gap-4 font-mono text-[10px] tracking-[0.5em] text-white/20">
              <p>NIDHIN SANJU &copy; 2024</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
