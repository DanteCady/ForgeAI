import { ArrowRight } from "lucide-react";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@forgeai/ui";

import { siteConfig } from "@/lib/site";

/**
 * Phase 1B placeholder home — validates theme, fonts, and shared UI package.
 * Full marketing sections arrive in Phase 2.
 */
export default function HomePage() {
  return (
    <main className="bg-forge-grid bg-steel-noise relative min-h-screen">
      <div className="section-padding container-narrow flex min-h-screen flex-col justify-center">
        <p className="mb-4 text-xs font-semibold tracking-wider text-[#e8a066] uppercase">
          Proof-of-skill career platform
        </p>

        <h1 className="font-heading text-balance max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Your AI career{" "}
          <span className="text-ember">operating system.</span>
        </h1>

        <div className="ember-accent my-6" />

        <p className="max-w-2xl text-lg text-muted-foreground">{siteConfig.description}</p>

        <p className="mt-4 max-w-2xl text-sm text-steel">
          Resumes tell people where you worked. ForgeAI shows them what you can do.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button size="lg">
            Start building your path
            <ArrowRight className="ml-1" />
          </Button>
          <Button variant="outline" size="lg">
            View sample proof profile
          </Button>
        </div>

        <Card className="forge-border mt-16 max-w-xl border-steel/20 bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Phase 1B — UI foundation ready</CardTitle>
            <CardDescription>
              Next.js, Tailwind v4, shadcn/ui, and forge13-inspired tokens are wired.
              Marketing pages and app routes ship in Phase 2+.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <ul className="list-inside list-disc space-y-1">
              <li>Shared package: @forgeai/ui</li>
              <li>Dark default with light mode tokens scaffolded</li>
              <li>Ember brand: #c45c26</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
