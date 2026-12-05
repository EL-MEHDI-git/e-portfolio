# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A personal e-portfolio site for El Mehdi HILMI (AI / ML engineer), built from their CV and past projects. The user supplies the content step by step and we build it together. **Never invent facts:** every role, date, skill, metric and project description must come from material the user provided. Text marked `DRAFT` in `src/data/profile.ts` was summarised by Claude and still needs the user's approval.

Site is **bilingual: French (default, no URL prefix) and English (`/en/`)**. Every piece of content must exist in both languages. English text is a faithful translation of the French CV, never embellished. Contact (email, LinkedIn, Moroccan + French phone numbers) is published at the user's request.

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

- `src/content.config.ts`: Zod schemas for all collections (imports: `astro:content`, `astro/loaders`, `astro/zod`). Translatable fields use the `l10n` schema: `{ fr: "...", en: "..." }`.
- `src/content/experience/*.yaml`: one job per file, text fields as `{ fr, en }`, sorted by `start` (`"YYYY-MM"`, quoted). Omit `end` for the current job.
- `src/content/projects/{fr,en}/<slug>.md`: one Markdown file **per project per language**, same `<slug>` in both folders. Entry ids are `fr/<slug>` / `en/<slug>`. Use `getProjects(lang)` / `projectSlug()` from `src/lib/projects.ts`. Frontmatter feeds the cards, and the body is the detail page. `featured: true` puts it in the large top row, and `order` sorts. Quote numeric-looking strings (e.g. `period: "2022"`).
- `src/content/education.json`, `src/content/skills.json`: `file()` loader arrays, each item needs a unique `id`. Text fields as `{ fr, en }`.
- `src/data/profile.ts`: single-record identity/contact/intro with `{ fr, en }` fields (not a collection).
- `src/data/architectures.ts`: animated architecture diagrams, keyed by project slug. Each has one or more **views** (tabs, e.g. overview + RAG pipeline): nodes with grid positions for the wide `h` and narrow `v` layouts, edges, optional containers (Docker, hosting…) and steps with `{ fr, en }` captions. A node with `zoom: '<view id>'` opens that view when clicked. A node with `fields` becomes a record card (one row per field, with a status pill that changes at given steps: `ok` / `calc` / `warn`), and `size` overrides a node's width/height. Rendered by `ArchitectureFlow.astro` on the project page (anchor `#architecture`). The project card gets an "Animated architecture" badge, and an experience highlight with `project: <slug>` gets a "See the architecture" link, automatically.
- `src/assets/tech/*.svg`: stack logos (sources in `SOURCES.md`), looked up from tag names via `techKey()` / `techSvg()` in `src/lib/tech.ts`. A tag without a logo file just shows as text.
- `src/assets/profile.(jpg|jpeg|png|webp)`: profile photo, auto-detected and optimised by `Portrait.astro` (initials placeholder if absent).

**i18n:** `src/i18n/index.ts` holds the language list, the UI-string dictionary (`ui.fr` / `ui.en`, accessed via `useTranslations(lang)`) and route helpers. Every page lives under `src/pages/[...lang]/`: `getStaticPaths` emits `lang: undefined` for French and `'en'` for English. Each component takes a `lang` prop. Links go through `localUrl(lang, path)`, and the header language switch uses `switchLangUrl()` (both in `src/lib/url.ts`). New UI text means adding the key to both `ui.fr` and `ui.en`.

**Theming:** colours are CSS variables in `src/styles/global.css` (`:root` = light, `.dark` = dark), exposed to Tailwind via `@theme inline` as `bg`, `surface`, `surface-2`, `ink`, `muted`, `line`, `accent`, `accent-2`, `warn`. Use those token classes, never raw colours, so both themes stay correct. Dark mode is class-based. An inline script in `BaseLayout.astro` sets `.dark` (and `.js`) before paint. Shared component classes: `.card`, `.chip`, `.btn` + `.btn-primary`/`.btn-ghost`, `.eyebrow`, `.text-gradient`, `.container-page`, `.prose-body`.

**Scroll reveal:** add `data-reveal` to an element to fade it in on scroll (CSS in `global.css`, observer in `BaseLayout.astro`, disabled under `prefers-reduced-motion`).

**Base path:** the site is served from `/e-portfolio/` (`base` in `astro.config.mjs`). Every internal link/asset must go through `url()` / `localUrl()` from `src/lib/url.ts`, otherwise it 404s on GitHub Pages.

## Deployment

`.github/workflows/deploy.yml` builds with `withastro/action` and deploys to GitHub Pages on push to `main` → https://el-mehdi-git.github.io/e-portfolio/. The repo's Settings → Pages → Source must be set to "GitHub Actions".

## Git and confidentiality

- Repo: https://github.com/EL-MEHDI-git/e-portfolio (public). Commit as `El Mehdi HILMI <hilmi.elmehdi98@gmail.com>`, set with repo-local `git config` (never `--global`).
- The project is worked on from more than one machine. Machine-specific setup (network, proxy, credentials, other git accounts) lives in **`CLAUDE.local.md`**, which is gitignored. Read it if present, and never copy its contents into tracked files, commit messages or anything pushed.
- Nothing about the user's employer's internal systems, network or accounts may be committed. Portfolio content only describes what is on the CV.
