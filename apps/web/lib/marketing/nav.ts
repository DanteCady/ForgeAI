/** Primary marketing navigation — top header links */
export const marketingNav = [
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/career-paths", label: "Career paths" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

export const marketingCTA = {
  primary: { href: "/app/onboarding", label: "Start building your path" },
  secondary: { href: "/app/proof-profile", label: "View sample proof profile" },
} as const;
