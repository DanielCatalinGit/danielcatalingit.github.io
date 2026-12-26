# danielcatalingit.github.io

[![CI](https://github.com/DanielCatalinGit/danielcatalingit.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/DanielCatalinGit/danielcatalingit.github.io/actions/workflows/ci.yml)

Personal portfolio of Daniel Catalin, Senior Frontend Engineer.
It doubles as a production-ready Angular 22 starter: tooling, architecture
and CI were in place before the first feature.

## Stack

Angular 22 (standalone, zoneless, OnPush) · TypeScript 6 (strict) · Tailwind CSS 4 ·
Vitest · Cypress · ESLint · Prettier · Husky · GitHub Actions

## Getting started

Use the Node version in `.nvmrc`.

    npm ci
    npm start      # http://localhost:4200

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm start`       | Dev server                                    |
| `npm run build`   | Production build                              |
| `npm test`        | Unit tests in watch mode                      |
| `npm run test:ci` | Unit tests once, with 80% coverage thresholds |
| `npm run e2e`     | End-to-end tests with Cypress                 |
| `npm run lint`    | ESLint, including architecture boundaries     |
| `npm run format`  | Prettier                                      |

## Architecture

    src/app/
    ├── core/       app-wide singletons: layout, SEO, configuration
    ├── shared/     reusable, domain-agnostic UI and utilities
    └── features/   one folder per domain, imported only through its index.ts

Layer boundaries are enforced by ESLint. Decisions are recorded in [docs/adr](docs/adr).

## Quality gates

- pre-commit: ESLint and Prettier on staged files
- commit-msg: Conventional Commits, checked by commitlint
- pre-push: unit tests with coverage
- CI: lint, format, unit tests, build and e2e on every push and pull request

## Working with AI agents

[AGENTS.md](AGENTS.md) holds the project rules for AI coding agents.
Agents propose changes; a human reviews and commits every one of them.

## Using it as a starter

The `starter-template` tag marks the commit with tooling and architecture only:

    git clone --branch starter-template https://github.com/DanielCatalinGit/danielcatalingit.github.io.git my-app

## License

Code under the [MIT License](LICENSE). Personal content (texts, CV and images) © Daniel Catalin, all rights reserved.
