"use client";

import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ControlGroup } from "./ControlGroup";

export type SeparatorKey = "newline" | "comma" | "space";

export interface ListOptions {
  separator: SeparatorKey | { custom: string };
  trim: boolean;
  ignoreCase: boolean;
  dropEmpty: boolean;
}

type SortValue = "none" | "asc" | "desc" | "num-asc" | "num-desc";
type KeepValue = "unique" | "duplicates";

interface ListControlsProps {
  options: ListOptions;
  onChange: (opts: ListOptions) => void;
  showSort?: boolean;
  sort?: SortValue;
  onSortChange?: (sort: SortValue) => void;
  showKeep?: boolean;
  keep?: KeepValue;
  onKeepChange?: (keep: KeepValue) => void;
}

function SeparatorSelect({
  separator,
  onChange,
}: {
  separator: SeparatorKey | { custom: string };
  onChange: (sep: SeparatorKey | { custom: string }) => void;
}) {
  const isCustom = typeof separator === "object";

  return (
    <div className="flex flex-col gap-1.5">
      <Select
        value={isCustom ? "custom" : separator}
        onValueChange={(v) => {
          if (v === "custom") {
            onChange({ custom: "," });
          } else {
            onChange(v as SeparatorKey);
          }
        }}
      >
        <SelectTrigger className="w-[130px] h-8 font-mono text-[12px] border-[var(--border)] !bg-[var(--frame-bg)] hover:!bg-[var(--frame-bg)] data-[state=open]:!bg-[var(--frame-bg)]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newline">newline</SelectItem>
          <SelectItem value="comma">comma</SelectItem>
          <SelectItem value="space">space</SelectItem>
          <SelectItem value="custom">custom</SelectItem>
        </SelectContent>
      </Select>

      {isCustom && (
        <div className="flex items-center gap-1.5 pl-1">
          <span className="font-mono text-[11px] text-[var(--text-mute)]">→</span>
          <input
            className="h-8 w-[90px] rounded-md border border-[var(--border)] bg-[var(--frame-bg)] px-2 font-mono text-[12px] text-[var(--text-1)] focus:border-[var(--border-strong)] focus:outline-none"
            value={separator.custom}
            onChange={(e) => onChange({ custom: e.target.value })}
            placeholder=","
            autoFocus
          />
        </div>
      )}
    </div>
  );
}

function CleaningGroup({
  options,
  onChange,
}: {
  options: ListOptions;
  onChange: (opts: ListOptions) => void;
}) {
  const items: Array<{ key: keyof ListOptions; label: string; id: string }> = [
    { key: "trim", label: "Trim", id: "trim" },
    { key: "ignoreCase", label: "Ignore case", id: "ignore-case" },
    { key: "dropEmpty", label: "Drop empty", id: "drop-empty" },
  ];

  return (
    <>
      {items.map(({ key, label, id }) => (
        <div key={id} className="flex items-center gap-2">
          <Checkbox
            id={id}
            checked={options[key] as boolean}
            onCheckedChange={(c) => onChange({ ...options, [key]: c })}
          />
          <Label
            htmlFor={id}
            className="font-mono text-[12px] text-[var(--text-3)] cursor-pointer"
          >
            {label}
          </Label>
        </div>
      ))}
    </>
  );
}

function OutputGroup({
  sort,
  keep,
  onSortChange,
  onKeepChange,
}: {
  sort?: SortValue;
  keep?: KeepValue;
  onSortChange?: (sort: SortValue) => void;
  onKeepChange?: (keep: KeepValue) => void;
}) {
  return (
    <>
      {onSortChange && (
        <Select
          value={sort}
          onValueChange={(v) => { if (v) onSortChange?.(v as SortValue); }}
        >
          <SelectTrigger className="w-[130px] h-8 font-mono text-[12px] border-[var(--border)] !bg-[var(--frame-bg)] hover:!bg-[var(--frame-bg)] data-[state=open]:!bg-[var(--frame-bg)]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">none</SelectItem>
            <SelectItem value="asc">ascending</SelectItem>
            <SelectItem value="desc">descending</SelectItem>
            <SelectItem value="num-asc">numeric asc</SelectItem>
            <SelectItem value="num-desc">numeric desc</SelectItem>
          </SelectContent>
        </Select>
      )}

      {onKeepChange && (
        <Select
          value={keep}
          onValueChange={(v) => { if (v) onKeepChange?.(v as KeepValue); }}
        >
          <SelectTrigger className="w-[130px] h-8 font-mono text-[12px] border-[var(--border)] !bg-[var(--frame-bg)] hover:!bg-[var(--frame-bg)] data-[state=open]:!bg-[var(--frame-bg)]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="unique">unique only</SelectItem>
            <SelectItem value="duplicates">duplicates only</SelectItem>
          </SelectContent>
        </Select>
      )}
    </>
  );
}

export function ListControls({
  options,
  onChange,
  showSort = false,
  sort = "none",
  onSortChange,
  showKeep = false,
  keep = "unique",
  onKeepChange,
}: ListControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <ControlGroup label="parsing">
        <SeparatorSelect
          separator={options.separator}
          onChange={(sep) => onChange({ ...options, separator: sep })}
        />
      </ControlGroup>

      <ControlGroup label="cleaning">
        <CleaningGroup options={options} onChange={onChange} />
      </ControlGroup>

      {showSort && onSortChange && (
        <ControlGroup label="output">
          <OutputGroup
            sort={sort}
            keep={keep}
            onSortChange={onSortChange}
            onKeepChange={onKeepChange}
          />
        </ControlGroup>
      )}

      {showKeep && onKeepChange && !showSort && (
        <ControlGroup label="output">
          <OutputGroup
            sort={sort}
            keep={keep}
            onSortChange={onSortChange}
            onKeepChange={onKeepChange}
          />
        </ControlGroup>
      )}
    </div>
  );
}
