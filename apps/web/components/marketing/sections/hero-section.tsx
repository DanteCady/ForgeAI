import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@forgeai/ui";

import { marketingCTA } from "@/lib/marketing/nav";

export function HeroSection() {
  return (
    <section className="section-padding bg-forge-grid bg-steel-noise relative overflow-hidden">
      <div className="container-narrow px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold tracking-wider text-[#e8a066] uppercase">
          Proof-of-skill career platform
        </p>
        <h1 className="font-heading text-balance max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Your AI career{" "}
          <span className="text-ember">operating system.</span>
        </h1>
        <div className="ember-accent my-6" />
        <p className="max-w-2xl text-lg text-muted-foreground">
          ForgeAI helps you build a personalized path into tech, complete real-world
          projects, and prove what you can actually do.
        </p>
        <p className="mt-4 max-w-2xl text-sm text-steel">
          Resumes tell people where you worked. ForgeAI shows them what you can do.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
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
