"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { IconHome } from "@tabler/icons-react";

export function Nav() {
  return (
    <nav className="sticky top-0 z-20 backdrop-blur-[8px] bg-[var(--glass-nav)] border-b border-[var(--border)] p-4 md:px-7">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-[15px] tracking-[0.5px] text-[var(--text-1)] hover:text-[var(--text-2)] transition-colors"
        >
          {"// toolbox.vilbert.dev"}
        </Link>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            asChild
            className="text-[var(--text-3)] border-[var(--border)] hover:text-[var(--text-2)] hover:bg-[var(--hero-bg)] hover:border-[var(--border-strong)]"
          >
            <Link href="/" aria-label="Home">
              <IconHome size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
