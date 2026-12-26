# 3. Testing strategy: Vitest and Cypress

Status: accepted

## Context

Angular's default unit test runner is Vitest. End-to-end coverage is needed for the
main user flow.

## Decision

Vitest through ng test for unit and component tests, with 80% coverage thresholds
enforced on pre-push and in CI. Cypress for end-to-end tests only, set up manually with
start-server-and-test instead of @cypress/schematic, which did not declare Angular 22
support. Edge runs e2e locally and Chrome in CI; both use the Chromium engine.

## Consequences

Fast feedback in watch mode and a hard quality gate before code reaches main.
