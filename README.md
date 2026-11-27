# Piolo Lingo — Portfolio

A personal developer and designer portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create and run a production build with:

```bash
npm run build
npm start
```

## Portfolio content

Update profile details, social links, skills, certifications, achievements, and project data in `lib/data.ts`. Place portfolio images and other static assets in `public/`.

The GitHub contribution grid loads public activity through the app's `/api/github-contributions/[username]` endpoint. The server caches feed data for 15 minutes; no GitHub login is needed.
