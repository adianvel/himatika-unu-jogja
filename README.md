# HIMATIKA UNU Jogja Website

Website resmi Himpunan Mahasiswa Informatika Universitas Nahdlatul Ulama Yogyakarta.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Motion

## Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm

## Setup & Run Locally

1. Clone repository
2. Install dependencies
3. Start development server

Use these commands:

`npm install`

`npm run dev`

App will run at:

`http://localhost:3000`

## Available Scripts

- `npm run dev` → run development server
- `npm run build` → production build to `dist/`
- `npm run preview` → preview production build
- `npm run lint` → TypeScript type-check (`tsc --noEmit`)

## Project Structure

- `src/` → application source code
- `src/components/` → shared components (navbar, footer, fade-in)
- `src/components/sections/` → page sections (hero, sambutan, tentang, proker, mitra, kontak)
- `public/images/` → static image assets

## Deployment

Build first:

`npm run build`

Then deploy the generated `dist/` folder to your hosting provider (Vercel, Netlify, Firebase Hosting, etc.).
