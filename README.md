# bibekgyawali - portfolio

A small static site built with Next.js (App Router), exported to plain HTML.
No client-side JavaScript beyond the menu and theme toggle.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Academic homepage |
| `/projects` | Project index |
| `/projects/[slug]` | Individual project write-ups and documentation |

## Editing

Content is data, kept apart from presentation:

- [`content/profile.ts`](content/profile.ts): identity and bio, nav, research
  interests, publications, experience, education, hackathons, awards
- [`content/projects.ts`](content/projects.ts): one entry per project; adding one
  creates its page at `/projects/<slug>` automatically

`*asterisks*` inside content strings render bold; `[label](url)` renders a link.

## Components

| Component | Purpose |
| --- | --- |
| `Page` | Shell: top bar, main, footer |
| `Nav` | Sticky top bar with section links (a menu on phones) and the theme toggle |
| `ThemeToggle` | Light/dark switch; light is the default |
| `SiteFooter` | One "Contact:" line |
| `emphasize` | Renders bold and links in content strings |
| `StructuredData` | JSON-LD script tag |

## Design

A plain academic one-page homepage: Source Serif 4 at 15px, one column (40rem),
bold section headings over a light rule, dates on the right, round bullets. Light by
default; a chosen dark theme persists in `localStorage` and is re-applied
before first paint. The top bar and footer are hidden when printing.

## SEO

- [`content/site.ts`](content/site.ts) holds the canonical origin, the search
  title and description, and the `Person` structured data. Everything else (canonicals, sitemap, robots, Open Graph) derives from it.
- `sitemap.xml` and `robots.txt` are generated at build from the route list.
- The Open Graph card is rendered from the headline at build time; `vercel.json`
  pins its Content-Type, and a `.png` copy is published alongside it.

## Commands

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
```

`out/` is plain static output for GitHub Pages, Netlify, Vercel, or any file
server. Drop `output: "export"` from `next.config.ts` if you later want server
features.


