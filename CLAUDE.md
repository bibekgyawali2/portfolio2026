@AGENTS.md

# Portfolio site: working rules

Personal academic homepage for Bibek Gyawali, aimed mainly at graduate admissions
readers. Next.js static export (`output: "export"`), Tailwind v4. Content lives in
`content/`; pages in `app/`; shared pieces in `components/`.

## Source of truth

- The CV in the sibling folder `../CV/Bibek_Gyawali_CV.tex` (PDF next to it) is the
  source of truth for facts and wording. When the CV changes, update the site to match.
- The site may carry extra detail the CV leaves out (hackathons, older projects,
  project pages), but it must never contradict the CV.
- `public/Bibek_Gyawali_CV.pdf` is a copy. After the CV is rebuilt, copy the new PDF
  over it with the same filename. Read the PDF before publishing it.

## Content rules

- Every claim must be checkable: in the CV, a public repo, a live site, a store
  listing, a certificate link, or a DOI/preprint. If you cannot point to where a
  reader could verify it, cut it.
- Before describing a project with a repo, read the repo. Describe what the code
  does, not what it could do. Report numbers exactly as the code or paper gives them.
- No marketing language: no "autonomous", "end-to-end", "seamless", "rigorous",
  "cutting-edge", "eliminates hallucination", "intelligence platform", and no
  claims about how a field or market behaves in general.
- No figures that drift over time (download counts, ratings, review counts) unless
  the user asks for them.
- Plain verbs, short sentences. Present tense for the current job, past tense for
  earlier work. First person in the bio.
- Ask before changing a factual claim, a date, or anything the user edited by hand.
  Education dates are deliberately left blank on the site: do not fill them in
  without asking.

## Structure (homepage order)

Bio + contact buttons (Email, GitHub, LinkedIn, CV) → Research interests →
Publications → Research experience → Education → Work experience →
Selected projects → Hackathons → Awards.

- Keep it like an academic homepage: no skills lists, test scores, or language
  sections (they are in the CV PDF).
- "Selected projects" shows only slugs in `featured` in `app/page.tsx`; everything
  else lives on `/projects`.
- Hackathons stay a separate section (user's request).
- Publications: title, then authors (`*Gyawali, B.*` marks the user's name, rendered
  bold), then venue · status, linked to the DOI/preprint/verification page.

## Typography and styling

- Fonts: Geist (sans) for text, Geist Mono for dates, labels, section headings, nav.
- Element defaults (`h1–h6`, `p`, `em`, `code`) live inside `@layer base` in
  `app/globals.css`. Keep it that way: unlayered element rules override Tailwind
  utilities and silently break component spacing and type.
- `*text*` in content renders as `<em>`; inside entries and project bodies it is
  styled bold (`[&_em]:not-italic [&_em]:font-semibold`), matching the CV's bold labels.
- Entries (`components/Entry.tsx`) and lists (`components/DataList.tsx`) share one
  grid: `grid-cols-[10.5rem_1fr] gap-x-7`. Keep new list-like components on it.
- Use the colour tokens (`ink`, `ink-soft`, `ink-faint`, `accent`, `rule`); check both
  light and dark themes.

## Checking changes

- `npm run build` must pass.
- Look at the result, not just the build: screenshot desktop (1280px) and phone
  (390px) widths, light and dark. Sections fade in on scroll, so scroll the page
  before taking a full-page screenshot. When serving `out/` with a plain static
  server, project pages are at `/projects/<slug>.html`.
- Do not commit unless asked.
