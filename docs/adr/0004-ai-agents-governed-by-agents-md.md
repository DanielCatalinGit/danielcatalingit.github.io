# 4. AI agents governed by AGENTS.md

Status: accepted

## Context

The project is developed with AI coding agents (Cline, Antigravity, GitHub Copilot).

## Decision

A single AGENTS.md at the repository root is the source of truth for agent rules. It
evolves with the code: every step that adds a rule updates it in the same commit.
Agents never commit, push or bypass git hooks.

## Consequences

All tools follow the same rules without duplicated config. A human reviews every change.
