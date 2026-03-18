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

---

---

# Guia de Início — Português

## Pré-requisitos

- [Node.js](https://nodejs.org/) v20 LTS ou superior (mínimo v18.17.1)
- Uma conta no GitHub (para fazer deploy na Vercel)

---

## 1. Clonar e rodar localmente

Vá até a página do repositório no GitHub, clique em **Code → Copy URL** e execute:

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
npm run dev
```

Abra [localhost:4321](http://localhost:4321) para ver o site.

Nenhuma variável de ambiente é necessária para rodar localmente.

---

## 2. Editar conteúdo com o Keystatic

Abra [localhost:4321/keystatic](http://localhost:4321/keystatic) para acessar o CMS.

O Keystatic é um CMS local — ele lê e escreve diretamente nos arquivos `.mdoc` do repositório. Sem banco de dados, sem API keys, sem precisar criar conta para começar.

**Importante:** O painel do Keystatic só funciona localmente (`kind: 'local'`). Em produção na Vercel, o sistema de arquivos é somente leitura — o painel abre, mas as alterações não são salvas. Veja a Seção 6 para opções de edição em produção.

---

## 3. Estrutura de conteúdo

| Caminho | O que contém |
|---------|-------------|
| `src/content/profile/index.mdoc` | Seu nome, bio, links, histórico profissional |
| `src/content/projects/*/index.mdoc` | Projetos do portfolio |
| `public/images/` | Imagens usadas no conteúdo |
| `public/files/` | Anexos (PDFs, etc.) |

Você pode editar esses arquivos diretamente no editor ou pelo painel do Keystatic.

---

## 4. Personalizar o design

O design system fica em `src/styles/global.css`. Ele usa um sistema de tokens em duas camadas:

1. **Primitivos** — Valores de cor brutos (`--p-stone-*`, `--p-blue-*`, etc.)
2. **Tokens semânticos** — Variáveis com intenção (`--ds-surface-*`, `--ds-fg-*`, etc.) com variantes de modo claro e escuro

Para mudar a paleta de cores, altere os valores primitivos — os tokens semânticos seguem automaticamente.

Abra [localhost:4321/design-system](http://localhost:4321/design-system) para ver todos os tokens em ação.

---

## 5. Deploy na Vercel

1. Faça push do repositório para o GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. A Vercel detecta o Astro automaticamente — nenhuma configuração extra necessária
4. Atualize o campo `site` em `astro.config.mjs` com o seu domínio de produção

> **Docs:** [Astro na Vercel](https://docs.astro.build/en/guides/deploy/vercel/)

---

## 6. Editar conteúdo em produção (opcional)

Por padrão, o Keystatic está configurado para desenvolvimento local (`kind: 'local'`). Isso significa que o painel `/keystatic` só funciona localmente — ele não consegue escrever arquivos na infraestrutura serverless da Vercel.

Para editar conteúdo em produção, você tem duas opções:

**Opção A — Editar os arquivos diretamente (recomendado para a maioria)**
Edite os arquivos `.mdoc` no seu editor e faça push para o GitHub. A Vercel faz o redeploy automaticamente.

**Opção B — Configurar o GitHub App**
Configure um GitHub App do Keystatic para permitir edição pelo painel `/keystatic` em produção. Isso exige alterar o `keystatic.config.ts` para `kind: 'github'` e configurar um GitHub App.

> **Docs:** [Configuração do GitHub App no Keystatic](https://keystatic.com/docs/github-app)
