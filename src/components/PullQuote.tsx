export default function PullQuote() {
  return (
    <section className="bg-paper-dim py-[var(--space-7)]">
      <div className="mx-auto max-w-[var(--content-max)] px-[var(--space-3)]">
        <blockquote className="mx-auto max-w-3xl text-center">
          <p className="font-display text-2xl italic leading-tight text-ink md:text-3xl">
            &ldquo;I&rsquo;m usually the one asking whether we still need that
            server.&rdquo;
          </p>
          <footer className="mt-[var(--space-3)] font-body text-sm uppercase tracking-[0.2em] text-ink-muted">
            Kira — on nine years of enterprise Java
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
