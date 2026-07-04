export interface ToolMeta {
  slug: string;
  title: string;
  description: string;
  tags: string;
  icon: string;
  status: "ready" | "soon";
  category: string;
}

export const tools: ToolMeta[] = [
  {
    slug: "dedupe",
    title: "Remove Duplicates",
    description: "Deduplicate a list of items with sorting and case-insensitive matching options.",
    tags: "list · sort · deduplicate · case-insensitive",
    icon: "IconList",
    status: "ready",
    category: "list",
  },
  {
    slug: "diff",
    title: "Diff Checker",
    description: "Compare two lists and find items that are unique to each, or in both. Auto-sort supported.",
    tags: "list · compare · set-difference · side-by-side",
    icon: "IconArrowsRightLeft",
    status: "ready",
    category: "list",
  },
  {
    slug: "case",
    title: "Case Converter",
    description: "Convert text between camel, snake, kebab, Pascal, and other case formats.",
    tags: "text · case · format · convert",
    icon: "IconLetterCase",
    status: "soon",
    category: "etc",
  },
  {
    slug: "json",
    title: "JSON Formatter",
    description: "Pretty-print, minify, or validate JSON with syntax highlighting.",
    tags: "json · format · validate · minify",
    icon: "IconBraces",
    status: "soon",
    category: "etc",
  },
];

export const categories = [
  { key: "list", label: "// list" },
  { key: "etc", label: "// etc" },
] as const;
