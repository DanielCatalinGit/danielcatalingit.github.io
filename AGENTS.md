# AGENTS.md

## Project

Personal portfolio of Daniel Catalin. Angular 22 (standalone, zoneless),
Tailwind CSS 4, Vitest. Static site deployed to GitHub Pages.

## Commands

- Install: npm ci
- Dev server: ng serve
- Unit tests: ng test --watch=false
- Build: ng build
- Lint: ng lint (step 4)
- E2E: (step 9)
- Format: npm run format (check: npm run format:check)
- Lint: npm run lint (fix: npm run lint:fix)

## Architecture

Layers: app shell, core, shared, features. Read the README in each folder before adding files.
Import across layers with aliases: @core/_, @shared/_, @features/*. No relative paths across layers.
Import a feature only through its index.ts. Features never import other features.
New domains go in src/app/features/<domain>/ following the anatomy in features/README.md.
Layer boundaries are enforced by no-restricted-imports in eslint.config.js. Never weaken or bypass them.
Layer boundaries are enforced by no-restricted-imports in eslint.config.js. Never weaken or bypass them.
Architecture decisions live in docs/adr. Propose a new ADR before changing one.

## Angular conventions

- Standalone components only. No NgModules.
- State with signals: signal, computed, input(), output(). No NgRx.
- Native control flow: @if, @for, @defer.
- inject() instead of constructor injection.
- Code must work zoneless and with OnPush. No reliance on zone.js.
- Strict typing. No any.

## Testing

- Every component and service has a Vitest spec next to it.
- Never lower coverage thresholds.

## Rules for agents

- Never commit, push or rewrite git history. Propose changes; the developer reviews and commits.
- Do not add dependencies without asking first.
- Do not change CI workflows, angular.json or lint config unless asked.
- Run lint and unit tests before saying a task is done.
- Suggest commit messages in Conventional Commits format.
- Do not change formatting rules. Run npm run format before finishing a task.
- Never silence lint rules with eslint-disable comments. Fix the cause or ask
- CI (.github/workflows/ci.yml) runs lint, format check, unit tests with coverage, build and e2e. A task is not done until all of them pass locally.
