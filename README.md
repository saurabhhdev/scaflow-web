# ScaFlow Website & Documentation (`scaflow-web`)

The official website and documentation experience for **[ScaFlow (`create-scaflow`)](https://github.com/saurabhhdev/create-scaflow)** — a lightweight, interactive CLI toolkit for scaffolding full-stack web applications without repetitive configuration.

![ScaFlow Website Landing Page](./public/preview.png)

---

## Features

- **Landing Page (`/`)**
  - **Hero**: Centered developer-tool hero with `npx create-scaflow my-project` copy-to-clipboard command box, `Get Started` & `GitHub` 3D pushable `MagicButton` actions, symmetrically scattered stack icons, and a continuous stack marquee powered by `pix-icons-lib`.
  - **Interactive CLI Walkthrough**: Switchable stack presets (`Next.js + Express + PG`, `React + Vite + Express`, `Express API only`) with typing animation, blinking cursor, replay control, and copyable commands.
  - **Why ScaFlow**: Hairline-divided feature rows highlighting fast setup, minimal boilerplate, consistent `apps/web` + `apps/api` workspace structure, configurable stack options, and non-destructive directory checks.
  - **Stack Options**: Complete matrix of supported CLI choices across Frontend, Backend, Database, Language, Styling, and Package Manager.
  - **Quick Start & Command Options**: Three-step workflow (`npx create-scaflow my-project`, `cp .env.example .env`, `npm run dev`) alongside CLI flags (`--help`, `--version`) and `npm run build`.
  - **Open-Book Documentation Spread**: Two-page Table of Contents (`Ch. 01–08`) linking directly to every guide.
  - **FAQ & Final CTA**: Accessible accordion for common setup questions, closing CTA, and unified footer with an interactive spotlight `ScaFlow` wordmark.
- **Documentation System (`/docs/*` & `/changelog`)**
  - 3-column desktop layout (left sidebar with live search, center content with breadcrumbs and prev/next pagination, right on-page Table of Contents) and a collapsible mobile drawer.
  - Dual-theme **Shiki** syntax highlighting (`github-light` / `github-dark`) with copy buttons and `Note` / `Tip` / `Warning` callouts.
  - Dedicated routes: `/docs`, `/docs/getting-started`, `/docs/installation`, `/docs/commands`, `/docs/configuration`, `/docs/project-structure`, `/docs/examples`, `/docs/troubleshooting`, and `/changelog`.
- **Dark & Light Themes**: Full dark (`#09090b`) and light (`#f7f7f3`) modes via `next-themes`, toggleable from the floating navbar or by pressing `d`.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Typography**: `GeistPixelSquare`, `GeistSans`, and `GeistMono` (`geist`)
- **Icons**: `pix-icons-lib` + custom inline vector brand/platform marks
- **Syntax Highlighting**: `shiki`
- **Theming**: `next-themes`

---

## Project Structure

```text
website/
├── app/
│   ├── changelog/page.tsx
│   ├── docs/
│   │   ├── page.tsx
│   │   ├── commands/page.tsx
│   │   ├── configuration/page.tsx
│   │   ├── examples/page.tsx
│   │   ├── getting-started/page.tsx
│   │   ├── installation/page.tsx
│   │   ├── project-structure/page.tsx
│   │   └── troubleshooting/page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── docs/
│   ├── icons/
│   ├── landing/
│   ├── layout/
│   ├── terminal/
│   └── ui/
├── content/
│   └── docs/registry.ts
├── lib/
│   ├── constants.ts
│   └── utils.ts
├── public/
│   ├── icon.svg
│   └── preview.png
└── package.json
```

---

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint (`next lint`) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |

---

## Related Repository

- **CLI Package (`create-scaflow`)**: https://github.com/saurabhhdev/create-scaflow

## License

MIT
