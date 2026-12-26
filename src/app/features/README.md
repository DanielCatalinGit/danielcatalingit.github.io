# features

One folder per business domain. Each feature is self-contained:

features/<domain>/
├── data/ typed content and models
├── ui/ presentational components (inputs and outputs only)
├── <domain>-section.ts feature entry component
└── index.ts public API: the only file other layers may import

- May import: @shared and @core.
- Must not import another feature. Compose features in the app shell.
- Routed features expose their routes in index.ts; app.routes.ts lazy-loads them.
