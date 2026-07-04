import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ToolCard } from "@/components/ToolCard";
import { tools, categories } from "@/lib/tools/registry";
import { IconHourglass, IconExternalLink } from "@tabler/icons-react";

export default function HomePage() {
  return (
    <>
      <Hero />

      {categories.map(({ key, label }) => {
        const categoryTools = tools.filter((t) => t.category === key);
        const readyTools = categoryTools.filter((t) => t.status === "ready");
        const hasSoon = categoryTools.some((t) => t.status === "soon");
        const totalCards = readyTools.length + (hasSoon ? 1 : 0);
        const colsInLastRow = totalCards % 2 === 0 ? 2 : 1;
        const lastRowStart = totalCards - colsInLastRow;

        return (
          <Section key={key} label={label}>
            <div className="grid grid-cols-1 md:grid-cols-2">
              {readyTools.map((tool, i) => (
                  <ToolCard
                    key={tool.slug}
                    title={tool.title}
                    description={tool.description}
                    href={`/${tool.slug}`}
                  borderRight={i % 2 === 0}
                  className={
                    i >= lastRowStart ? "" : "border-b border-[var(--border-soft)]"
                  }
                  icon={
                    <IconExternalLink size={14} stroke={1.5} className="text-[#a89f8d]" />
                  }
                />
              ))}
              {hasSoon && (
                <ToolCard
                  title="More coming soon"
                  description="More tools in the pipeline, check back later."
                  borderRight={readyTools.length % 2 === 0}
                  className=""
                  disabled
                  icon={
                    <IconHourglass size={14} stroke={1.5} className="text-[#a89f8d]" />
                  }
                />
              )}
            </div>
          </Section>
        );
      })}
    </>
  );
}
