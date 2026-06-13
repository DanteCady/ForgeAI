import type { Metadata } from "next";

import { PageHero } from "@/components/marketing/marketing-section";
import { marketingProjects } from "@/lib/marketing/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Real-world proof-of-skill challenges with rubrics and evidence.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project challenges"
        title="Build evidence, not bullet points"
        description="Every challenge ties to a career path and feeds your proof profile."
      />
      <section className="section-padding bg-card/30">
        <div className="container-narrow grid gap-4 px-4 md:grid-cols-2 sm:px-6 lg:px-8">
          {marketingProjects.map((project) => (
            <article
              key={project.title}
              className="forge-border rounded-xl border border-steel/20 bg-background p-6"
            >
              <p className="text-xs font-semibold text-[#e8a066]">{project.difficulty}</p>
              <h2 className="font-heading mt-2 font-semibold">{project.title}</h2>
              <p className="mt-2 text-sm text-steel">{project.path}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
