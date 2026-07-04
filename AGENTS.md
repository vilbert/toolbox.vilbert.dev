# AGENTS.md — toolbox.vilbert.dev

## Package Manager

- **Use Bun, not npm/pnpm.** Required version: v1.3.5.
- Lockfile is `bun.lock`. Run `bun install` after any dependency change.

## Commands

```bash
bun run dev     # Start dev server (localhost:3000)
bun run build   # Production build (outputs to .next/standalone)
bun run start   # Preview production build
bun run lint    # ESLint only (no typecheck or test scripts configured)
```

## Stack & Versions

- **Next.js 16.1.1** with `output: "standalone"` (`next.config.ts`)
- **React 19.2.3**
- **TypeScript 6** (strict mode enabled)
- **TailwindCSS v4** — configured in CSS via `@import "tailwindcss"` in `app/globals.css`. No `tailwind.config.js` file.
- **shadcn/ui** — "new-york" style, RSC enabled, aliases in `components.json`:
  - `@/components` → `components/`
  - `@/components/ui` → `components/ui/`
  - `@/lib` → `lib/`
  - `@/hooks` → `hooks/`
- **Icon library**: `@tabler/icons-react`
- **Font**: Geist Sans + Geist Mono via `next/font/google` (IBM Plex actually in use)
- **Diff library**: `diff` (jsdiff) for side-by-side diffing

## Path Aliases

- `@/*` maps to `./*` (root-relative, not `src/` — there is no `src/` directory)

## Project Structure

- `app/` — Next.js App Router
  - `app/layout.tsx` — Root layout with IBM Plex fonts and TooltipProvider
  - `app/page.tsx` — Tools index (card grid)
  - `app/globals.css` — Tailwind v4 theme vars + global styles
  - `app/(mainframe)/dedupe/page.tsx` — Remove Duplicates tool
  - `app/(mainframe)/diff/page.tsx` — Diff Checker tool
- `components/` — UI components
  - `components/Nav.tsx` — Top nav
  - `components/Footer.tsx` — Footer
  - `components/ToolCard.tsx` — Index card component
  - `components/tools/` — Tool-specific components (DedupTool, DiffTool, Toolbar, etc.)
- `lib/` — Pure logic
  - `lib/utils.ts` — `cn()` helper
  - `lib/list.ts` — parseList, dedupe, listDiff pure functions
  - `lib/clipboard.ts` — copyToClipboard helper
  - `lib/download.ts` — downloadAsFile helper
  - `lib/tools/registry.ts` — Tool registry (slug, title, description, status)
- `scripts/deploy.sh` — Bare-metal deployment script

## Deployment

### Docker
Multi-stage Dockerfile using Bun for deps/build/runtime. Build:
```bash
docker build --build-arg PROJECT_NAME=toolbox.vilbert.dev -t toolbox.vilbert.dev .
```

### Bare Metal
Use `scripts/deploy.sh` (requires sudo):
```bash
sudo bash scripts/deploy.sh
```
This copies `.next/standalone/` and `.next/static/` to `/opt/toolbox.vilbert.dev/`, creates/updates systemd service `tools-vilbert-dev.service`, and restarts it.

## Linting

- ESLint config in `eslint.config.mjs` uses `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- No Prettier config found.
- No typecheck script — run `npx tsc --noEmit` manually if needed.

## Notes

- No test framework is configured.
- All tools are fully client-side — no backend, no database, no analytics.
- Data never leaves the browser.
- `diff` npm package is used for side-by-side diffing in the Diff Checker tool.
- Tool registry in `lib/tools/registry.ts` defines available tools — set `status: "soon"` for planned tools.
