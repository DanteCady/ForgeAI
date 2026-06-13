import Link from "next/link";

import { Button } from "@forgeai/ui";

import { MarketingSection } from "@/components/marketing/marketing-section";
import { marketingCareerPaths } from "@/lib/marketing/career-paths";

export function CareerPathsSection() {
  const preview = marketingCareerPaths.slice(0, 6);

  return (
    <MarketingSection
      id="career-paths"
      title="Career paths built for real transitions"
      description="From help desk to cloud. From bootcamp to engineer. Paths tuned to your starting point."
      className="bg-card/30"
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((path) => (
          <li
            key={path.slug}
            className="forge-border rounded-lg border border-steel/20 bg-background p-5"
          >
            <h3 className="font-heading text-sm font-semibold">{path.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{path.summary}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button variant="outline" render={<Link href="/career-paths" />}>
          Explore all career paths
        </Button>
      </div>
    </MarketingSection>
  );
}
