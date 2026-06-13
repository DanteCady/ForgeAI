import type { Metadata } from "next";

import { PageHero } from "@/components/marketing/marketing-section";
import { marketingCareerPaths } from "@/lib/marketing/career-paths";

export const metadata: Metadata = {
  title: "Career paths",
  description: "Target roles and transition paths for nontraditional tech workers.",
};

export default function CareerPathsPage() {
  return (
    <>
      <PageHero
        eyebrow="Career paths"
        title="Paths tuned to where you start"
        description="Each path includes a personalized roadmap and project challenges — not a generic syllabus."
      />
      <section className="section-padding">
        <div className="container-narrow grid gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3 sm:px-6 lg:px-8">
          {marketingCareerPaths.map((path) => (
            <article
              key={path.slug}
              className="forge-border rounded-xl border border-steel/20 bg-card/80 p-6"
            >
              <h2 className="font-heading font-semibold">{path.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{path.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
