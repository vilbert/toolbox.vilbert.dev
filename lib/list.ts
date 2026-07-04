export type SeparatorKey = "newline" | "comma" | "space";
export type SortKey = "none" | "asc" | "desc" | "num-asc" | "num-desc";
export type KeepKey = "unique" | "duplicates";

export interface DedupeOptions {
  separator: SeparatorKey | { custom: string };
  trim: boolean;
  ignoreCase: boolean;
  dropEmpty: boolean;
  sort: SortKey;
  keep: KeepKey;
}

export interface DedupeStats {
  original: number;
  result: number;
  removed: number;
}

function resolveSeparator(sep: SeparatorKey | { custom: string }): string {
  if (sep === "newline") return "\n";
  if (sep === "comma") return ",";
  if (sep === "space") return " ";
  return sep.custom;
}

export function parseList(text: string, separator: SeparatorKey | { custom: string }): string[] {
  const sep = resolveSeparator(separator);
  if (sep === "\n") {
    return text.split("\n");
  }
  const regex = new RegExp(sep === " " ? "\\s+" : sep.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(regex).filter((s) => s.length > 0);
}

function normalizeItem(item: string, ignoreCase: boolean): string {
  return ignoreCase ? item.toLowerCase() : item;
}

function compareItems(a: string, b: string, ignoreCase: boolean): number {
  const na = normalizeItem(a, ignoreCase);
  const nb = normalizeItem(b, ignoreCase);
  if (na < nb) return -1;
  if (na > nb) return 1;
  return 0;
}

function numericCompare(a: string, b: string, ignoreCase: boolean, asc: boolean): number {
  const na = normalizeItem(a, ignoreCase);
  const nb = normalizeItem(b, ignoreCase);
  const anum = parseFloat(na);
  const bnum = parseFloat(nb);
  const aIsNum = !isNaN(anum);
  const bIsNum = !isNaN(bnum);
  if (aIsNum && bIsNum) {
    return asc ? anum - bnum : bnum - anum;
  }
  if (aIsNum) return asc ? -1 : 1;
  if (bIsNum) return asc ? 1 : -1;
  return compareItems(a, b, ignoreCase);
}

function applySort(items: string[], sort: SortKey, ignoreCase: boolean): string[] {
  if (sort === "none") return items;
  if (sort === "asc") return [...items].sort((a, b) => compareItems(a, b, ignoreCase));
  if (sort === "desc") return [...items].sort((a, b) => -compareItems(a, b, ignoreCase));
  if (sort === "num-asc") return [...items].sort((a, b) => numericCompare(a, b, ignoreCase, true));
  if (sort === "num-desc") return [...items].sort((a, b) => numericCompare(a, b, ignoreCase, false));
  return items;
}

export function dedupe(input: string, opts: DedupeOptions): {
  result: string;
  stats: DedupeStats;
} {
  let items = parseList(input, opts.separator);

  if (opts.trim) {
    items = items.map((s) => s.trim());
  }

  const original = items.length;

  if (opts.dropEmpty) {
    items = items.filter((s) => s.length > 0);
  }

  const seen = new Map<string, string>();
  const resultItems: string[] = [];
  const duplicateItems: string[] = [];

  for (const item of items) {
    const key = normalizeItem(item, opts.ignoreCase);
    if (!seen.has(key)) {
      seen.set(key, item);
      resultItems.push(item);
    } else {
      duplicateItems.push(item);
    }
  }

  const kept = opts.keep === "unique" ? resultItems : duplicateItems.filter((d) => {
    const key = normalizeItem(d, opts.ignoreCase);
    let count = 0;
    for (const item of items) {
      if (normalizeItem(item, opts.ignoreCase) === key) count++;
    }
    return count >= 2;
  });

  const sorted = applySort(kept, opts.sort, opts.ignoreCase);

  return {
    result: sorted.join("\n"),
    stats: {
      original,
      result: sorted.length,
      removed: original - sorted.length,
    },
  };
}

export interface DiffOptions {
  separator: SeparatorKey | { custom: string };
  trim: boolean;
  ignoreCase: boolean;
  dropEmpty: boolean;
  sort: SortKey;
}

export interface DiffResult {
  onlyA: string[];
  onlyB: string[];
  common: string[];
}

export function listDiff(
  listA: string,
  listB: string,
  opts: DiffOptions
): DiffResult {
  let itemsA = parseList(listA, opts.separator);
  let itemsB = parseList(listB, opts.separator);

  if (opts.trim) {
    itemsA = itemsA.map((s) => s.trim());
    itemsB = itemsB.map((s) => s.trim());
  }

  if (opts.dropEmpty) {
    itemsA = itemsA.filter((s) => s.length > 0);
    itemsB = itemsB.filter((s) => s.length > 0);
  }

  if (opts.sort !== "none") {
    itemsA = applySort(itemsA, opts.sort, opts.ignoreCase);
    itemsB = applySort(itemsB, opts.sort, opts.ignoreCase);
  }

  const setA = new Set(itemsA.map((s) => opts.ignoreCase ? s.toLowerCase() : s));
  const setB = new Set(itemsB.map((s) => opts.ignoreCase ? s.toLowerCase() : s));

  const onlyA: string[] = [];
  const onlyB: string[] = [];
  const common: string[] = [];

  const seenA = new Set<string>();
  const seenB = new Set<string>();

  for (const item of itemsA) {
    const key = opts.ignoreCase ? item.toLowerCase() : item;
    if (!setB.has(key)) {
      if (!seenA.has(key)) {
        onlyA.push(item);
        seenA.add(key);
      }
    }
  }

  for (const item of itemsB) {
    const key = opts.ignoreCase ? item.toLowerCase() : item;
    if (!setA.has(key)) {
      if (!seenB.has(key)) {
        onlyB.push(item);
        seenB.add(key);
      }
    }
  }

  for (const item of itemsA) {
    const key = opts.ignoreCase ? item.toLowerCase() : item;
    if (setB.has(key) && !seenA.has(key)) {
      common.push(item);
      seenA.add(key);
    }
  }

  return { onlyA, onlyB, common };
}
