"use client";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { IconX } from "@tabler/icons-react";

interface TextPanelProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
  mono?: boolean;
  rows?: number;
  onClear?: () => void;
}

export function TextPanel({
  label,
  value,
  onChange,
  readOnly = false,
  placeholder,
  mono = false,
  rows = 12,
  onClear,
}: TextPanelProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <Label className="font-mono text-[12px] text-[var(--text-3)] uppercase tracking-wider">
          {label}
        </Label>
        {onClear && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={onClear}
                aria-label="Clear input"
                className="border-[var(--border)] text-[var(--text-3)] hover:text-[var(--text-2)] hover:bg-[var(--hero-bg)]"
              >
                <IconX size={14} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Clear input</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        readOnly={readOnly}
        placeholder={placeholder}
        rows={rows}
        className={`font-mono text-[13px] resize-none border-[var(--border-soft)] bg-[var(--frame-bg)] focus:border-[var(--border-strong)] ${
          mono ? "font-mono" : ""
        }`}
      />
    </div>
  );
}
