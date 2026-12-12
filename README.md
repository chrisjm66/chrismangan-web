# Chris Mangan

A text-first personal site built with SvelteKit and TypeScript. The homepage and
OpenRCS page are prerendered HTML with no client JavaScript.

## Development

```sh
pnpm install
pnpm dev
```

## Validation and build

```sh
pnpm check
pnpm lint
pnpm build
pnpm preview
```

The build writes static files to `build/`. It also renders the existing error
component into `build/404.html`, so unknown URLs retain the site's navigation
and styling. Cloudflare serves these files directly; no application Worker is
required. `pnpm deploy` publishes the static build using the existing Wrangler
configuration.

## Editing

- All styles live in `src/app.css`; use plain semantic HTML in components.
- Shared navigation lives in `src/lib/components/SiteNav.svelte`.
- OpenRCS copy lives in `src/lib/openrcs-content.ts`.
- Update the footer date when changing page content. The project year reflects
  its first appearance in this repository (2026).
- Automatic dark colors follow the operating system through CSS.
