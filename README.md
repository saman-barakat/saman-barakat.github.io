# saman-barakat.github.io

Personal website of Saman Barakat, AI Engineer & Researcher — **https://saman-barakat.github.io/**

Built with React, TypeScript, Vite and Tailwind CSS. Every push to `main` is built and published to GitHub Pages automatically by GitHub Actions.

## Run locally

Requires Node.js 20 or newer.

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
},
```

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
