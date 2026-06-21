import { getPortfolioData } from "@/sanity/queries";
import MainContent from "@/components/MainContent";

// Revalidate every 60 seconds (ISR)
export const revalidate = 60;

export default async function Home() {
  // Falls back gracefully when Sanity is not configured yet
  let data;
  try {
    data = await getPortfolioData();
  } catch {
    data = {
      projects: [],
      skills: [],
      experiences: [],
      settings: null,
    };
  }

  return <MainContent data={data} />;
}
