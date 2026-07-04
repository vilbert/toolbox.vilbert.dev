import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { DedupTool } from "@/components/tools/DedupTool";

export default function DedupPage() {
  return (
    <ToolPageShell
      slug="dedupe"
      title="Remove Duplicates"
      description="Deduplicate a list of items with sorting and case-insensitive matching options."
    >
      <DedupTool />
    </ToolPageShell>
  );
}
