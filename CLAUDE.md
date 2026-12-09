# DCP Labs Website

Public studio site for DCP Labs (https://www.dcplabs.app/). It presents the studio's apps (CareTail, CoinRelic, RoleForge, ServiceSphere, LearnLift AI, KinBrief) and SEO guide articles. It is a marketing site, not the source of those apps.

@PRODUCT.md
@BLOG_GUIDE.md

## Stack
- React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7, Framer Motion, GSAP, Lucide
- Static hosting on Vercel (`vercel.json`: clean URLs, redirects, `noindex` on `/labs-preview`)
- Vercel Analytics, loaded separately from the main route bundle

## Commands (Windows PowerShell: use `npm.cmd`)
- `npm.cmd run dev`: local dev server
- `npm.cmd run build`: `tsc -b` then `scripts/build-seo.mjs` (prerender/SEO output into `dist/`)
- `npm.cmd run lint`: ESLint
- `npm.cmd run preview`: preview the production build

Run `build` and `lint` before calling any change done. The build is what Vercel runs.

## Layout
- `src/App.tsx`, `src/PageRoutes.tsx`: routing
- `src/PageMeta.tsx`, `src/PageSeo.ts`, `src/seo/`: metadata and structured data
- `src/data/apps.ts`: product catalogue (names, URLs, store links)
- `src/content/blog/`: Markdown blog posts; `src/content/blog-publication.json` records legacy approval state
- `src/<product>/`: product-specific pages and interactive tools (caretail, coinrelic, learnlift, kinbrief, roleforge, servicesphere)
- `scripts/build-seo.mjs`, `scripts/published-blog.ts`: SEO build and published-post filtering

## Rules
- Blog posts publish only with `status: published` (see BLOG_GUIDE). Never mark a post published without Daniel's approval.
- Claims about products must be real and verifiable. No fabricated screenshots, metrics, reviews or scale signals.
- Every new post needs at least one natural internal link to its related app page.
- Keep redirects in `vercel.json` when renaming product routes, so existing SEO URLs don't break.
- Local logs (`*.log`, `.codex-*.log`, `output/`) are scratch output: don't commit them.
