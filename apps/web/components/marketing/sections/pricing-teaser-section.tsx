import Link from "next/link";

import { Button } from "@forgeai/ui";

import { MarketingSection } from "@/components/marketing/marketing-section";

const tiers = [
  { name: "Free", price: "$0", note: "Roadmap + starter projects" },
  { name: "Pro", price: "Soon", note: "Full project library + AI feedback" },
  { name: "Mentor", price: "Soon", note: "Cohort dashboards & mentee insights" },
];

export function PricingTeaserSection() {
  return (
    <MarketingSection
      id="pricing"
      title="Simple pricing direction"
      description="Billing-ready placeholders — no payments in MVP."
      className="bg-card/30"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className="forge-border rounded-xl border border-steel/20 bg-background p-6"
          >
            <p className="font-heading text-lg font-semibold">{tier.name}</p>
            <p className="font-heading mt-2 text-3xl font-bold text-ember">{tier.price}</p>
            <p className="mt-2 text-sm text-muted-foreground">{tier.note}</p>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <Button variant="outline" render={<Link href="/pricing" />}>
          View pricing details
        </Button>
      </div>
    </MarketingSection>
  );
}
