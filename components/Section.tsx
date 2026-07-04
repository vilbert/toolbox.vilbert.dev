interface SectionProps {
  id?: string;
  label: string;
  children: React.ReactNode;
}

export function Section({ id, label, children }: SectionProps) {
  return (
    <section
      id={id}
      className="grid grid-cols-1 md:grid-cols-[200px_1fr] border-b border-[var(--border)]"
    >
      <div className="font-mono text-[13px] tracking-[1px] text-[var(--text-mute)] px-5 py-4 md:p-9 border-b md:border-b-0 md:border-r border-[var(--border-soft)]">
        {label}
      </div>
      <div>{children}</div>
    </section>
  );
}
