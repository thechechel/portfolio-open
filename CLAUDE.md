# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (site: localhost:4321, CMS: localhost:4321/keystatic)
npm run build     # Production build
npm run preview   # Preview production build locally
```

No test runner is configured.

## Architecture

Personal portfolio template built with **Astro 5** (static output), **React** for interactive islands, **Tailwind CSS v4**, **Keystatic** as a local-file CMS.

### Pages

- `/` (`src/pages/index.astro`) — Two-column layout: sticky profile sidebar + scrollable project list
- `/projetos/[slug]` (`src/pages/projetos/[slug].astro`) — Project detail with sidebar TOC, optional password protection, and attachments
- `/keystatic` — Keystatic CMS admin UI (React, `client:only`) — works locally, no login required
- `/design-system` (`src/pages/design-system.astro`) — Living design token reference

### Content

Content is stored as `.mdoc` files and managed via Keystatic (`keystatic.config.ts`). Astro's content collections (`src/content.config.ts`) mirror the Keystatic schema for type-safe access.

- **`src/content/projects/*/index.mdoc`** — Project entries (collection). Each project has: title, excerpt, featuredImage, publishedAt, attachments, optional password, and Markdoc body.
- **`src/content/profile/index.mdoc`** — Singleton profile (name, title, avatar, bio, contact links, workHistory).
- Static assets (images, files) land in `public/images/` and `public/files/`.

The slug for projects strips the trailing `/index` (`project.id.replace(/\/index$/, '')`).

### React Islands

- `WorkHistory` (`src/components/WorkHistory.tsx`) — Accordion list of jobs, rendered with `client:load` on the homepage.
- Keystatic admin panel uses `client:only`.

### Markdoc Components

Registered in `markdoc.config.mjs` and implemented in `src/components/markdoc/`:

- `{% video url="..." title="..." /%}` — YouTube/Vimeo embed (`VideoEmbed.astro`)
- `{% callout type="info|tip|warning|note" title="..." %}...{% /callout %}` — Callout block (`Callout.astro`)

### Design System (Tailwind CSS v4)

All styling uses a **two-layer semantic token system** defined in `src/styles/global.css`:

1. **Primitives** — Raw color values (`--p-stone-*`, `--p-blue-*`, `--p-orange-*`, etc.). Never used directly in components.
2. **Semantic tokens** — Intent-based CSS variables (`--ds-*`) mapped to primitives, with separate `:root` (light) and `.dark` overrides.
3. **Tailwind classes** — Semantic tokens are registered in `@theme` and generate utility classes:
   - `bg-surface-*` — backgrounds (page, card, status)
   - `text-fg-*` — foreground / text
   - `border-edge-*` — borders and separators
   - `text-icon-*` — icon colors

Dark mode is toggled by adding `.dark` to `<html>`. Theme preference is persisted to `localStorage` and applied inline before render (in `Layout.astro`) to prevent flash.

**Always use semantic tokens (`bg-surface-neutral`, `text-fg-neutral-subtle`, etc.) instead of raw Tailwind color classes (`bg-white`, `text-stone-900`).** See `/design-system` for the full token reference.

Prose content inside projects uses the `.prose-project` CSS class (defined in `global.css`), not `@tailwindcss/typography`.

### Password Protection

Projects can be password-protected by setting a `password` field in the frontmatter. The password is SHA-256 hashed at build time and embedded in the page. Client-side JS hashes user input and compares; the unlock state is stored in `sessionStorage`.

### Key Files

| File | Purpose |
|------|---------|
| `keystatic.config.ts` | CMS schema (collections + singletons) |
| `src/content.config.ts` | Astro content collection schemas |
| `markdoc.config.mjs` | Markdoc component registrations (callout, video) |
| `src/styles/global.css` | Design tokens + `.prose-project` styles |
| `astro.config.mjs` | Astro config — update `site` with your domain |
| `src/utils/sort.ts` | `sortByDate` helper for collections |
