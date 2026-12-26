# AGENTS.md

## Project

Personal portfolio of Daniel Catalin and production-ready Angular 22 starter.
Angular 22 (standalone, zoneless, OnPush), TypeScript 6 strict, Tailwind CSS 4,
Vitest and Cypress. Static site deployed to GitHub Pages.

## Commands

- Install: `npm ci`
- Dev server: `npm start`
- Unit tests: `npm test` (watch) or `npm run test:ci` (once, fails below 80% coverage)
- E2E: `npm run e2e` (headless) or `npm run e2e:open` (interactive)
- Lint: `npm run lint` (fix: `npm run lint:fix`)
- Format: `npm run format` (check: `npm run format:check`)
- Build: `npm run build`
- Dev server in English: npm run start:en
- Extract texts to translate: npm run i18n:extract

## Architecture

- Layers: app shell, core, shared, features. Read the README in each folder before adding files.
- Import across layers with aliases: `@core/*`, `@shared/*`, `@features/*`. No relative paths across layers.
- Import a feature only through its `index.ts`. Features never import other features.
- New domains go in `src/app/features/<domain>/`, following the anatomy in `features/README.md`.
- Layer boundaries are enforced by `no-restricted-imports` in `eslint.config.js`. Never weaken or bypass them.
- Architecture decisions live in `docs/adr`. Propose a new ADR before changing one.

## Angular conventions

- Standalone components only. No NgModules.
- State with signals: `signal`, `computed`, `input()`, `output()`. No NgRx.
- Native control flow: `@if`, `@for`, `@defer`.
- `inject()` instead of constructor injection.
- Code must work zoneless and with OnPush. No reliance on zone.js.
- Strict typing. No `any`.
- Code must be SSR-safe: never touch window, document or localStorage directly. Use inject(DOCUMENT), afterNextRender() or isPlatformBrowser().
- All user-facing text is translatable: i18n attributes in templates, $localize in TypeScript. Spanish is the source language; English lives in src/locale/messages.en.xlf.

## Testing

- Every component and service has a Vitest spec next to it.
- Never lower coverage thresholds.
- E2E specs live in `cypress/e2e`. Select elements by semantic tag, role or `data-testid`, never by CSS classes.
- E2E: npm run e2e (production build, headless) or npm run e2e:open (dev server, interactive)

## Rules for agents

- Never commit, push or rewrite git history. Propose changes; the developer reviews and commits.
- Commit messages follow Conventional Commits (feat, fix, chore, docs, style, refactor, test, ci, perf).
- Never bypass git hooks with `--no-verify`.
- Do not add dependencies without asking first.
- Do not change CI workflows, `angular.json` or lint config unless asked.
- Do not change formatting rules. Run `npm run format` before finishing a task.
- Never silence lint rules with `eslint-disable` comments. Fix the cause or ask.
- CI runs lint, format check, unit tests with coverage, build and e2e. A task is not done until all of them pass locally.
