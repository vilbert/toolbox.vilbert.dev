import { Metadata } from "next";
import { changelog } from "@/lib/changelog";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Version history of toolbox.vilbert.dev",
};

export default function ChangelogPage() {
  return (
    <div>
      <section
        className="bg-[var(--hero-bg)] border-b border-[var(--border)] p-6 md:p-14"
        style={{
          backgroundImage:
            "linear-gradient(var(--border-faint) 1px, transparent 1px), linear-gradient(90deg, var(--border-faint) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      >
        <div className="max-w-[600px]">
          <h1 className="text-[32px] md:text-[42px] font-semibold leading-[1.1] tracking-[-1px] text-[var(--text-1)] mb-4">
            Changelog
          </h1>
          <p className="text-[15px] leading-[1.65] text-[var(--text-2)]">
            A record of significant changes, improvements, and milestones for
            toolbox.vilbert.dev, starting from the initial release through the
            latest updates.
          </p>
        </div>
      </section>

      {changelog.map((entry) => (
        <section
          key={entry.version}
          className="grid grid-cols-1 md:grid-cols-[200px_1fr] border-b border-[var(--border-soft)] last:border-b-0"
        >
          <div className="p-5 md:p-9 border-b md:border-b-0 md:border-r border-[var(--border-soft)]">
            <div className="text-[19px] font-semibold tracking-[-0.3px] text-[var(--text-1)] font-mono">
              v{entry.version}
            </div>
            <div className="mt-1.5 font-mono text-[11px] text-[var(--text-3)]">
              {entry.date}
            </div>
          </div>
          <div className="p-5 md:p-9">
            <ul className="space-y-1.5">
              {entry.changes.map((change, cidx) => (
                <li
                  key={cidx}
                  className="text-[14.5px] leading-[1.55] text-[var(--text-2)] flex items-baseline gap-3"
                >
                  <span className="text-[var(--text-mute)] shrink-0 font-mono text-[11px]">
                    +
                  </span>
                  {change}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
