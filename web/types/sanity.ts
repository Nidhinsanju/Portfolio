export interface SanityProject {
  _id: string;
  title: string;
  category: string;
  description: string;
  image: {
    asset: { url: string };
    alt?: string;
  };
  tech: string[];
  color: string;
  github?: string;
  liveDemo?: string;
  order: number;
}

export interface SanitySkill {
  _id: string;
  name: string;
  level: number;
  category: "frontend" | "backend" | "tools";
  order: number;
}

export interface SanityExperience {
  _id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  order: number;
}

export interface SanitySiteSettings {
  _id: string;
  heroName: string;
  heroTagline: string;
  heroSubtitle: string;
  stats: Array<{ value: string; label: string }>;
  resumeUrl?: string;
  socialLinks: Array<{
    platform: string;
    value: string;
    href: string;
    color: string;
  }>;
}

export interface PortfolioData {
  projects: SanityProject[];
  skills: SanitySkill[];
  experiences: SanityExperience[];
  settings: SanitySiteSettings | null;
}
