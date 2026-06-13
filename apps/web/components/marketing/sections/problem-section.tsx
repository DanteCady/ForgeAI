import { MarketingSection } from "@/components/marketing/marketing-section";
import { Card, CardContent, CardHeader, CardTitle } from "@forgeai/ui";

const problems = [
  {
    title: "Resumes aren't proof",
    body: "Employers see job titles, not capability. Nontraditional workers get filtered out before the conversation starts.",
  },
  {
    title: "Courses aren't evidence",
    body: "Watching videos doesn't show you can deploy, troubleshoot, or deliver under real constraints.",
  },
  {
    title: "No clear path forward",
    body: "Help desk to cloud, bootcamp to engineer — without a roadmap, every next step feels like a guess.",
  },
];

export function ProblemSection() {
  return (
    <MarketingSection
      id="problem"
      title="Why resumes aren't enough"
      description="ForgeAI is built for people who are ready to prove skills — not just list them."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {problems.map((item) => (
          <Card key={item.title} className="forge-border border-steel/20 bg-card/80">
            <CardHeader>
              <CardTitle className="text-base">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{item.body}</CardContent>
          </Card>
        ))}
      </div>
    </MarketingSection>
  );
}
