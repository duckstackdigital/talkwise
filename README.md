# TalkWise

Redesign of [talkwise.info](https://talkwise.info/), the website of Sienet Heyns Speech and Language therapists.

React, TypeScript, Vite, Tailwind CSS v4 and shadcn/ui (Base UI).

```bash
pnpm install
pnpm dev
```

Other scripts: `pnpm build`, `pnpm lint`, `pnpm preview`. Add components with `pnpm dlx shadcn@latest add <name>`.

Notes on the old site are in [docs/current-site.md](docs/current-site.md).

## Search and AI

`pnpm build` pre-renders the page into `dist/index.html` and writes `dist/llms.txt` and the structured data from `src/content/site.ts`. The page title, description and social tags are in `index.html`; `robots.txt`, the sitemap, redirects for old URLs and the 404 page are in `public/`.
