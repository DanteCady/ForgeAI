import Link from "next/link";

import { Button } from "@forgeai/ui";

/** Placeholder — full onboarding ships Phase 4; auth wiring Phase 3B */
export default function OnboardingPlaceholderPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-xs font-semibold tracking-wider text-[#e8a066] uppercase">Coming soon</p>
      <h1 className="font-heading text-2xl font-bold">Onboarding — Phase 4</h1>
      <p className="max-w-md text-muted-foreground">
        Rich onboarding and path generation are next. Auth integration is deferred — mock
        session will power the app UI first.
      </p>
      <Button variant="outline" render={<Link href="/" />}>
        Back to home
      </Button>
    </main>
  );
}
