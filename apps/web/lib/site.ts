/** ForgeAI marketing and app site configuration */
export const siteConfig = {
  name: "ForgeAI",
  tagline: "Build your path. Prove your skills. Grow your career.",
  description:
    "ForgeAI helps you build a personalized path into tech, complete real-world projects, and prove what you can actually do.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
} as const;
