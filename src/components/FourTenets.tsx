const tenets = [
  {
    number: "01",
    title: "Build for the audit, not the demo",
    body:
      "Code that survives a Fortify scan and a production incident review is worth more than code that looks good in a sprint demo. Security and logging aren't an afterthought — they're part of the design.",
  },
  {
    number: "02",
    title: "Decommission what you don't need",
    body:
      "Every server, dependency, and endpoint left running is a future liability. Part of the job is noticing what's no longer load-bearing and removing it before someone else has to.",
  },
  {
    number: "03",
    title: "Tests are the rollback plan",
    body:
      "In a regulated environment, rollback isn't always an option. JUnit, Mockito, and integration suites aren't bureaucracy — they're the thing that lets a release ship with confidence.",
  },
  {
    number: "04",
    title: "Agile is a rhythm, not a ritual",
    body:
      "Standups, sprint planning, and retros work when they change what happens next. Otherwise they're just meetings — and I'd rather be writing the service.",
  },
];

export default function FourTenets() {
  return (
    <section className="bg-ink py-[var(--space-7)] text-paper">
      <div className="mx-auto max-w-[var(--content-max)] px-[var(--space-3)]">
        <h2 className="mb-[var(--space-5)] font-display text-2xl leading-tight">
          How the Work Gets Done
        </h2>

        <div className="grid grid-cols-1 gap-[var(--space-4)] md:grid-cols-2 md:gap-x-[var(--space-5)] md:gap-y-[var(--space-5)]">
          {tenets.map((tenet) => (
            <div
              key={tenet.number}
              className="flex flex-col gap-[var(--space-2)] pt-[var(--space-3)]"
              style={{ borderTop: "var(--border-hairline-paper)" }}
            >
              <span className="font-display text-sm text-rust">
                {tenet.number}
              </span>
              <h3 className="font-display text-xl leading-tight md:text-2xl">
                {tenet.title}
              </h3>
              <p className="max-w-prose font-body text-base leading-relaxed text-paper-dim">
                {tenet.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
