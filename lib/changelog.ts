export interface ChangelogEntry {
  version: string;
  date: string;
  changes: string[];
}

export const changelog: ChangelogEntry[] = [
  {
    version: "1.0.0",
    date: "Jul 04, 2026",
    changes: [
      "Initial release with Remove Duplicates and Diff Checker tools",
      "Fully client-side — all data stays in your browser. No servers, no tracking.",
      "Built with Next.js 16, Tailwind v4, and shadcn/ui",
      "Warm cream palette with IBM Plex typography matching vilbert.dev",
    ],
  },
];
