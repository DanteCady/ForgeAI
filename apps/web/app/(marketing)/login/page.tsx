import Link from "next/link";

import { Button } from "@forgeai/ui";

/** Placeholder — Better Auth login ships Phase 3B */
export default function LoginPlaceholderPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-heading text-2xl font-bold">Log in — Phase 3B</h1>
      <p className="max-w-md text-muted-foreground">
        Auth integration is deferred while we build the UI. Better Auth scaffold from Phase
        1C will wire up here later.
      </p>
      <Button variant="outline" render={<Link href="/" />}>
        Back to home
      </Button>
    </main>
  );
}
