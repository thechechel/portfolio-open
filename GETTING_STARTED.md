# Getting Started

## Prerequisites

- [Node.js](https://nodejs.org/) v20 LTS or later (v18.17.1 minimum)
- A GitHub account (for deploying to Vercel)

---

## 1. Clone and run locally

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
npm run dev
```

Open [localhost:4321](http://localhost:4321) to see the site.

No environment variables are required to run locally.

---

## 2. Edit content with Keystatic

Open [localhost:4321/keystatic](http://localhost:4321/keystatic) to access the CMS.

Keystatic is a local-first CMS — it reads and writes directly to the `.mdoc` files in your repository. No database, no API keys, no account needed to get started.

**Important:** The Keystatic admin panel only works locally (`kind: 'local'`). In production on Vercel, the filesystem is read-only — the panel will open but content changes won't persist. See Section 6 for options to edit content in production.

---

## 3. Content structure

| Path | What it contains |
|------|-----------------|
| `src/content/profile/index.mdoc` | Your name, bio, links, work history |
| `src/content/projects/*/index.mdoc` | Case study projects |
| `public/images/` | Images used in content |
| `public/files/` | Attachments (PDFs, etc.) |

You can edit these files directly in your editor or via the Keystatic UI.

---

## 4. Customize the design

The design system lives in `src/styles/global.css`. It uses a two-layer token system:

1. **Primitives** — Raw color values (`--p-stone-*`, `--p-blue-*`, etc.)
2. **Semantic tokens** — Intent-based variables (`--ds-surface-*`, `--ds-fg-*`, etc.) with light and dark mode variants

To change the color palette, update the primitive values — the semantic tokens will follow automatically.

Open [localhost:4321/design-system](http://localhost:4321/design-system) to see all tokens in action.

---

## 5. Deploy to Vercel

1. Push your repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Vercel will detect Astro automatically — no extra configuration needed
4. Update `site` in `astro.config.mjs` with your production domain

> **Docs:** [Astro on Vercel](https://docs.astro.build/en/guides/deploy/vercel/)

---

## 6. Editing content in production (optional)

By default, Keystatic is configured for local development (`kind: 'local'`). This means the `/keystatic` admin panel only works when running locally — it cannot write files on Vercel's serverless infrastructure.

To edit content in production, you have two options:

**Option A — Edit files directly (recommended for most users)**
Edit the `.mdoc` files in your code editor and push to GitHub. Vercel will automatically redeploy.

**Option B — Configure the GitHub App**
Set up a Keystatic GitHub App to allow editing via the `/keystatic` UI in production. This requires changing `keystatic.config.ts` to `kind: 'github'` and configuring a GitHub App.

> **Docs:** [Keystatic GitHub App setup](https://keystatic.com/docs/github-app)
