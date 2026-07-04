import Link from "next/link";
import { IconExternalLink } from "@tabler/icons-react";

interface ToolCardProps {
  title: string;
  description: string;
  href?: string;
  borderRight?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export function ToolCard({
  title,
  description,
  href,
  borderRight = true,
  disabled = false,
  icon,
  className,
}: ToolCardProps) {
  return (
    <Link
      href={disabled ? "#" : href ?? "#"}
      className={`flex flex-col p-6 transition-colors duration-200 hover:bg-[#fffdf9] ${
        borderRight ? "border-r border-[var(--border-soft)]" : ""
      } ${disabled ? "opacity-60 pointer-events-none select-none" : ""} ${
        className ?? ""
      }`}
    >
      <div className="flex justify-between items-baseline">
        <h3 className="text-[17px] font-semibold tracking-[-0.3px] text-[#211d16]">
          {title}
        </h3>
        {icon ?? (href ? <IconExternalLink size={14} stroke={1.5} className="text-[#a89f8d]" /> : null)}
      </div>
      <p className="mt-2 text-[14.5px] leading-[1.6] text-[#5c5648]">
        {description}
      </p>
    </Link>
  );
}
