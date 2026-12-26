# 5. Build-time i18n with Spanish and English

Status: accepted

## Context

The site targets Spanish and international recruiters. It is a static site on GitHub
Pages, and each language must be indexable on its own URL.

## Decision

Angular built-in i18n (@angular/localize) at build time. Spanish is the source locale,
served at /; English is served at /en/. Runtime libraries such as ngx-translate or
Transloco were considered, but they add runtime cost and extra work to give each
language its own prerendered, indexable page.

## Consequences

Zero runtime cost and one URL per language. Switching language is a link to the other
URL. Every new text must be marked, extracted and translated before release.
