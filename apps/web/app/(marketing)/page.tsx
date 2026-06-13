import type { Metadata } from "next";

import { CareerPathsSection } from "@/components/marketing/sections/career-paths-section";
import { FinalCTASection } from "@/components/marketing/sections/final-cta-section";
import { HeroSection } from "@/components/marketing/sections/hero-section";
import { HowItWorksSection } from "@/components/marketing/sections/how-it-works-section";
import { MentorSection } from "@/components/marketing/sections/mentor-section";
import { PricingTeaserSection } from "@/components/marketing/sections/pricing-teaser-section";
import { ProblemSection } from "@/components/marketing/sections/problem-section";
import { ProjectsSection } from "@/components/marketing/sections/projects-section";
import { SolutionSection } from "@/components/marketing/sections/solution-section";
import { TestimonialsSection } from "@/components/marketing/sections/testimonials-section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Your AI career operating system",
  description: siteConfig.description,
};

/** ForgeAI landing page — full marketing narrative */
export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <CareerPathsSection />
      <ProjectsSection />
      <MentorSection />
      <TestimonialsSection />
      <PricingTeaserSection />
      <FinalCTASection />
    </>
  );
}
