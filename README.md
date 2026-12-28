# Michael Ekwere · Portfolio

Personal site. Vite + React 19 + TypeScript, Tailwind CSS v4, Motion for UI animation, GSAP ScrollTrigger for the pinned work showcase, Lenis for smooth scrolling.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve dist/
```

## Edit content

All copy, links, projects and experience live in `src/content/site.ts`. Components only render what is there.

## Images

Raw sources live in `assets-src/` (git-ignored: large PNGs and the original portrait). `npm run images` turns them into AVIF/WebP at two widths in `public/images/`. The script also crops captured browser chrome off a few screenshots; see `chromeTop` in `scripts/optimize-images.mjs`.

RetailStack screens were captured from the back office with demo data. The store name and account email were redacted at capture time.

## Deploy (Vercel or Netlify)

Import the repo. Build command `npm run build`, output directory `dist`. No server needed.

After the first deploy, change `og:image` in `index.html` to the absolute URL (e.g. `https://your-domain/og-image.jpg`). Some social sites ignore relative OG image paths.

## Motion and accessibility

- `prefers-reduced-motion`: no letter animation, parallax, horizontal pan or smooth scroll. The work section becomes a plain vertical list.
- Hover effects only run on fine pointers. Keyboard focus inside the pinned work section scrolls to the focused project.
