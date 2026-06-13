import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@forgeai/ui";

import { marketingCTA } from "@/lib/marketing/nav";

export function FinalCTASection() {
  return (
    <section className="section-padding border-t border-steel/15 bg-forge-grid">
      <div className="container-narrow px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-balance text-3xl font-bold sm:text-4xl">
          Stop guessing. Start proving.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Build your path, complete real projects, and share a proof profile that shows
          what you can do.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" render={<Link href={marketingCTA.primary.href} />}>
            {marketingCTA.primary.label}
            <ArrowRight className="ml-1" />
          </Button>
          <Button variant="outline" size="lg" render={<Link href={marketingCTA.secondary.href} />}>
            {marketingCTA.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
