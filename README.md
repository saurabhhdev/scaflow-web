# 🌐 ScaFlow CLI & Website (`scaflow-web`)

<p align="left">
  <a href="https://github.com/saurabhhdev/scaflow-web/stargazers" target="_blank">
    <img src="https://img.shields.io/github/stars/saurabhhdev/scaflow-web?style=social" alt="GitHub stars" />
  </a>
  <a href="https://github.com/saurabhhdev/scaflow-web/network/members" target="_blank">
    <img src="https://img.shields.io/github/forks/saurabhhdev/scaflow-web?style=social" alt="GitHub forks" />
  </a>
  <a href="https://www.npmjs.com/package/create-scaflow" target="_blank">
    <img src="https://img.shields.io/npm/v/create-scaflow?color=cb3837&logo=npm" alt="NPM version" />
  </a>
  <a href="https://www.npmjs.com/package/create-scaflow" target="_blank">
    <img src="https://img.shields.io/npm/dt/create-scaflow?color=cb3837&logo=npm" alt="NPM downloads" />
  </a>
  <a href="https://opensource.org/licenses/MIT" target="_blank">
    <img src="https://img.shields.io/npm/l/create-scaflow?color=brightgreen" alt="License" />
  </a>
</p>

The official website, interactive walkthrough, and documentation hub for **[ScaFlow (`create-scaflow`)](https://github.com/saurabhhdev/create-scaflow)** — a lightweight, interactive CLI for scaffolding full-stack and single-layer web applications without repetitive setup.

<p align="center">
  <img src="./public/preview.png" alt="ScaFlow Website Landing Page" width="700" />
</p>

📦 [npm Package](https://www.npmjs.com/package/create-scaflow) &nbsp;•&nbsp; 💻 [CLI Repo (`create-scaflow`)](https://github.com/saurabhhdev/create-scaflow) &nbsp;•&nbsp; 🌐 [Website Repo (`scaflow-web`)](https://github.com/saurabhhdev/scaflow-web)

---

## ⚡ Quick Start (Using the CLI)

Requires **Node.js `>= 18.0.0`** and **npm**.

```bash
# Interactive mode (prompts for project name, default: my-app, and stack choices)
npx create-scaflow

# Direct mode (pass the project name upfront)
npx create-scaflow my-project
cd my-project
cp .env.example .env
npm run dev
```

### CLI Usage & Options

```text
Usage:
  npx create-scaflow [project-name] [options]

Options:
  -h, --help       Show this help message
  -v, --version    Show CLI version
```

---

## 🧩 ScaFlow CLI — Interactive Prompt Flow & Stack

Powered by `@clack/prompts`, `create-scaflow` asks only what is needed to generate your workspace:

| Step | Prompt | Options & Validation |
| --- | --- | --- |
| **1. Project Name** | `Project name:` | Default `my-app` · lowercase letters, numbers, `-`, `_`, `.` (max 214 chars, no paths) |
| **2. Frontend** | `Select a frontend framework:` | `Next.js App Router`, `React + Vite`, or `None` |
| **3. Backend** | `Select a backend framework:` | `Express.js` or `None` |
| **4. Database** | `Select a database:` | `PostgreSQL` (`pg`) or `None` |
| **5. Language** | `Select a language:` | `TypeScript` or `JavaScript` |
| **6. Styling** | `Select styling:` *(only shown if Frontend ≠ `None`)* | `Tailwind CSS` or `Default CSS` |
| **7. Install** | `Install dependencies with npm?` | `Yes` (default) or `No` |

### What the CLI Wires Up

- **Workspaces & Scripts**: Full-stack projects (`Frontend + Backend`) use `npm workspaces` (`apps/web`, `apps/api`) with `concurrently` for root `npm run dev`, `npm run build`, and `npm run start`. Single-layer projects generate a flat single-package root.
- **Express.js API**: Generates an ESM Express server with `cors`, `dotenv`, `GET /api/health` (including PostgreSQL status when enabled), and `GET /api/hello`.
- **PostgreSQL (`pg`)**: Generates `src/db/pool.ts|js` (`pg.Pool` + `checkDatabaseConnection()`) and `src/db/schema.sql` (`items` starter table).
- **Environment Variables**: Generates `.env.example` with `PORT=4000`, `CORS_ORIGIN`, `DATABASE_URL`, and `NEXT_PUBLIC_API_URL` / `VITE_API_URL`.
- **Safe Scaffolding**: Refuses to overwrite existing files or non-empty target directories.

---

## ✨ Website & Documentation Features (`scaflow-web`)

- **Landing Page (`/`)**
  - **Hero**: Developer-tool hero with `npx create-scaflow my-project` copyable command box, `Get Started` & `GitHub` 3D pushable `MagicButton` actions, symmetrically scattered stack icons, and a continuous stack marquee powered by `pix-icons-lib`.
  - **Interactive CLI Walkthrough**: Switchable stack presets (`Next.js + Express + PG`, `React + Vite + Express`, `Express API only`) with typing animation, blinking cursor, replay control, and copyable commands.
  - **Why ScaFlow & Stack Options**: Hairline-divided feature rows and full matrix of supported CLI choices across Frontend, Backend, Database, Language, Styling, and Package Manager.
  - **Quick Start & Open-Book Docs Spread**: Three-step workflow (`npx create-scaflow my-project`, `cp .env.example .env`, `npm run dev`), CLI flags, and a two-page Table of Contents (`Ch. 01–08`) linking directly to every guide.
  - **FAQ, Final CTA & Unified Footer**: Accessible accordion, closing CTA, and footer featuring an interactive spotlight `ScaFlow` wordmark.
- **Documentation System (`/docs/*` & `/changelog`)**
  - 3-column desktop layout (left sidebar with live search, center content with breadcrumbs and prev/next pagination, right on-page Table of Contents) plus a mobile drawer.
  - Dual-theme **Shiki** syntax highlighting (`github-light` / `github-dark`) with copy buttons and `Note` / `Tip` / `Warning` callouts.
  - Routes: `/docs`, `/docs/getting-started`, `/docs/installation`, `/docs/commands`, `/docs/configuration`, `/docs/project-structure`, `/docs/examples`, `/docs/troubleshooting`, and `/changelog`.
- **Dark & Light Themes**: Full dark (`#09090b`) and light (`#f7f7f3`) modes via `next-themes`, toggleable from the floating navbar or by pressing `d`.

---

## 🛠️ Website Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 15 (App Router) + React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Typography** | `GeistPixelSquare`, `GeistSans`, `GeistMono` (`geist`) |
| **Icons** | `pix-icons-lib` + custom inline SVG brand/platform marks |
| **Syntax Highlighting** | `shiki` |
| **Theming** | `next-themes` |

---

## 📁 Website Project Structure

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

## 💻 Local Website Development

```bash
git clone https://github.com/saurabhhdev/scaflow-web.git
cd scaflow-web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint (`next lint`) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |

---

## 🚀 Deploy

Deploy the website to [Vercel](https://vercel.com/import) (recommended) or any platform that supports Next.js — push to GitHub and import `saurabhhdev/scaflow-web`.

---

## 🙌 Credits

Built by **[Saurabh](https://github.com/saurabhhdev)** with [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), [TypeScript](https://www.typescriptlang.org/), and [@clack/prompts](https://github.com/bombshell-dev/clack).

If this helped you, a ⭐ on **[create-scaflow](https://github.com/saurabhhdev/create-scaflow)** or **[scaflow-web](https://github.com/saurabhhdev/scaflow-web)** means a lot!

## 📄 License

MIT
