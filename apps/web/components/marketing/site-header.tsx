import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@forgeai/ui";

import { BrandLogo } from "@/components/marketing/brand-logo";
import { marketingCTA, marketingNav } from "@/lib/marketing/nav";

/** Marketing top navigation — desktop links + mobile menu trigger */
export function SiteHeader() {
  return (
    <header className="forge-border sticky top-0 z-50 border-b border-steel/20 bg-background/80 backdrop-blur-md">
      <div className="container-narrow flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {marketingNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" render={<Link href="/login" />}>
            Log in
          </Button>
          <Button size="sm" render={<Link href={marketingCTA.primary.href} />}>
            Get started
          </Button>
        </div>

        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu />
        </Button>
      </div>
    </header>
  );
}
