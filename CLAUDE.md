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

One page with anchor links in a sticky top bar (Profile, Publications,
Education, Experience, Projects, Hackathons):

Profile (name, location, email · CV · GitHub · LinkedIn, then a short
one-paragraph bio, condensed at the user's request on 2026-12-15; headshot
`public/bibek-gyawali.jpg` on the right, added 2026-12-20) →
Research Interests → Publications (grouped as in the CV: Journal articles,
Conference papers, Under review) → Education → Experience → Projects →
Hackathons → Awards.

- The format follows an academic one-page homepage (the user chose
  sauravkatwal17.com.np as the model, 2026-12-15). Keep it: no skills lists,
  test scores, or language sections (they are in the CV PDF).
- Experience matches the CV: Kingsoft, then the independent research (one
  labelled group of bullets per paper), then CellApp. The research entry is
  headed "Independent research" with no role line under it (user's request,
  2026-12-15), no affiliation line and no supervisor.
- Research interests match the CV: LLM inference and high-performance
  computing. No memory-systems interest.
- "Projects" on the homepage shows only slugs in `featured` in `app/page.tsx`;
  everything else lives on `/projects`.
- Hackathons stay a separate section (user's request).
- Publications: title (title case), full author names (`*Bibek Gyawali*` marks
  the user, rendered bold), then venue and status with links.
- Each publication has an optional `preprint` (link and host), shown as
  "[Preprint, ResearchGate]" or "[Preprint, SSRN]"; use a doi.org URL when
  there is a DOI. All four preprint links came from the user (2026-12-15).
  ResearchGate refuses automated fetches, so only add links the user gives.

## Typography and styling

- Keep it a plain, compact professor-style homepage (user's request,
  2026-12-15): Source Serif 4 only (via `next/font`, variable `--font-serif`),
  15px body at optical size "opsz" 14 (default thin strokes were hard to read;
  18px and then 16px felt too big), bold sentence-case section headings over a light rule,
  round bullets on every list (interests, publications, bullets, hackathons,
  awards), compact spacing. Column 40rem. Keep long text
  (authors, venues) in the body colour and roman, not grey or italic. The type roles and spacing
  steps are listed at the top of `app/globals.css`; reuse them rather than
  adding one-off sizes. Text is ragged right, never justified.
- Entries: title (600) with place in muted text, date on the right, role in
  italics, round bullets. Linked titles keep the text colour with a faint
  underline.
- Styles are plain classes in `app/globals.css` (`@layer components`), with
  element defaults in `@layer base`. Keep it that way: unlayered rules override
  Tailwind utilities.
- `*text*` in content renders bold; `[label](url)` renders a link.
- Colours are CSS variables (`--bg`, `--text`, `--muted`, `--link`, `--rule`,
  `--hair`) on `:root[data-theme]`. Light is the default; dark only when the
  visitor picks it. Check both themes.

## Checking changes

- `npm run build` must pass.
- Look at the result, not just the build: screenshot desktop (1280px) and phone
  (390px) widths, light and dark. When serving `out/` with a plain static
  server, project pages are at `/projects/<slug>.html`.
- Do not commit unless asked.
