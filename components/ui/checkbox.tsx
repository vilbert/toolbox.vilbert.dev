"use client";

import * as React from "react";
import { IconCheck } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  id?: string;
  className?: string;
  disabled?: boolean;
}

export function Checkbox({
  checked,
  onCheckedChange,
  id,
  className,
  disabled,
}: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      id={id}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn(
        "h-4 w-4 rounded-[3px] border flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
        checked
          ? "bg-emerald-500 border-emerald-500"
          : "bg-[var(--frame-bg)] border-[var(--border)] hover:border-[var(--border-strong)]",
        disabled && "opacity-50 pointer-events-none",
        className
      )}
    >
      {checked && <IconCheck size={11} stroke={3} className="text-white" />}
    </button>
  );
}
