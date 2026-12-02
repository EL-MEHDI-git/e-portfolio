# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A personal e-portfolio site for El Mehdi HILMI (AI / ML engineer), built from their CV and past projects. The user supplies the content step by step and we build it together. **Never invent facts:** every role, date, skill, metric and project description must come from material the user provided. Text marked `DRAFT` in `src/data/profile.ts` was summarised by Claude and still needs the user's approval.

Site language: **French** (matches the CV). The CV's phone number is deliberately not published.

## Stack

Astro 7 (static output) + Tailwind CSS v4 (via `@tailwindcss/vite`, no `tailwind.config`), TypeScript strict. No UI framework: interactivity is small inline `<script>`s (theme toggle, header blur, scroll reveal).

## Commands

Requires Node.js LTS.

```
npm run dev       # http://localhost:4321/e-portfolio/  (note the base path)
npm run build     # static build to dist/
npm run preview   # serve the build
npm run check     # astro check: TS + content-schema validation
```

There are no tests. `npm run check` + `npm run build` are the verification step. A schema mismatch in any content file fails the build.

## Architecture

**Content is data; components only render it.** To add or change content, edit files, not components:

- `src/content.config.ts`: Zod schemas for all collections (imports: `astro:content`, `astro/loaders`, `astro/zod`).
- `src/content/experience/*.yaml`: one job per file, sorted by `start` (`"YYYY-MM"`, quoted). Omit `end` for the current job.
- `src/content/projects/*.md`: one project per file. Frontmatter feeds the cards, and the Markdown body is the detail page at `/projets/<file-name>/`. `featured: true` puts it in the large top row, and `order` sorts. Quote numeric-looking strings (e.g. `period: "2022"`).
- `src/content/education.json`, `src/content/skills.json`: `file()` loader arrays, each item needs a unique `id`.
- `src/data/profile.ts`: single-record identity/contact/intro (not a collection).

`src/pages/index.astro` stacks the section components (Hero, About, Experience, Projects, Skills, Education, Contact). `src/pages/projets/[id].astro` generates project detail pages.

**Theming:** colours are CSS variables in `src/styles/global.css` (`:root` = light, `.dark` = dark), exposed to Tailwind via `@theme inline` as `bg`, `surface`, `surface-2`, `ink`, `muted`, `line`, `accent`, `accent-2`. Use those token classes, never raw colours, so both themes stay correct. Dark mode is class-based. An inline script in `BaseLayout.astro` sets `.dark` (and `.js`) before paint. Shared component classes: `.card`, `.chip`, `.btn` + `.btn-primary`/`.btn-ghost`, `.eyebrow`, `.text-gradient`, `.container-page`, `.prose-body`.

**Scroll reveal:** add `data-reveal` to an element to fade it in on scroll (CSS in `global.css`, observer in `BaseLayout.astro`, disabled under `prefers-reduced-motion`).

**Base path:** the site is served from `/e-portfolio/` (`base` in `astro.config.mjs`). Every internal link/asset must go through `url()` from `src/lib/url.ts`, otherwise it 404s on GitHub Pages.

## Deployment

`.github/workflows/deploy.yml` builds with `withastro/action` and deploys to GitHub Pages on push to `main` → https://el-mehdi-git.github.io/e-portfolio/. The repo's Settings → Pages → Source must be set to "GitHub Actions".

## Git and confidentiality

- Repo: https://github.com/EL-MEHDI-git/e-portfolio (public). Commit as `El Mehdi HILMI <hilmi.elmehdi98@gmail.com>`, set with repo-local `git config` (never `--global`).
- The project is worked on from more than one machine. Machine-specific setup (network, proxy, credentials, other git accounts) lives in **`CLAUDE.local.md`**, which is gitignored. Read it if present, and never copy its contents into tracked files, commit messages or anything pushed.
- Nothing about the user's employer's internal systems, network or accounts may be committed. Portfolio content only describes what is on the CV.
