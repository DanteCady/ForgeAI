import { MarketingSection } from "@/components/marketing/marketing-section";

export function MentorSection() {
  return (
    <MarketingSection
      id="mentors"
      title="Built for mentors and programs"
      description="Year Up alumni, workforce programs, and volunteer mentors — see progress, blockers, and next actions."
      className="bg-card/30"
    >
      <div className="forge-border grid gap-6 rounded-xl border border-steel/20 bg-background p-8 md:grid-cols-3">
        {[
          { label: "Mentee progress", value: "Roadmap & project status at a glance" },
          { label: "Blockers surfaced", value: "Onboarding captures what's in the way" },
          { label: "Proof they can share", value: "Profiles mentees can send to employers" },
        ].map((item) => (
          <div key={item.label}>
            <p className="text-xs font-semibold tracking-wider text-[#e8a066] uppercase">
              {item.label}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </MarketingSection>
  );
}
