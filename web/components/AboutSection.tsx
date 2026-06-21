"use client";

import Reveal from "./Reveal";
import { Briefcase, GraduationCap, MapPin, Heart } from "lucide-react";
import type { SanityExperience } from "@/types/sanity";

const FALLBACK_EXPERIENCES: SanityExperience[] = [
  {
    _id: "1",
    title: "Junior Web Developer",
    company: "Brototype",
    location: "Calicut, Kerala",
    period: "Jul 2023 - Present",
    description: "Developing and maintaining full-stack applications using MERN stack. Building scalable web solutions.",
    order: 1,
  },
  {
    _id: "2",
    title: "Full Stack Web Developer",
    company: "Maitexa Technologies Pvt Ltd",
    location: "Trivandrum, Kerala",
    period: "Feb 2022 - Apr 2023",
    description: "Built and maintained web applications, integrated RESTful APIs, and ensured responsive design.",
    order: 2,
  },
];

export default function AboutSection({ experiences: rawExperiences }: { experiences: SanityExperience[] }) {
  const experiences = rawExperiences.length ? rawExperiences : FALLBACK_EXPERIENCES;

  return (
    <section id="about" className="relative py-24 md:py-40 px-6 bg-background">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24">
          {/* Left: Bio */}
          <div className="space-y-12">
            <Reveal variant="slide-up">
              <div>
                <p className="font-mono text-neon-pink text-xs mb-4 tracking-[0.4em] uppercase opacity-70">
                  Information
                </p>
                <h2 className="font-orbitron text-5xl md:text-8xl font-black mb-8 md:mb-10 tracking-tighter leading-none">
                  THE <br /><span className="text-neon-pink">STORY</span>
                </h2>
              </div>
            </Reveal>

            <Reveal variant="slide-up" delay={0.2}>
              <div className="space-y-6 md:space-y-8 font-rajdhani text-xl md:text-3xl text-muted-foreground leading-tight">
                <p>
                  I am a <span className="text-white font-bold">MERN STACK ARCHITECT</span> based in India, with a relentless drive for{" "}
                  <span className="text-neon-cyan">visual excellence</span> and{" "}
                  <span className="text-neon-cyan">technical precision</span>.
                </p>
                <p>
                  Over the last <span className="text-white font-bold">2 years</span>, I&apos;ve transformed complex ideas into high-performance digital realities. My approach combines{" "}
                  <span className="text-neon-purple">cutting-edge tech</span> with a{" "}
                  <span className="text-neon-purple">user-first philosophy</span>.
                </p>
                <div className="pt-6 md:pt-8 flex items-center gap-4 text-sm font-mono tracking-widest text-white/40 uppercase">
                  <Heart className="w-5 h-5 text-neon-pink animate-pulse" />
                  <span>Built with obsession</span>
                </div>
              </div>
            </Reveal>

            {/* Education */}
            <Reveal variant="slide-up" delay={0.4}>
              <div className="glass rounded-[2rem] p-8 md:p-10 border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/20 blur-[80px] -z-10 group-hover:bg-neon-purple/40 transition-colors" />
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-2xl bg-white/5 text-neon-purple">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-orbitron text-xl font-black text-white mb-2 tracking-tight">BCA GRADUATE</h4>
                    <p className="font-rajdhani text-muted-foreground text-lg">University of Calicut</p>
                    <div className="mt-4 inline-block px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/30 text-neon-purple font-mono text-xs">
                      CLASS OF 2021
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Experience */}
          <div className="space-y-12">
            <Reveal variant="slide-up">
              <div>
                <p className="font-mono text-neon-cyan text-xs mb-4 tracking-[0.4em] uppercase opacity-70">Professional</p>
                <h2 className="font-orbitron text-5xl md:text-8xl font-black mb-8 md:mb-10 tracking-tighter leading-none">
                  CAREER <br /><span className="text-neon-cyan">PATH</span>
                </h2>
              </div>
            </Reveal>

            <div className="space-y-8 relative">
              {experiences.map((exp, i) => (
                <Reveal key={exp._id} variant="slide-right" delay={0.1 * i}>
                  <div className="glass rounded-[2rem] p-8 md:p-10 border-white/5 hover:border-neon-cyan/30 transition-all group relative">
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-4 rounded-2xl bg-white/5 text-neon-cyan group-hover:bg-neon-cyan/20 transition-colors">
                        <Briefcase className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs text-white/30 uppercase tracking-[0.2em]">{exp.period}</span>
                    </div>

                    <h4 className="font-orbitron text-2xl font-black text-white mb-2 tracking-tight group-hover:text-neon-cyan transition-colors">
                      {exp.title.toUpperCase()}
                    </h4>
                    <p className="font-rajdhani text-neon-cyan/80 text-xl font-semibold mb-4">{exp.company}</p>
                    <p className="font-rajdhani text-lg text-muted-foreground leading-relaxed">{exp.description}</p>

                    <div className="mt-6 flex items-center gap-2 text-white/40 text-sm font-mono italic">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
