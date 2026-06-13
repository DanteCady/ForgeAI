import type { Metadata } from "next";

import { PageHero } from "@/components/marketing/marketing-section";

export const metadata: Metadata = {
  title: "About",
  description: "Why ForgeAI exists — proof-of-skill infrastructure for nontraditional tech workers.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ForgeAI"
        title="People should prove what they can do"
        description="ForgeAI is a career operating system for help desk workers, bootcamp grads, career switchers, and workforce program alumni — not another resume builder."
      />
      <section className="section-padding">
        <div className="container-narrow max-w-3xl space-y-4 px-4 text-muted-foreground sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground">Our belief</h2>
          <p>
            LinkedIn shows where you worked. ForgeAI shows what you can actually do —
            through projects, rubrics, and a public proof profile.
          </p>
          <p>
            We built ForgeAI for people without traditional access: those moving from
            entry-level IT into $80K–$150K+ technical roles who need a clear path and
            evidence, not another course catalog.
          </p>
        </div>
      </section>
    </>
  );
}
