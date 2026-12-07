# Deutsch Academy

**Learn German. Build your future.**

A personal, responsive German-learning platform. The current repository is the Phase 2
application foundation, not a completed learning product.

## Current implementation status

Implemented in this bootstrap:

- React + TypeScript + Vite application entry.
- Responsive five-item application navigation.
- Corporate Blue visual foundation and centralized CSS design tokens.
- Initial Home page and clearly labeled placeholder destinations.
- Six-layer architecture starter boundaries.
- TypeScript, ESLint, Prettier, Vitest, Testing Library and Playwright configuration.
- Top-level render error boundary.
- CI workflow candidate using GitHub Actions.

Not implemented yet:

- Full curriculum and A1–C2 learning content.
- Learning engine, lesson completion, review scheduling or mastery calculations.
- IndexedDB persistence, backup and restore.
- Full Grammar/Vocabulary Master functionality.
- Audio library, speech recognition or recording.
- Full PWA caching/offline behavior.
- Accounts, cloud sync or multi-user features.

## Prerequisites

- Node.js `22.16.0` (see `.nvmrc`)
- npm `10.9.2` (see `package.json` `packageManager`)

Use a Node version manager such as nvm to select the repository's Node version.

## Setup

After the dependency lockfile has been generated and committed:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Checks

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

`npm run check` runs formatting, lint, typecheck, unit tests and production build.

## Environment

No environment variables are required for the initial application. `.env.example` is
provided as a safe template. Never place secrets in `VITE_*` variables; these are exposed
to browser code.

## Architecture

- `src/presentation`: pages, layouts and UI components.
- `src/application`: use cases and ports.
- `src/domain`: framework-independent types and rules.
- `src/data-access`: concrete persistence adapters (later batch).
- `src/content`: authored curriculum packages (later content work).
- `src/infrastructure`: browser/platform adapters.
- `src/app`: composition root and routing.
- `src/shared`: cross-cutting primitives only.

Dependencies point inward. Domain must not import React, browser APIs or adapters.
Presentation must call application use cases and must not access concrete repositories.

## Project status

Phase 2 · Batch 1 · Implementation starter v0.1.0

The codebase is a bootstrap artifact. Do not treat placeholders as implemented learning
features or as evidence that the future learning engine is complete.
