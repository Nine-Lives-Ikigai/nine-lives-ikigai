# Nine Lives Ikigai

React 19 + TypeScript + Vite website.

## Requirements

- Node.js ^20.19.0 or >=22.12.0
- npm 10+

## Setup
```bash
npm install
npm run dev
```

## Commands

- `npm run dev` - Start dev server
- `npm run build` - Type-check and build for production
- `npm run preview` - Preview production build
- `npm run type-check` - Run TypeScript type checking only
- `npm run lint` - Lint with oxlint

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, builds and deploys the site to GitHub Pages.

## Tech Stack

- React 19
- TypeScript 7
- Vite 8
- React Router 7.7.0
- Sass 1.89.2

## Node Version

This project uses `.nvmrc` to specify Node version. Run `nvm use` to switch to the correct version.