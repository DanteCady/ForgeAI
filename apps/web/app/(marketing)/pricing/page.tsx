import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@forgeai/ui";

import { PageHero } from "@/components/marketing/marketing-section";
import { marketingCTA } from "@/lib/marketing/nav";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Free, Pro, and Mentor tiers — billing-ready placeholders for MVP.",
};

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["Personalized roadmap", "Starter project challenges", "Proof profile (basic)"],
  },
  {
    name: "Pro",
    price: "TBD",
    period: "per month",
    features: ["Full project library", "AI feedback on submissions", "Priority path tuning"],
    highlighted: true,
  },
  {
    name: "Mentor / Community",
    price: "TBD",
    period: "per cohort",
    features: ["Mentee dashboards", "Progress & blocker insights", "Program reporting"],
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Start free. Grow with proof."
        description="Placeholder tiers — payments not implemented in MVP. Built to add billing later."
      />
      <section className="section-padding">
        <div className="container-narrow grid gap-6 px-4 md:grid-cols-3 sm:px-6 lg:px-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`forge-border rounded-xl border p-6 ${
                tier.highlighted
                  ? "border-ember/40 bg-ember/5 ring-1 ring-ember/20"
                  : "border-steel/20 bg-card/80"
              }`}
            >
              <h2 className="font-heading text-xl font-semibold">{tier.name}</h2>
              <p className="font-heading mt-4 text-4xl font-bold">
                {tier.price}
                <span className="text-sm font-normal text-muted-foreground"> / {tier.period}</span>
              </p>
              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                {tier.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="container-narrow mt-10 px-4 text-center sm:px-6 lg:px-8">
          <Button size="lg" render={<Link href={marketingCTA.primary.href} />}>
            Start building your path
          </Button>
        </div>
      </section>
    </>
  );
}
