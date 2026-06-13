import Link from "next/link";

import { Button } from "@forgeai/ui";

import { MarketingSection } from "@/components/marketing/marketing-section";
import { marketingProjects } from "@/lib/marketing/projects";

export function ProjectsSection() {
  return (
    <MarketingSection
      id="projects"
      title="Proof-of-skill projects"
      description="Every challenge produces evidence for your proof profile — not a line on a resume."
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {marketingProjects.slice(0, 4).map((project) => (
          <li
            key={project.title}
            className="forge-border flex flex-col justify-between rounded-lg border border-steel/20 bg-card/80 p-5"
          >
            <div>
              <p className="text-xs font-medium text-[#e8a066]">{project.difficulty}</p>
              <h3 className="font-heading mt-1 font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{project.path}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button variant="outline" render={<Link href="/projects" />}>
          Browse project challenges
        </Button>
      </div>
    </MarketingSection>
  );
}
