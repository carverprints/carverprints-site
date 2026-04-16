# CarverPrints Site — AI Agent Context Guide

## What This Project Is

The **CarverPrints Publishing** website — a static Astro site deployed to
`carverprints.github.io/carverprints-site/` (or a custom domain TBD). It
showcases all CarverPrints / Herbie's Puzzles books (word search, sudoku,
cryptograms, and future verticals), with links to Amazon listings, QR
solution pages, and interactive puzzle previews.

**Tech stack:** Astro 5 + Tailwind CSS v4 + GSAP for scroll animations + 
Astro View Transitions for page transitions. Pure static output — no
server runtime. Deployed via GitHub Pages.

**Brand:** CarverPrints Publishing / Herbie's Puzzles. Large print puzzle
books for adults and seniors. Warm, professional, accessible. Minimum 18px
body text. High contrast. No thin weights. Cream-warm palette, not cold
clinical white.

## How Content Works

Books live as Markdown files in `src/content/books/`. Each file has typed
frontmatter (validated by Zod schema at build time). To add a new book,
drop a `.md` file in that folder with the correct frontmatter, add a cover
image to `public/covers/`, and rebuild. The site auto-generates:

- A card in the book grid on the home page
- A dedicated `/books/[slug]` page with full description + Amazon CTA
- An entry in the sitemap

## Design Principles

1. **Senior-friendly.** Body text 18px+. Book covers are large. CTAs are
   obvious. No tiny fonts, no low-contrast text, no hover-only info.
2. **Amazon funnel.** Every page funnels to an Amazon listing. No direct
   checkout. Primary CTA: "Buy on Amazon." Secondary: solution page link.
3. **Warm professional.** Cream/off-white backgrounds, charcoal text,
   accent gold (#F59E0B). Not cold minimalist.
4. **Static + fast.** Lighthouse 100/100/100/100. No JS except for one
   GSAP scroll reveal on the hero and View Transitions. Under 200KB total
   first paint for every page.
5. **Animate tastefully.** Scroll-triggered fade+rise on sections. Hover
   lift on book cards. View Transitions between pages. No Lottie, no
   parallax hero, no cursor followers.

## Key Paths

- `src/content/books/` — book Markdown files (the CMS)
- `src/content/config.ts` — Zod schema for book frontmatter
- `src/layouts/Base.astro` — root layout (head, nav, footer)
- `src/pages/index.astro` — home page
- `src/pages/books/[...slug].astro` — dynamic book detail pages
- `src/styles/global.css` — Tailwind imports + custom utilities
- `public/covers/` — book cover images (optimized via Astro)
- `astro.config.mjs` — Astro config (site URL, integrations)

## Amazon + External Links

- Author page: `https://www.amazon.com/stores/CarverPrints-Publishing/author/B0GX42S53N`
- Individual book URLs: `https://www.amazon.com/dp/<ASIN>` (see ~/revenue-engine/data/published_books.json for the ASIN map)
- Solution pages: `https://carverprints.github.io/puzzle-solutions/<slug>/`
- Amazon Associates tag: `{{AMAZON_ASSOCIATES_TAG}}` (placeholder — replace globally when Logan supplies his tag)

## Building + Deploying

```bash
cd ~/carverprints-site
npm run dev      # local dev server at localhost:4321
npm run build    # static output to dist/
# deploy dist/ to GitHub Pages via gh-pages branch or GitHub Actions
```

## Memory for Future Sessions

When modifying this site in future Claude Code sessions:
1. Read this file first.
2. Read `src/content/config.ts` for the current book schema.
3. Run `npm run dev` to preview before committing.
4. Match existing patterns — don't redesign unless Logan asks.
5. Every new book = one `.md` file + one cover image. Nothing else.
6. The site should ALWAYS build. If a build breaks, fix it before moving on.
