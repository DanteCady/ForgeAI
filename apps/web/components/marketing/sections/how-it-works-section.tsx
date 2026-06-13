import { MarketingSection } from "@/components/marketing/marketing-section";

const steps = [
  { step: "01", title: "Choose your path", body: "Tell us where you are and where you're going — blockers included." },
  { step: "02", title: "Get a personalized roadmap", body: "Template + tuning — not a cookie-cutter syllabus." },
  { step: "03", title: "Complete project challenges", body: "Build real deliverables with clear rubrics." },
  { step: "04", title: "Publish your proof profile", body: "Share evidence of what you can do — not just where you worked." },
];

export function HowItWorksSection() {
  return (
    <MarketingSection
      id="how-it-works"
      title="How ForgeAI works"
      description="From first login to shareable proof — a loop designed for nontraditional tech workers."
    >
      <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((item) => (
          <li key={item.step} className="relative pl-4">
            <span className="font-heading text-3xl font-bold text-ember/40">{item.step}</span>
            <h3 className="font-heading mt-2 font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ol>
    </MarketingSection>
  );
}
