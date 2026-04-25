# Kevin Gerard Thomas Portfolio

Personal portfolio site built with Astro and Tailwind CSS.

## Stack

- Astro 6
- Tailwind CSS 4
- Static site output
- Netlify-ready deployment

## Local Development

This project expects Node `22.12.0` or newer.

```sh
npm install
npm run dev
```

## Scripts

- `npm run dev` starts the local dev server
- `npm run build` creates the production build in `dist/`
- `npm run preview` previews the built site locally
- `npm run astro` passes commands through to the Astro CLI

## Content Locations

- `src/data/content.ts` stores the bio, contact details, skills, and project metadata
- `src/pages/index.astro` renders the landing page
- `src/pages/projects.astro` renders the projects gallery
- `src/pages/resume.astro` renders the resume page
- `src/components/Chatbot.astro` contains the on-page portfolio assistant
- `public/projects/` contains project thumbnails
- `public/resume.pdf` is the downloadable resume

## Deployment

`netlify.toml` is configured to publish the static output from `dist/` using `npm run build`.
