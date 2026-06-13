import Link from "next/link";

import { siteConfig } from "@/lib/site";

/** ForgeAI wordmark — Forge + ember AI */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`font-heading text-lg font-bold tracking-tight ${className ?? ""}`}>
      Forge<span className="text-ember">AI</span>
    </Link>
  );
}

export function BrandTagline() {
  return (
    <p className="text-sm text-muted-foreground">{siteConfig.tagline}</p>
  );
}
