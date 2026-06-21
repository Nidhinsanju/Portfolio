"use client";

import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import type { SanitySkill } from "@/types/sanity";

// Fallback data shown before Sanity is populated
const FALLBACK_SKILLS: SanitySkill[] = [
  { _id: "1", name: "React.js", level: 90, category: "frontend", order: 1 },
  { _id: "2", name: "TypeScript", level: 75, category: "frontend", order: 2 },
  { _id: "3", name: "JavaScript", level: 90, category: "frontend", order: 3 },
  { _id: "4", name: "HTML5 / CSS3", level: 95, category: "frontend", order: 4 },
  { _id: "5", name: "Tailwind CSS", level: 85, category: "frontend", order: 5 },
  { _id: "6", name: "Node.js", level: 85, category: "backend", order: 1 },
  { _id: "7", name: "Express.js", level: 85, category: "backend", order: 2 },
  { _id: "8", name: "MongoDB", level: 80, category: "backend", order: 3 },
  { _id: "9", name: "REST APIs", level: 85, category: "backend", order: 4 },
  { _id: "10", name: "Sanity CMS", level: 70, category: "backend", order: 5 },
  { _id: "11", name: "Git / GitHub", level: 85, category: "tools", order: 1 },
  { _id: "12", name: "Redux Toolkit", level: 75, category: "tools", order: 2 },
  { _id: "13", name: "VS Code", level: 90, category: "tools", order: 3 },
  { _id: "14", name: "Recoil", level: 65, category: "tools", order: 4 },
  { _id: "15", name: "Postman", level: 80, category: "tools", order: 5 },
];

const TECH_TAGS = [
  "Next.js", "Redux Toolkit", "GSAP", "Framer Motion", "Three.js",
  "React Query", "Tailwind", "Prisma", "Docker", "AWS", "PostgreSQL", "Redis",
];

function SkillBar({ name, level, colorClass }: { name: string; level: number; colorClass: string }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="font-rajdhani text-sm md:text-base text-foreground group-hover:text-neon-cyan transition-colors">
          {name}
        </span>
        <span className="font-mono text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-1 bg-muted/30 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${colorClass} transition-all duration-1000`} style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}

function SkillCard({
  title, skills, bgColor, textColor,
}: {
  title: string;
  skills: SanitySkill[];
  bgColor: string;
  textColor: string;
}) {
  return (
    <Reveal variant="slide-up" className="h-full">
      <div className="glass rounded-[2rem] p-6 md:p-8 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden h-full">
        <div className={`absolute top-0 right-0 w-32 h-32 blur-[100px] -z-10 opacity-20 ${bgColor}`} />
        <h3 className={`font-orbitron text-xl md:text-2xl font-black mb-8 tracking-tighter ${textColor}`}>{title}</h3>
        <div className="space-y-6">
          {skills.map((s) => (
            <SkillBar key={s._id} name={s.name} level={s.level} colorClass={bgColor} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function SkillsSection({ skills: rawSkills }: { skills: SanitySkill[] }) {
  const skills = rawSkills.length ? rawSkills : FALLBACK_SKILLS;
  const frontend = skills.filter((s) => s.category === "frontend");
  const backend  = skills.filter((s) => s.category === "backend");
  const tools    = skills.filter((s) => s.category === "tools");

  return (
    <section id="skills" className="relative py-20 md:py-32 px-6 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal variant="slide-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
            <div className="max-w-2xl">
              <p className="font-mono text-neon-cyan text-xs mb-3 md:mb-4 tracking-[0.4em] uppercase opacity-70">
                Professional Stack
              </p>
              <h2 className="font-orbitron text-4xl sm:text-5xl md:text-7xl font-black mb-5 md:mb-6 tracking-tighter leading-none">
                CORE <span className="text-gradient">CAPABILITIES</span>
              </h2>
            </div>
            <p className="font-rajdhani text-lg md:text-xl text-muted-foreground max-w-sm">
              Building scalable applications with the most modern and efficient web technologies.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard title="FRONTEND" skills={frontend} bgColor="bg-neon-cyan"   textColor="text-neon-cyan" />
          <SkillCard title="BACKEND"  skills={backend}  bgColor="bg-neon-purple" textColor="text-neon-purple" />
          <SkillCard title="WORKFLOW" skills={tools}    bgColor="bg-neon-pink"   textColor="text-neon-pink" />
        </div>

        <div className="mt-32 pt-16 border-t border-white/5">
          <Reveal variant="slide-up">
            <div className="text-center mb-12">
              <p className="font-mono text-neon-cyan text-xs mb-2 tracking-[0.4em] uppercase opacity-50">Extended</p>
              <h3 className="font-orbitron text-2xl md:text-3xl font-black tracking-tighter">
                TECH <span className="text-gradient">STACK</span>
              </h3>
            </div>
          </Reveal>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
            {TECH_TAGS.map((tech, i) => (
              <Reveal key={tech} delay={0.05 * i} variant="scale">
                <Magnetic>
                  <div className="px-5 py-2.5 md:px-7 md:py-3 glass rounded-full border border-white/5 hover:border-neon-cyan/50 hover:bg-neon-cyan/5 transition-all duration-300 group cursor-pointer">
                    <span className="font-mono text-[10px] md:text-xs text-white/40 group-hover:text-white transition-colors">
                      {tech}
                    </span>
                  </div>
                </Magnetic>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
