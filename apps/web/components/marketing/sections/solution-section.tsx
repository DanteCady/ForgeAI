import { MarketingSection } from "@/components/marketing/marketing-section";

const pillars = [
  {
    label: "Proof profile",
    role: "Core asset",
    detail: "Public evidence of projects, skills, and progress — your shareable career proof.",
  },
  {
    label: "Roadmap",
    role: "The path",
    detail: "Personalized stages and tasks tuned to your background, blockers, and goals.",
  },
  {
    label: "Projects",
    role: "The evidence",
    detail: "Real-world challenges with rubrics — not generic homework.",
  },
  {
    label: "AI layer",
    role: "Personalization",
    detail: "Guided feedback and path tuning — not a generic chatbot.",
  },
];

export function SolutionSection() {
  return (
    <MarketingSection
      id="solution"
      title="A career operating system — not a resume builder"
      description="Four layers work together so you know what to do next and can prove you did it."
      className="bg-card/30"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((item) => (
          <div
            key={item.label}
            className="forge-border rounded-xl border border-steel/20 bg-background p-6"
          >
            <p className="text-xs font-semibold tracking-wider text-[#e8a066] uppercase">
              {item.role}
            </p>
            <h3 className="font-heading mt-2 text-lg font-semibold">{item.label}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>
    </MarketingSection>
  );
}
