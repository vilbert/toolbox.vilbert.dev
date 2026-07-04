# toolbox.vilbert.dev

Browser utilities for daily use — remove duplicates, diff checker, and more.

## Tools

- **Remove Duplicates** (`/dedupe`) — Deduplicate a list with sorting and case-insensitive matching options
- **Diff Checker** (`/diff`) — Compare two lists and find items unique to each or in both

## Getting Started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

Next.js 16, React 19, TypeScript 6, TailwindCSS v4, shadcn/ui, IBM Plex fonts.

## Deployment

### Docker

```bash
docker build --build-arg PROJECT_NAME=toolbox.vilbert.dev -t toolbox.vilbert.dev .
docker run -p 3000:3000 toolbox.vilbert.dev
```

### Bare Metal

```bash
sudo bash scripts/deploy.sh
```

This deploys to `/opt/toolbox.vilbert.dev/` and manages the `toolbox-vilbert-dev.service` systemd unit.
