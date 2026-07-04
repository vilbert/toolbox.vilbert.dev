"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { IconCopy, IconDownload } from "@tabler/icons-react";
import { copyToClipboard } from "@/lib/clipboard";
import { downloadAsFile } from "@/lib/download";

interface ResultPanelProps {
  label: string;
  value: string;
  stats?: string;
  mono?: boolean;
  rows?: number;
  filename?: string;
}

export function ResultPanel({
  label,
  value,
  stats,
  mono = false,
  rows = 12,
  filename,
}: ResultPanelProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await copyToClipboard(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  function handleDownload() {
    const fn = filename ?? `result-${Date.now()}.txt`;
    downloadAsFile(fn, value);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[12px] text-[var(--text-3)] uppercase tracking-wider">
          {label}
        </span>
        <div className="flex items-center gap-3">
          {stats && (
            <span className="font-mono text-[12px] text-[var(--text-3)] bg-[var(--glass-pill)] px-2.5 py-0.5 rounded-[20px] border border-[var(--border-mute)]">
              {stats}
            </span>
          )}
          <div className="flex gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={handleCopy}
                  className="border-[var(--border)] text-[var(--text-3)] hover:text-[var(--text-2)] hover:bg-[var(--hero-bg)]"
                >
                  <IconCopy size={14} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{copied ? "Copied!" : "Copy to clipboard"}</p>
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
                  <IconDownload size={14} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Download as file</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
      <textarea
        value={value}
        readOnly
        rows={rows}
        className={`w-full rounded-md border border-[var(--border-soft)] bg-[var(--frame-bg)] px-3 py-2 text-[13px] text-[var(--text-1)] focus:outline-none resize-none ${
          mono ? "font-mono" : ""
        }`}
      />
    </div>
  );
}
