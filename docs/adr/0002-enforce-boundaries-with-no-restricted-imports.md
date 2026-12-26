# 2. Enforce layer boundaries with no-restricted-imports

Status: accepted

## Context

Architecture rules that only live in documentation erode, especially with AI-generated code.

## Decision

Use ESLint's built-in no-restricted-imports with one config block per layer. Feature
folders are detected from the file system, so new domains are covered automatically.
eslint-plugin-boundaries was considered, but its API changed heavily in v7 and three
layers do not justify the extra dependency.

## Consequences

Zero new dependencies and a config anyone can read. Rules are import-string based, so a
feature subfolder named like another feature would be a false positive.
