# Arya Basgilano · Creative Portfolio

Modern aesthetic portfolio website built with React, TypeScript, Vite, and Tailwind CSS v4.

## Tech Stack

- **React 19** — UI framework
- **TypeScript 5** — Type safety
- **Vite 7** — Build tool
- **Tailwind CSS v4** — Utility-first styling
- **vite-plugin-singlefile** — Bundles output into a single HTML file

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

Output is in the `dist/` directory as a single self-contained `index.html`.

### Preview Build

```bash
npm run preview
```

## Project Structure

```
├── index.html          # Entry HTML
├── src/
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # React entry point
│   ├── index.css       # Global styles
│   └── utils/
│       └── cn.ts       # Class name utility
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── package.json
```

## Deployment

The build output (`dist/index.html`) is a single file — deployable to any static host (GitHub Pages, Netlify, Vercel, etc.) without additional configuration.
# cv-web-v2
