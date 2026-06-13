import Link from "next/link";

import { BrandLogo, BrandTagline } from "@/components/marketing/brand-logo";
import { marketingNav } from "@/lib/marketing/nav";
import { siteConfig } from "@/lib/site";

/** Marketing site footer */
export function SiteFooter() {
  return (
    <footer className="forge-border border-t border-steel/20 bg-card/50">
      <div className="section-padding container-narrow grid gap-10 px-4 sm:px-6 lg:px-8 md:grid-cols-3">
        <div className="space-y-3">
          <BrandLogo />
          <BrandTagline />
          <p className="max-w-xs text-sm text-muted-foreground">{siteConfig.description}</p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-wider text-[#e8a066] uppercase">
            Explore
          </p>
          <ul className="space-y-2">
            {marketingNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-wider text-[#e8a066] uppercase">
            Product
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Proof profile — your core asset</li>
            <li>Roadmap — your path</li>
            <li>Projects — your evidence</li>
            <li>AI — personalization & feedback</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-steel/15 py-6 text-center text-xs text-steel">
        © {new Date().getFullYear()} {siteConfig.name}. Proof-of-skill career platform.
      </div>
    </footer>
  );
}
