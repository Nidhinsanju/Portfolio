import { client } from "./client";
import type {
  SanityProject,
  SanitySkill,
  SanityExperience,
  SanitySiteSettings,
  PortfolioData,
} from "@/types/sanity";

export async function getProjects(): Promise<SanityProject[]> {
  return client.fetch(
    `*[_type == "project"] | order(order asc) {
      _id, title, category, description,
      image { asset->{ url }, alt },
      tech, color, github, liveDemo, order
    }`
  );
}

export async function getSkills(): Promise<SanitySkill[]> {
  return client.fetch(
    `*[_type == "skill"] | order(category asc, order asc) {
      _id, name, level, category, order
    }`
  );
}

export async function getExperiences(): Promise<SanityExperience[]> {
  return client.fetch(
    `*[_type == "experience"] | order(order asc) {
      _id, title, company, location, period, description, order
    }`
  );
}

export async function getSiteSettings(): Promise<SanitySiteSettings | null> {
  return client.fetch(
    `*[_type == "siteSettings"][0] {
      _id, heroName, heroTagline, heroSubtitle,
      stats, resumeUrl, socialLinks
    }`
  );
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const [projects, skills, experiences, settings] = await Promise.all([
    getProjects(),
    getSkills(),
    getExperiences(),
    getSiteSettings(),
  ]);
  return { projects, skills, experiences, settings };
}
