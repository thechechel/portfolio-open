# Portfolio Template

A clean, minimal portfolio template for designers and developers — built with Astro, Keystatic, and Tailwind CSS v4.

> **Para começar:** clique em **Code → Copy URL** aqui no GitHub, abra o VS Code, use **Clone Repository** e cole o link. Ou peça pra sua IA (na IDE ou no terminal) clonar o projeto pra você. Em alguns minutos você tem o projeto rodando localmente.
> Se preferir, você também pode simplesmente publicar o projeto na Vercel e usá-lo como seu portfolio — sem precisar mexer em nada além do conteúdo.
>
> **To get started:** click **Code → Copy URL** here on GitHub, open VS Code, use **Clone Repository**, and paste the link. Or ask your AI (in the IDE or terminal) to clone the project for you. You'll have the project running locally in minutes.
> If you prefer, you can also just deploy it to Vercel and use it as your own portfolio — no code changes needed, just update the content.

![Preview](public/preview.png)

---

## Features

- **Keystatic CMS** — Edit your content through a local admin UI at `/keystatic`, no account needed
- **Design system** — Two-layer semantic token system with automatic dark mode
- **Project case studies** — Full Markdoc support: callouts, tables, video embeds, image uploads
- **Password protection** — Optionally protect individual projects with a password
- **Static output** — Fast, SEO-friendly, deploys anywhere

## Quick start

Go to the repository page on GitHub, click **Code → Copy URL**, then run:

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
npm run dev
```

Open [localhost:4321](http://localhost:4321) — no environment variables required.

## Tech stack

| | |
|---|---|
| Framework | [Astro 5](https://astro.build) |
| CMS | [Keystatic](https://keystatic.com) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Content | [Markdoc](https://markdoc.dev) |
| Deploy | [Vercel](https://vercel.com) |

## File structure

```
src/
├── content/
│   ├── profile/index.mdoc     ← Your name, bio, work history
│   └── projects/*/index.mdoc ← Case study projects
├── components/                ← Astro + React components
├── styles/global.css          ← Design tokens (edit here to restyle)
└── pages/                     ← Routes

public/
├── images/                    ← Images used in content
└── files/                     ← File attachments (PDFs, etc.)
```

## Customize

See [GETTING_STARTED.md](GETTING_STARTED.md) for a full guide on editing content, customizing the design system, and deploying to Vercel.

## License

MIT

---

## Português 🇧🇷

Template de portfolio limpo e minimalista para designers e desenvolvedores — feito com Astro, Keystatic e Tailwind CSS v4.

### Por que esse projeto existe?

A estrutura e o design system desse template foram construídos com Claude Code + Figma MCP. A ideia é compartilhar o resultado para que outros profissionais — especialmente designers aprendendo a trabalhar com código — possam clonar, explorar e personalizar sem precisar começar do zero.

Você já tem uma base funcional. Pode começar apenas mudando as cores no CSS, ou ir mais fundo e entender como o CMS, as rotas e os componentes funcionam.

### Funcionalidades

- **Keystatic CMS** — Edite seu conteúdo pelo painel em `/keystatic`, sem precisar de conta
- **Design system** — Sistema de tokens semânticos em duas camadas com dark mode automático
- **Case studies** — Suporte completo a Markdoc: callouts, tabelas, embeds de vídeo, upload de imagens
- **Proteção por senha** — Proteja projetos confidenciais com senha
- **Output estático** — Rápido, SEO-friendly, faz deploy em qualquer lugar

### Início rápido

Vá até a página do repositório no GitHub, clique em **Code → copiar URL**, e execute:

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
npm run dev
```

Abra [localhost:4321](http://localhost:4321) — nenhuma variável de ambiente é necessária.

### Como personalizar

Veja o [GETTING_STARTED.md](GETTING_STARTED.md) para o guia completo: editar conteúdo, customizar o design system e fazer deploy na Vercel.

### Licença

MIT
