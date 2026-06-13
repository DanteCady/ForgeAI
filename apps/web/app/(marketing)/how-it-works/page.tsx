import type { Metadata } from "next";

import { HowItWorksSection } from "@/components/marketing/sections/how-it-works-section";
import { PageHero } from "@/components/marketing/marketing-section";
import { SolutionSection } from "@/components/marketing/sections/solution-section";

export const metadata: Metadata = {
  title: "How it works",
  description: "Personalized roadmaps, project challenges, AI feedback, and a proof profile.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From path to proof in one system"
        description="Roadmap, projects, AI feedback, and proof profile — four layers that work together."
      />
      <SolutionSection />
      <HowItWorksSection />
    </>
  );
}
