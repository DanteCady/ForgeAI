import Link from "next/link";

import { Button } from "@forgeai/ui";

/** Placeholder — proof profile ships Phase 7 */
export default function ProofProfilePlaceholderPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-xs font-semibold tracking-wider text-[#e8a066] uppercase">Sample profile</p>
      <h1 className="font-heading text-2xl font-bold">Proof profile — Phase 7</h1>
      <p className="max-w-md text-muted-foreground">
        Your public proof-of-skill profile is ForgeAI&apos;s core asset. The full experience
        ships in Phase 7.
      </p>
      <Button variant="outline" render={<Link href="/" />}>
        Back to home
      </Button>
    </main>
  );
}
