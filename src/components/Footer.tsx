export default function Footer() {
  return (
    <footer
      className="bg-paper py-[var(--space-4)]"
      style={{ borderTop: "var(--border-hairline)" }}
    >
      <div className="mx-auto flex max-w-[var(--content-max)] flex-col items-center gap-[var(--space-2)] px-[var(--space-3)] text-center md:flex-row md:justify-between md:text-left">
        <p className="font-display text-lg leading-tight">Kira</p>

        <nav className="flex gap-[var(--space-3)] font-body text-sm uppercase tracking-[0.15em] text-ink-muted">
          <a href="#work" className="transition-colors hover:text-rust">
            Work
          </a>
          <a
            href="mailto:kira@example.com"
            className="transition-colors hover:text-rust"
          >
            Email
          </a>
          <a
            href="https://github.com"
            className="transition-colors hover:text-rust"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            className="transition-colors hover:text-rust"
          >
            LinkedIn
          </a>
        </nav>

        <p className="font-body text-xs text-ink-muted">
          © 2026 Kira. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
