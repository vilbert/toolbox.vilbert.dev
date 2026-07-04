import type { ReactNode } from "react";

interface ToolbarProps {
  children: ReactNode;
}

export function Toolbar({ children }: ToolbarProps) {
  return (
    <div className="tool-sticky px-4 md:px-7 py-3">
      {children}
    </div>
  );
}
