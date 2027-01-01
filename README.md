# saman-barakat.github.io

Personal website of Saman Barakat, AI Engineer & Researcher — **https://samanbarakat.com/**

Built with React, TypeScript, Vite and Tailwind CSS. Every push to `main` is built and published to GitHub Pages automatically by GitHub Actions.

## Run locally

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Updating content

All content is in `src/data/` and `public/`. Edit a file, commit, push — the site updates in a couple of minutes.

| To change | Edit |
| --- | --- |
| Name, title, intro, bio, status line, email, social links, highlights | `src/data/profile.ts` |
| Projects | `src/data/projects.ts` |
| Publications | `src/data/publications.ts` |
| Experience and education | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Blog posts | `src/data/blog.ts` |
| Portrait | `public/images/profile/` |
| CV | `public/cv/Saman_Barakat_CV.pdf` |
| Project images | `public/images/projects/` |

### Add a project

Add an entry to `src/data/projects.ts`. Link buttons only appear for links that are filled in; `featured: true` also shows it on the home page.

```ts
{
  slug: 'my-project',                 // page URL: /projects/my-project
  title: 'My Project',
  summary: 'One sentence for the card.',
  description: ['Paragraph one.', 'Paragraph two.'],
  categories: ['AI Engineering'],
  tech: ['Python', 'FastAPI'],
  status: 'Active',
  image: '/images/projects/my-project.png',
  featured: true,
  links: { github: 'https://github.com/…', demo: '', docs: '', paper: '' },
  seoTitle: 'My Project: what it does',      // search result title, optional
  seoDescription: 'Up to 155 characters.',   // search result text, optional
},
```

### Project animations

The project illustrations are animated with [Remotion](https://www.remotion.dev/).
The scenes live in `animations/`, which has its own dependencies; the website only
uses the rendered files in `public/animations/`, set per project with `animation`
in `src/data/projects.ts`. Leave that field out to show a still image.

```bash
cd animations
npm install
npm run studio               # preview and edit
npm run render               # render all, or: npm run render -- idlgen
```

Each scene starts and ends on the same picture as the SVG in
`public/images/projects/`, so update both when you change one.

### Add a publication

Add an entry to `src/data/publications.ts`. It is grouped by year and included in search, filters and BibTeX export automatically.

```ts
{
  id: 'barakat2027example',           // also the BibTeX key
  title: 'Paper title',
  authors: ['Saman Barakat', 'Segura, S.'],
  year: 2027,
  venue: 'Full venue name',
  type: 'Conference',                 // Journal | Conference | Workshop | Tool Demo | Preprint
  url: 'https://…',
},
```

### Add a blog post

**Published on Medium or elsewhere** — add an entry to `src/data/blog.ts` with `externalUrl`:

```ts
{
  slug: 'my-article',
  title: 'My article',
  description: 'One sentence for the card.',
  date: '2027-01-15',
  category: 'LLMs',
  tags: ['LLMs', 'RAG'],
  externalUrl: 'https://medium.com/…',
  publisher: 'Medium',
},
```

**Hosted on this site** — write `src/content/blog/my-article.md` in Markdown, then add the same entry without `externalUrl`. The article page is created automatically.

### Status line on the home page

The line above your name (green dot) is `currently` in `src/data/profile.ts`. Set it to `''` to hide it.

### Contact form

By default the form opens the visitor's email app. To receive messages directly, create a free form at [formspree.io](https://formspree.io) and paste its endpoint into `contactFormEndpoint` in `src/data/profile.ts`.

### English and Spanish

The EN / ES switcher in the header changes the language without navigating away
from the current page. English is the default; the last selection is remembered
in the browser. Shared URLs, project slugs, filter parameters and BibTeX metadata
are language-independent.

The Spanish dictionary lives in `src/i18n/translations.ts`. For new or updated
content, add an English source string and its Spanish translation there. Components
use `useLanguage().t(text)` to read the selected translation, falling back to
English when one is missing. Dates are formatted using the selected locale.
Publication titles retain the original English title below the Spanish translation,
and citations always use the original bibliographic data. External articles and
the CV PDF remain in their original language.

`npm run verify:i18n` (Node.js 22.18+, also part of the build) checks that the
portfolio content, interface text and search titles have Spanish translations.

## Search engine optimization and languages

English is published at `/` and Spanish at `/es/`. The language selector links to
real crawlable URLs, not a local-storage variant. Each build statically renders
all eligible pages using React and assigns unique metadata, canonical URLs and
reciprocal language alternates. English-only local Markdown articles are indexed
only in English until their content is translated. External article cards still
link directly to their original publishers.

`npm run build` rebuilds `dist/sitemap.xml`, `dist/robots.txt`, the HTML and
structured data from the project data, and runs `npm run verify:seo` to check
canonical URLs, language pairs, sitemap entries, the 404 page and Bing verification.
The canonical origin is `profile.siteUrl` in `src/data/profile.ts`. Keep the
custom domain and the `CNAME` file aligned with that value.

## Analytics

The shared HTML template initializes Google Tag Manager container `GTM-TN4MXWFW`
with basic consent mode: it loads only after an analytics opt-in. Advertising
consent defaults remain denied. Visitors can revise their choice using the
English/Spanish footer control. The choice is stored locally for 180 days.
Configure and publish a Google Analytics tag with the appropriate GA4 destination
in GTM, and verify single-page navigation in Tag Assistant and Analytics Realtime.
`npm run verify:analytics` checks the consent logic and generated pages.
