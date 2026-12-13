# Helix

Turborepo (`pnpm`) monorepo combining a Next.js web application with an embeddable AI voice widget.

## Workspace Structure
- `apps/web` — Next.js 15 + React 19 dashboard with Clerk auth, Convex backend, Sentry monitoring, Recharts, and Radix UI
- `apps/widget` — Next.js 15 embeddable widget powered by `@vapi-ai/web` and Convex
- `packages/backend` — Shared Convex backend logic
- `packages/ui` — Shared UI components
- `packages/math`, `packages/eslint-config`, `packages/typescript-config` — Shared utilities and workspace configs

## Local Development
```bash
pnpm install
pnpm dev
```

Other workspace commands:
```bash
pnpm build
pnpm lint
pnpm format
```
