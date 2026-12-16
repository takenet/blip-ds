# AGENTS.md

Single source of truth for AI agents working in `blip-ds` (Blip Design System).

## Overview

`blip-ds` is Blip's design system component library built with Web Components using **StencilJS** (`v2.16.1`), styled with **SASS** and **`blip-tokens`**, documented in **Storybook**, and distributed with auto-generated React wrappers in `/blip-ds-react/`.

## Documentation & Standards

Read the relevant canonical documents before making changes:

- [docs/README.md](./docs/README.md) — Documentation map and governance rules
- [docs/standards/conventions.md](./docs/standards/conventions.md) — Project structure, core technologies, component development workflow, versioning, and design tokens
- [docs/standards/testing.md](./docs/standards/testing.md) — Unit and E2E testing strategy, commands, and Stencil test constraints

## Quick-Reference Commands

```bash
npm run dev              # Development environment (Stencil + Storybook)
npm run build            # Build the component library
npm run build:react      # Build auto-generated React wrapper components
npm run test             # Run all tests (unit + e2e)
npm run test:unit        # Run unit tests only
npm run test:e2e         # Run e2e tests only
npm run storybook        # Start Storybook
npm run storybook:build  # Build static Storybook documentation
```

## Key Operational Guardrails

- **Components:** Follow the full component checklist in [docs/standards/conventions.md](./docs/standards/conventions.md) (StencilJS component in `/src/components/`, React wrapper generation via `npm run build:react`, Storybook docs, and unit + e2e tests).
- **Tests (`**/*.spec.ts`, `**/*.e2e.ts`, `**/*.test.ts`):** Follow [docs/standards/testing.md](./docs/standards/testing.md). Use `@stencil/core/testing` and **never use fake timers** (see `<rootDir>/jest.setup.ts`).
- **Commits & Releases:** Follow semantic versioning and conventional commits.
