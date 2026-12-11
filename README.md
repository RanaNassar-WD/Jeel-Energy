# Jeel Energy

Jeel Energy is a Next.js App Router application.

## Project structure

```text
public/              Static files served from the site root
  assets/            Stylesheets, images, fonts, scripts, and video
src/
  app/               Routes and route-level UI
  components/        Shared UI, grouped by purpose
    common/
    footer/
    header/
    home/
  contexts/          React context providers
  fonts/             next/font definitions
  hooks/             Reusable React hooks
  locales/           TypeScript translation dictionaries
  services/          API clients and server-side request helpers
  types/             Shared TypeScript declarations
  utils/             Shared non-UI helpers
```

Keep route entry points (`page.tsx`, `layout.tsx`, and other Next.js
convention files) in `src/app`. Keep application source code in `src`, and
reserve `public` for files that need to be served directly by URL.

## Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Available scripts:

```bash
npm run dev
npm run lint
npm run build
npm run start
```
