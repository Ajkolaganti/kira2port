export default function CTA() {
  return (
    <section className="bg-paper py-[var(--space-7)]">
      <div className="mx-auto flex max-w-[var(--content-max)] flex-col items-center px-[var(--space-3)] text-center">
        <h2 className="max-w-2xl font-display text-2xl leading-tight md:text-3xl">
          Open to backend, integration, and microservices roles.
        </h2>
        <p className="mt-[var(--space-3)] max-w-xl font-body text-base leading-relaxed text-ink-muted">
          Remote or hybrid, regulated environments welcome. The fastest way
          to reach me is email — I read everything.
        </p>

        <a
          href="mailto:kira@example.com"
          className="mt-[var(--space-5)] inline-block px-[var(--space-4)] py-[var(--space-2)] font-body text-sm uppercase tracking-[0.2em] text-ink transition-colors hover:bg-rust hover:text-paper"
          style={{ border: "var(--border-rust)", borderRadius: "var(--radius-sm)" }}
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
