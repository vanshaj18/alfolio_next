# Vanshaj Kerni Portfolio - Next.js Version

This is a Next.js replica of the Jekyll academic portfolio website.

## Getting Started

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

To build for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The output will be in the `out` directory (static export).

### Deploy

Since this is configured as a static export (`output: 'export'` in `next.config.js`), you can deploy the `out` directory to any static hosting service:

- GitHub Pages
- Netlify
- Vercel
- AWS S3
- etc.

## Project Structure

```
new_version/
├── app/                    # Next.js app router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── blog/               # Blog pages
│   ├── projects/           # Project pages
│   └── ...
├── components/             # React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Social.tsx
│   └── ...
├── content/                # Markdown content files
│   ├── posts/              # Blog posts
│   ├── news/               # News items
│   ├── projects/           # Project descriptions
│   └── pages/              # Page content
├── lib/                    # Utility functions
│   ├── config.ts           # Site configuration
│   ├── markdown.ts         # Markdown processing
│   └── types.ts            # TypeScript types
├── public/                 # Static assets
│   └── assets/             # Images, JS, PDFs
└── styles/                 # SCSS styles
    ├── main.scss
    └── _*.scss             # SCSS partials
```

## Content Migration

To migrate content from the Jekyll site:

1. Copy markdown files from `_posts/` to `content/posts/`
2. Copy markdown files from `_news/` to `content/news/`
3. Copy markdown files from `_projects/` to `content/projects/`
4. Copy markdown files from `_pages/` to `content/pages/`
5. Copy `_bibliography/papers.bib` to `content/bibliography/papers.bib`
6. Copy images from `assets/img/` to `public/assets/img/`
7. Copy PDFs from `assets/pdf/` to `public/assets/pdf/`

## Features

- ✅ Static site generation
- ✅ Markdown support with frontmatter
- ✅ Dark mode toggle
- ✅ Responsive design
- ✅ Math rendering (MathJax)
- ✅ Image zoom (medium-zoom)
- ✅ Masonry layout for projects
- ✅ Blog with pagination support
- ✅ Publications bibliography

## Configuration

Edit `lib/config.ts` to customize site settings, social links, and feature flags.

## Notes

- This is a static export, so some Next.js features (like API routes) are not available
- The site uses Bootstrap 4.6.1 and MDBootstrap 4.20.0 for styling
- JavaScript libraries are loaded via CDN in the Scripts component
- Markdown processing uses remark and rehype
