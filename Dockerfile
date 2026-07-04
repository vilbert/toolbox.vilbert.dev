FROM oven/bun:1.3.5-alpine AS base
WORKDIR /app

ARG PROJECT_NAME=toolbox.vilbert.dev

FROM base AS install
RUN bun install --frozen-lockfile

FROM base AS builder
ARG PROJECT_NAME
COPY --from=install /app/node_modules /app/node_modules
COPY . .
RUN bun run build

FROM base AS runner
ARG PROJECT_NAME
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
