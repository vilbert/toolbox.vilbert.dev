interface ControlGroupProps {
  label: string;
  children: React.ReactNode;
  vertical?: boolean;
}

export function ControlGroup({ label, children, vertical = false }: ControlGroupProps) {
  return (
    <div className={vertical ? "flex flex-col gap-1.5" : "flex items-center gap-x-4 gap-y-2 flex-wrap"}>
      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-mute)] shrink-0 w-[68px]">
        {label}
      </span>
      {children}
    </div>
  );
}
