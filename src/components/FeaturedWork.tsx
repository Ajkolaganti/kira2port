const projects = [
  {
    number: "01",
    title: "Cutting the Server Bill",
    meta: "Verizon — 2021–Present",
    body:
      "Audited a sprawling fleet of integration servers, identified which ones nothing depended on anymore, and decommissioned them — a quiet change that reduced infrastructure spend without touching a single SLA. Paired with a Kubernetes and Helm rollout that made the remaining deployments repeatable and auditable.",
    grid: "md:col-span-7 md:col-start-1",
    titleSize: "text-3xl md:text-4xl",
  },
  {
    number: "02",
    title: "Masking Sensitive Data at Scale",
    meta: "Equifax / Infosys — 2020",
    body:
      "Built the data masking layer for systems handling consumer credit data, using Java 8 streams and lambdas to keep the transformation pipeline fast and readable. Closed out a backlog of Fortify and OWASP findings along the way.",
    grid: "md:col-span-5 md:col-start-8 md:mt-[var(--space-6)]",
    titleSize: "text-2xl md:text-3xl",
  },
  {
    number: "03",
    title: "Premiums, Recalculated",
    meta: "Nationwide — 2020–2021",
    body:
      "Rebuilt the premium calculation service for a major insurance product on Spring Boot and Spring MVC, deployed on GCP. The kind of project where a rounding error costs real money — so it got tested like one.",
    grid: "md:col-span-5 md:col-start-1 md:mt-[var(--space-6)]",
    titleSize: "text-2xl md:text-3xl",
  },
  {
    number: "04",
    title: "Standards, Not Heroics",
    meta: "United Health Group / Geico — 2016–2018",
    body:
      "Took MVC services from Struts to Spring MVC and JSF, layering in Spring Batch for scheduled jobs and a Selenium suite that caught regressions before they shipped. Ran the work in two-week sprints, with retros that actually changed the next sprint.",
    grid: "md:col-span-7 md:col-start-6",
    titleSize: "text-3xl md:text-4xl",
  },
];

export default function FeaturedWork() {
  return (
    <section
      id="work"
      className="mx-auto max-w-[var(--content-max)] px-[var(--space-3)] py-[var(--space-7)]"
    >
      <div className="mb-[var(--space-5)] flex items-end justify-between border-b border-ink/10 pb-[var(--space-2)]">
        <h2 className="font-display text-2xl leading-tight">Selected Work</h2>
        <p className="hidden font-body text-sm text-ink-muted md:block">
          Nine years, six companies, one constant.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-4)] md:grid-cols-12 md:gap-x-[var(--space-3)] md:gap-y-[var(--space-5)]">
        {projects.map((project) => (
          <article
            key={project.number}
            className={`flex flex-col gap-[var(--space-2)] border-t border-ink/10 pt-[var(--space-3)] ${project.grid}`}
          >
            <span className="font-display text-sm text-rust">
              {project.number}
            </span>
            <h3 className={`font-display leading-tight ${project.titleSize}`}>
              {project.title}
            </h3>
            <p className="font-body text-xs uppercase tracking-[0.15em] text-ink-muted">
              {project.meta}
            </p>
            <p className="max-w-prose font-body text-base leading-relaxed text-ink-muted">
              {project.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
