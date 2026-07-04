import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { DiffTool } from "@/components/tools/DiffTool";

export default function DiffPage() {
  return (
    <ToolPageShell
      slug="diff"
      title="Diff Checker"
      description="Compare two lists and find items that are unique to each, or in both."
    >
      <DiffTool />
    </ToolPageShell>
  );
}
