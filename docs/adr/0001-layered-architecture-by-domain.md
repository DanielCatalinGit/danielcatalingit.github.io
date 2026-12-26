# 1. Layered architecture by domain

Status: accepted

## Context

The app must stay easy to extend as features grow, and readable for people and AI agents.

## Decision

Three layers under src/app: core (app-wide singletons), shared (domain-agnostic UI
and utilities) and features (one folder per domain with a public index.ts). The app
shell composes the features. No pages layer, no NgRx, no component library: a one-page
site has no complex state and no need for heavy UI widgets.

## Consequences

Each domain is self-contained and can be routed and lazy-loaded later without moving
files. Adding state management or a component library is a new decision, not a default.
