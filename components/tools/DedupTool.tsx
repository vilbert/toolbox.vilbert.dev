"use client";

import { useMemo, useState } from "react";
import { Toolbar } from "@/components/tools/Toolbar";
import {
  ListControls,
  type ListOptions,
} from "@/components/tools/ListControls";
import { TextPanel } from "@/components/tools/TextPanel";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { dedupe } from "@/lib/list";

const DEFAULTS = {
  separator: "newline" as const,
  trim: true,
  ignoreCase: false,
  dropEmpty: true,
  sort: "asc" as const,
  keep: "unique" as const,
};

export function DedupTool() {
  const [input, setInput] = useState("");
  const [options, setOptions] = useState<Omit<ListOptions, never>>({
    separator: DEFAULTS.separator,
    trim: DEFAULTS.trim,
    ignoreCase: DEFAULTS.ignoreCase,
    dropEmpty: DEFAULTS.dropEmpty,
  });
  const [sort, setSort] = useState<"asc" | "desc" | "num-asc" | "num-desc" | "none">(DEFAULTS.sort);
  const [keep, setKeep] = useState<"unique" | "duplicates">(DEFAULTS.keep);

  const { result, stats } = useMemo(() => {
    if (!input.trim()) {
      return { result: "", stats: { original: 0, result: 0, removed: 0 } };
    }
    return dedupe(input, { ...options, sort, keep });
  }, [input, options, sort, keep]);

  const hasInput = input.trim().length > 0;
  const statLabel = hasInput
    ? `${stats.original} → ${stats.result}${stats.removed > 0 ? ` (-${stats.removed})` : ""}`
    : "";

  return (
    <div className="flex flex-col">
      <Toolbar>
        <div className="flex flex-wrap items-center justify-between w-full gap-3">
          <ListControls
            options={options}
            onChange={setOptions}
            showSort
            sort={sort}
            onSortChange={setSort}
            showKeep
            keep={keep}
            onKeepChange={setKeep}
          />
        </div>
      </Toolbar>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-0">
        <div className="px-6 md:px-7 py-6 md:py-6 bg-[var(--page-bg)] border-b md:border-b-0 md:border-r border-[var(--border-soft)]">
          <TextPanel
            label="Input"
            value={input}
            onChange={setInput}
            onClear={() => setInput("")}
            placeholder="Paste your list here, one item per line..."
            mono
            rows={20}
          />
        </div>

        <div className="px-6 md:px-7 py-6 md:py-6 bg-[var(--page-bg)]">
          <ResultPanel
            label="Result"
            value={result}
            stats={hasInput ? statLabel : undefined}
            mono
            rows={20}
            filename="deduped.txt"
          />
        </div>
      </div>
    </div>
  );
}
