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

- Domain folders and import boundaries: (step 6 and 7)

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
