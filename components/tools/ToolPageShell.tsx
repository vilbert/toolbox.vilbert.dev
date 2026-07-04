import Link from "next/link";
import { IconChevronLeft } from "@tabler/icons-react";

interface ToolPageShellProps {
  slug: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function ToolPageShell({ slug, title, description, children }: ToolPageShellProps) {
  return (
    <main className="flex flex-col">
      <div className="bg-[var(--frame-bg)] border-b border-[var(--border)] px-6 md:px-7 py-6 md:py-6">
        <div className="flex items-center gap-2 font-mono text-[13px] text-[var(--text-mute)] mb-3">
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-[var(--text-3)] transition-colors"
          >
            <IconChevronLeft size={14} />
            tools
          </Link>
          <span>/</span>
          <span className="text-[var(--text-3)]">{slug}</span>
        </div>
        <h1 className="text-[#211d16] font-semibold text-[24px] tracking-[-0.5px]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-[14.5px] text-[var(--text-2)]">
            {description}
          </p>
        )}
      </div>
      <div className="bg-[var(--page-bg)]">
        {children}
      </div>
    </main>
  );
}
