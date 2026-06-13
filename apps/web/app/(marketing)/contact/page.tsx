import type { Metadata } from "next";

import { PageHero } from "@/components/marketing/marketing-section";
import { Card, CardContent, CardHeader, CardTitle } from "@forgeai/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the ForgeAI team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your path"
        description="Questions about ForgeAI, workforce partnerships, or mentoring programs."
      />
      <section className="section-padding">
        <div className="container-narrow max-w-xl px-4 sm:px-6 lg:px-8">
          <Card className="forge-border border-steel/20">
            <CardHeader>
              <CardTitle>Contact form — coming soon</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>MVP uses a placeholder contact page. Email integration ships in a later phase.</p>
              <p>
                For now, explore career paths or start your roadmap from the home page.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
