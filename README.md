# Saman Barakat — Personal Website

Source code for **https://saman-barakat.github.io/** — the personal website of Saman Barakat, Software Engineering Researcher and AI Engineer.

Built with **React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion and Lucide icons**. Fully static: no server, no database, no paid services. Deployed automatically to GitHub Pages by GitHub Actions.

---

## Features

- Pages: **Home, About, Projects (+ detail pages), Publications, Blog (+ article pages), Contact**
- Light / dark theme — follows the system setting on first visit, remembers the visitor's choice
- Subtle animations that switch off automatically for visitors who prefer reduced motion
- Project filtering by category and search
- Publications grouped by year, with search, year/type filters, copy-citation, per-paper BibTeX and **Export BibTeX**
- Markdown blog with syntax highlighting, tables, images, tags, categories and reading time
- Contact page with mailto fallback, or a real form via a free service (Formspree) if you add an endpoint
- SEO: per-page titles and descriptions, Open Graph / LinkedIn preview image, JSON-LD, `sitemap.xml`, `robots.txt`, favicon
- Every route is pre-generated as its own `index.html`, so direct links and refreshes work on GitHub Pages

---

## Quick start

Requires **Node.js 20+** (22 recommended).

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:5173
npm run build      # type-check and build the production site into dist/
npm run preview    # preview the production build locally
```

---

## Deploying to GitHub Pages

The repository `saman-barakat/saman-barakat.github.io` is a *user site*, so the website is served from the domain root (`base: '/'` in `vite.config.ts`).

1. Copy all files from this project into the repository (keep the `.github` folder and `.gitignore`).
2. Commit and push to the `main` branch:
   ```bash
   git add .
   git commit -m "New website"
   git push origin main
   ```
3. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions** (one-time step).
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site. Progress is visible in the **Actions** tab; the site is live a minute or two later.

From then on, **every push to `main` redeploys the site automatically.**

> If you ever move the site to a project repository (e.g. `github.com/saman-barakat/website`), change `base` in `vite.config.ts` to `'/website/'` and update `SITE` in `scripts/postbuild.mjs`.

---

## Updating content

All content lives in `src/data/`, `src/content/` and `public/`. You never need to edit React components to update the site.

| What | Where |
| --- | --- |
| Name, titles, intro, biography, email, location, languages, CV link, contact form | `src/data/profile.ts` |
| Social / academic links (GitHub, LinkedIn, Scholar, Medium, X) | `socialLinks` in `src/data/profile.ts` |
| Home page highlights and interest cards | `highlights`, `interests` in `src/data/profile.ts` |
| Projects | `src/data/projects.ts` |
| Publications | `src/data/publications.ts` |
| Experience and education | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Blog post list | `src/data/blog.ts` |
| Blog post text | `src/content/blog/*.md` |
| Navigation menu | `src/data/navigation.ts` |
| Portrait | `public/images/profile/portrait.webp` and `portrait.jpg` |
| Project images | `public/images/projects/` |
| Blog images | `public/images/blog/` |
| CV (PDF) | `public/cv/Saman_Barakat_CV.pdf` |
| Social preview image (1200×630) | `public/og-image.png` |
| Colours | CSS variables at the top of `src/index.css` |

### Add a project

Copy an entry in `src/data/projects.ts` and edit it:

```ts
{
  slug: 'my-new-tool',                       // URL: /projects/my-new-tool
  title: 'My New Tool',
  summary: 'One-sentence description for the card.',
  description: ['First paragraph…', 'Second paragraph…'],
  highlights: ['Feature one', 'Feature two'],
  categories: ['AI Engineering', 'Open Source'],
  tech: ['Python', 'FastAPI'],
  status: 'Active',
  year: '2027',
  image: '/images/projects/my-new-tool.png',
  featured: false,                           // true = show on the home page
  links: {
    github: 'https://github.com/saman-barakat/my-new-tool',
    demo: '',                                // empty = button hidden
    docs: '',
    paper: '',
  },
},
```

Only link buttons with a URL are shown. A project with a `demo` URL gets a prominent **Live Demo** button automatically.

### Add a publication

Add a record to `src/data/publications.ts`. It is grouped by year, filtered, searched and exported to BibTeX automatically.

```ts
{
  id: 'barakat2027example',                  // also the BibTeX key
  title: 'Paper title',
  authors: ['Saman Barakat', 'Segura, S.'],   // your name is highlighted automatically
  year: 2027,
  venue: 'Full venue name',
  venueShort: 'ABC 2027',
  type: 'Conference',                        // Journal | Conference | Workshop | Tool Demo | Preprint
  publisher: 'Springer',
  doi: '10.xxxx/xxxxx',
  url: 'https://…',
  pdf: '/papers/my-paper.pdf',               // optional — put the file in public/papers/
  abstract: 'Optional short summary.',
  project: 'my-new-tool',                    // optional — links to a project page
},
```

### Publish a blog post

1. Create `src/content/blog/my-post.md` and write normal Markdown (no front matter needed).
2. Register it in `src/data/blog.ts`:
   ```ts
   {
     slug: 'my-post',                        // must match the file name
     title: 'My post title',
     description: 'One or two sentences for the card and search engines.',
     date: '2027-01-15',
     category: 'LLMs',
     tags: ['LLMs', 'Evaluation'],
     image: '/images/blog/my-post.png',      // optional
   },
   ```
3. Commit and push.

Reading time, the article page, filters and the sitemap entry are generated automatically. Add `draft: true` to hide a post without deleting it.

The three posts marked `example: true` are samples and are labelled **Example** on the site. Delete them (the entry and the `.md` file) once you publish your own.

### Enable the contact form

GitHub Pages cannot send email on its own. By default the form opens the visitor's email app with the message filled in (mailto). To receive messages directly:

1. Create a free form at [formspree.io](https://formspree.io).
2. Paste its endpoint into `contactFormEndpoint` in `src/data/profile.ts`, e.g. `'https://formspree.io/f/abcdwxyz'`.

### Change an icon

Interest cards and skill groups refer to icons by name (`'BrainCircuit'`, `'Database'`, …). To use another icon from [lucide.dev](https://lucide.dev/icons), import it in `src/lib/icons.ts` and add it to `iconMap`.

---

## Project structure

```
.github/workflows/deploy.yml   GitHub Actions build & deploy
public/                        Static files copied as-is (images, CV, favicon, robots.txt)
scripts/postbuild.mjs          Per-route pages, 404.html and sitemap.xml
src/
  data/                        ← all editable content
  content/blog/                ← blog posts in Markdown
  components/                  Reusable UI (header, footer, cards, …)
  pages/                       One component per page
  hooks/                       Theme and SEO helpers
  lib/                         Utilities (BibTeX, blog loader, icons)
  index.css                    Theme tokens and global styles
index.html                     HTML shell, meta tags, Open Graph
vite.config.ts                 Build configuration (base path)
```

---

## Notes on the initial content

- Biography, experience, education, skills and all 14 publications come from the CV.
- Publication links are the ones in the CV; DOIs are listed only where the DOI is part of that link.
- Project repository, demo and documentation links come from the CV's Projects section and the IDL project website.
- Project illustrations in `public/images/projects/` are simple custom SVGs; replace them with screenshots whenever you like.
