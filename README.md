# Sohana Rahaman Portfolio

A static-exportable portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Customize

Update the personal details, skills, projects, and timeline in
`src/config/portfolio.ts`. The contact form opens a prefilled email draft, so
the destination email can be changed there as well.

## Build for GitHub Pages

```bash
npm run build
```

The static site is written to `out/`. The repository is configured with
`output: "export"` and unoptimized images so the output can be published by
GitHub Pages or any static host.