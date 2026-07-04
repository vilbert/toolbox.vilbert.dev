interface StatChipProps {
  original: number;
  result: number;
  removed?: number;
  added?: number;
}

export function StatChip({ original, result, removed, added }: StatChipProps) {
  const parts: string[] = [];

  if (removed !== undefined) {
    parts.push(`-${removed}`);
  }
  if (added !== undefined) {
    parts.push(`+${added}`);
  }

  const suffix = parts.length > 0 ? ` (${parts.join(", ")})` : "";

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--text-2)] bg-[var(--glass-pill)] px-3 py-1 rounded-[20px] border border-[var(--border-mute)]">
      <span className="w-1.5 h-1.5 bg-[var(--text-3)] rounded-full" />
      {original} → {result}
      {suffix}
    </span>
  );
}
