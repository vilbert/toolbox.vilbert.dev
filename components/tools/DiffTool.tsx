"use client";

import { useMemo, useState } from "react";

import { Toolbar } from "@/components/tools/Toolbar";
import { ListControls, type ListOptions } from "@/components/tools/ListControls";
import { TextPanel } from "@/components/tools/TextPanel";
import { Button } from "@/components/ui/button";

import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { IconCopy, IconDownload } from "@tabler/icons-react";
import { listDiff } from "@/lib/list";
import { copyToClipboard } from "@/lib/clipboard";
import { downloadAsFile } from "@/lib/download";

type SortKey = "none" | "asc" | "desc" | "num-asc" | "num-desc";

interface DiffOptions extends ListOptions {
  sort: SortKey;
}

const defaultOptions: DiffOptions = {
  separator: "newline",
  trim: true,
  ignoreCase: false,
  dropEmpty: true,
  sort: "asc",
};

function SmallResultPanel({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await copyToClipboard(items.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  function handleDownload() {
    downloadAsFile(`${label.toLowerCase().replace(/\s+/g, "-")}.txt`, items.join("\n"));
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <Label className="font-mono text-[12px] text-[var(--text-3)] uppercase tracking-wider">
          {label}
          <span className="ml-2 text-[10px] text-[var(--text-mute)]">({items.length})</span>
        </Label>
        <div className="flex gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={handleCopy}
                className="border-[var(--border)] text-[var(--text-3)] hover:text-[var(--text-2)] hover:bg-[var(--hero-bg)]"
              >
                <IconCopy size={12} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{copied ? "Copied!" : "Copy"}</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={handleDownload}
                className="border-[var(--border)] text-[var(--text-3)] hover:text-[var(--text-2)] hover:bg-[var(--hero-bg)]"
              >
                <IconDownload size={12} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Download</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
      <textarea
        value={items.join("\n")}
        readOnly
        rows={8}
        className="w-full rounded-md border border-[var(--border-soft)] bg-[var(--frame-bg)] px-3 py-2 font-mono text-[12px] text-[var(--text-1)] focus:outline-none resize-none max-h-[200px] overflow-y-auto"
      />
    </div>
  );
}


export function DiffTool() {
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");
  const [options, setOptions] = useState<ListOptions>({
    separator: defaultOptions.separator,
    trim: defaultOptions.trim,
    ignoreCase: defaultOptions.ignoreCase,
    dropEmpty: defaultOptions.dropEmpty,
  });
  const [sort, setSort] = useState<SortKey>(defaultOptions.sort);

  const diffResult = useMemo(() => {
    if (!textA.trim() && !textB.trim()) {
      return { onlyA: [], onlyB: [], common: [] };
    }
    return listDiff(textA, textB, { ...options, sort });
  }, [textA, textB, options, sort]);

  return (
    <div className="flex flex-col">
      <Toolbar>
        <ListControls
          options={options}
          onChange={setOptions}
          showSort
          sort={sort}
          onSortChange={setSort}
        />
      </Toolbar>

      <div className="flex-1 flex flex-col px-6 md:px-7 pt-4 pb-6 gap-6 bg-[var(--page-bg)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextPanel
            label="List A"
            value={textA}
            onChange={setTextA}
            onClear={() => setTextA("")}
            placeholder="Paste first list here..."
            mono
            rows={15}
          />
          <TextPanel
            label="List B"
            value={textB}
            onChange={setTextB}
            onClear={() => setTextB("")}
            placeholder="Paste second list here..."
            mono
            rows={15}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SmallResultPanel label="Only in A" items={diffResult.onlyA} />
          <SmallResultPanel label="Only in B" items={diffResult.onlyB} />
          <SmallResultPanel label="In Both" items={diffResult.common} />
        </div>
      </div>
    </div>
  );
}
