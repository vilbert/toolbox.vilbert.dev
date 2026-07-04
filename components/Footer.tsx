import Link from "next/link";

export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-2 p-4 md:p-[18px_28px] bg-[var(--footer-bg)] text-[var(--text-3)] font-mono text-[11px]">
      <div>© 2026 Vilbert Gunawan</div>
      <Link
        href="/changelog"
        className="hover:text-[var(--text-2)] transition-colors"
      >
        toolbox V1.0.0 — Changelog
      </Link>
    </footer>
  );
}
