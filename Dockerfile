# syntax=docker/dockerfile:1
# Uses Bun (the project's package manager). No Node.js needed on the host.

FROM oven/bun:1 AS deps
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install

# ---- Production: `docker build --target prod -t issue-tracker:prod .`
FROM deps AS builder
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN bun run build

FROM oven/bun:1 AS prod
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
EXPOSE 3000
CMD ["bun", "run", "start"]

# ---- Development (default): `docker build -t issue-tracker .`
FROM deps AS dev
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1 \
    WATCHPACK_POLLING=true
EXPOSE 3000
CMD ["bun", "run", "dev"]
