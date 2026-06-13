import { MarketingSection } from "@/components/marketing/marketing-section";
import { Card, CardContent } from "@forgeai/ui";

const quotes = [
  {
    quote: "I finally had something to send besides my resume — a profile that showed my migration plan and ticket analysis project.",
    role: "Help desk → cloud transition",
  },
  {
    quote: "The roadmap told me what to do each week. The project gave me proof I could talk about in interviews.",
    role: "Bootcamp graduate",
  },
];

/** Placeholder testimonials — real stories post-launch */
export function TestimonialsSection() {
  return (
    <MarketingSection
      id="testimonials"
      title="Built for people proving a new path"
      description="Placeholder voices — representative of the nontraditional workers ForgeAI serves."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {quotes.map((item) => (
          <Card key={item.role} className="forge-border border-steel/20 bg-card/80">
            <CardContent className="pt-6">
              <p className="text-sm leading-relaxed text-foreground">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-4 text-xs text-steel uppercase tracking-wide">{item.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </MarketingSection>
  );
}
