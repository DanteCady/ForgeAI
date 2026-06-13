import type { ReactNode } from "react";

/** Consistent inner-page hero for marketing routes */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="section-padding border-b border-steel/15 bg-forge-grid bg-steel-noise">
      <div className="container-narrow px-4 sm:px-6 lg:px-8">
        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold tracking-wider text-[#e8a066] uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-heading text-balance max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <div className="ember-accent my-6" />
        <p className="max-w-2xl text-lg text-muted-foreground">{description}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

/** Section wrapper for landing page blocks */
export function MarketingSection({
  id,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`section-padding ${className ?? ""}`}>
      <div className="container-narrow px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-muted-foreground">{description}</p>
        ) : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
