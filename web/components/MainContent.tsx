"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "./Navigation";
import HeroSection from "./HeroSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import CustomCursor from "./CustomCursor";
import LoadingScreen from "./LoadingScreen";
import type { PortfolioData } from "@/types/sanity";

export default function MainContent({ data }: { data: PortfolioData }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative min-h-screen bg-background text-foreground"
        >
          <div className="hidden md:block">
            <CustomCursor />
          </div>

          <Navigation />

          <main className="relative z-10">
            <HeroSection settings={data.settings} />
            <SkillsSection skills={data.skills} />
            <ProjectsSection projects={data.projects} />
            <AboutSection experiences={data.experiences} />
            <ContactSection settings={data.settings} />
          </main>

          <Footer />
        </motion.div>
      )}
    </>
  );
}
