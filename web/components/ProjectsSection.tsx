"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import Image from "next/image";
import type { SanityProject } from "@/types/sanity";

gsap.registerPlugin(ScrollTrigger);

const FALLBACK_PROJECTS: SanityProject[] = [
  {
    _id: "1",
    title: "Shoe Shop",
    category: "E-COMMERCE",
    description: "A full-stack e-commerce platform for footwear with modern UI and cart functionality.",
    image: { asset: { url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop" }, alt: "Shoe Shop" },
    tech: ["React", "Node", "MongoDB"],
    color: "#00ffff",
    order: 1,
  },
  {
    _id: "2",
    title: "Vehicle MGMT",
    category: "SaaS",
    description: "Comprehensive system for managing vehicle inventory, tracking, and operations.",
    image: { asset: { url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" }, alt: "Vehicle MGMT" },
    tech: ["MERN", "Redux", "Auth"],
    color: "#a855f7",
    order: 2,
  },
  {
    _id: "3",
    title: "Weather Visual",
    category: "UTILITY",
    description: "Real-time weather application with high-fidelity beautiful visualizations.",
    image: { asset: { url: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=2065&auto=format&fit=crop" }, alt: "Weather Visual" },
    tech: ["API", "React", "CSS"],
    color: "#ec4899",
    order: 3,
  },
];

export default function ProjectsSection({ projects: rawProjects }: { projects: SanityProject[] }) {
  const projects = rawProjects.length ? rawProjects : FALLBACK_PROJECTS;
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const totalSlides = projects.length + 1; // +1 for the intro slide
    const pin = gsap.fromTo(
      sectionRef.current,
      { translateX: 0 },
      {
        translateX: `-${(totalSlides - 1) * 100}vw`,
        ease: "none",
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `${totalSlides * 600} top`,
          scrub: 0.6,
          pin: true,
        },
      }
    );
    return () => { pin.kill(); ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, [projects.length]);

  return (
    <section id="projects" ref={triggerRef} className="overflow-hidden bg-background">
      <div
        ref={sectionRef}
        className="flex flex-row h-screen relative"
        style={{ width: `${(projects.length + 1) * 100}vw` }}
      >
        {/* Intro slide */}
        <div className="w-screen h-full flex flex-col items-center justify-center p-4">
          <Reveal variant="slide-up">
            <div className="max-w-4xl text-center">
              <p className="font-mono text-neon-cyan text-sm mb-6 tracking-[0.5em] uppercase opacity-70">
                Selected Works
              </p>
              <h2 className="font-orbitron text-6xl md:text-9xl font-black mb-10 tracking-tighter">
                THE <span className="text-gradient">GALLERY</span>
              </h2>
              <div className="flex items-center justify-center gap-4 text-muted-foreground font-rajdhani text-xl">
                <span>Scroll to explore</span>
                <ArrowRight className="w-6 h-6 animate-pulse" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Project slides */}
        {projects.map((project, index) => (
          <div key={project._id} className="w-screen h-full flex items-center justify-center p-12">
            <Reveal variant="slide-up" delay={0.1 * index}>
              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
                <div
                  className="relative aspect-video lg:aspect-square overflow-hidden rounded-3xl group cursor-pointer"
                  data-cursor-text="VIEW"
                  data-cursor-variant="project"
                >
                  <Image
                    src={project.image?.asset?.url ?? ""}
                    alt={project.image?.alt ?? project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                </div>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                      {project.category}
                    </p>
                    <h3
                      className="font-orbitron text-5xl md:text-7xl font-black tracking-tighter"
                      style={{ color: project.color }}
                    >
                      {project.title.toUpperCase()}
                    </h3>
                  </div>

                  <p className="font-rajdhani text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-md">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {project.tech?.map((t) => (
                      <span key={t} className="px-4 py-1 glass rounded-full border border-white/10 font-mono text-xs uppercase">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-6 pt-8">
                    {project.github && (
                      <Magnetic>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 font-orbitron text-sm tracking-widest hover:text-white transition-colors"
                        >
                          <Github className="w-5 h-5" /> GITHUB
                        </a>
                      </Magnetic>
                    )}
                    {project.liveDemo && (
                      <Magnetic>
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 font-orbitron text-sm tracking-widest hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-5 h-5" /> LIVE DEMO
                        </a>
                      </Magnetic>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
