# rohitkf.dev

Portfolio of Rohit Kochikkat Francis, AI engineer. A single page with a
scroll-driven WebGL point cloud behind it: 26,000 points that re-form into a
different mathematical shape for each section.

## Stack

| Area      | Choice                                                         |
| --------- | -------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Cache Components, Turbopack), React 19 |
| Language  | TypeScript, strict                                             |
| Styling   | Tailwind CSS 4, tokens in `app/globals.css`                    |
| 3D        | three.js, one custom shader (`components/scene`)               |
| Motion    | GSAP (ScrollTrigger, SplitText) + Lenis smooth scrolling       |
| Content   | Contentful for projects; everything else in `lib/`             |
| Hosting   | Vercel, with Analytics and Speed Insights                      |

## Run it

```bash
corepack enable
```

```bash
pnpm install
```

```bash
pnpm dev
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm typecheck`,
`pnpm format`.

## Environment

Copy `.env.example` to `.env.local`.

| Variable                  | Required | Purpose                                          |
| ------------------------- | -------- | ------------------------------------------------ |
| `CONTENTFUL_SPACE_ID`     | No       | Space holding the `productPage` entries          |
| `CONTENTFUL_ACCESS_TOKEN` | No       | Content Delivery API token                       |
| `CONTENTFUL_ENVIRONMENT`  | No       | Defaults to `master`                             |
| `NEXT_PUBLIC_SITE_URL`    | No       | Canonical URL; defaults to `https://rohitkf.dev` |

Without the Contentful variables the work section shows a short built-in
project list, so a fresh clone still runs.

## Editing content

| To change                     | Edit                                            |
| ----------------------------- | ----------------------------------------------- |
| Name, role, email, links      | `lib/site.ts`                                   |
| "Open to work" badge and copy | `openToWork` in `lib/site.ts`                   |
| Journey, skills, recognition  | `lib/content.ts`                                |
| Projects                      | Contentful (`productPage` entries)              |
| CV download                   | Replace `public/rohit-kf-cv.pdf`                |
| Colours and fonts             | `@theme` in `app/globals.css`, `app/layout.tsx` |

Projects are cached and refreshed about once an hour, so publishing in
Contentful needs no redeploy. They are shown lowest "Featured order" first;
entries without a number come after the numbered ones.

## How the motion works

- **Point cloud** (`components/scene`). `shapes.ts` generates six target
  shapes of equal size: a sinc surface, a Lorenz attractor, a double helix,
  four clusters, a polar grid and a torus. The vertex shader blends between
  neighbouring shapes; `point-cloud.ts` maps scroll position to that blend.
  Sections opt in with `data-scene`, in the same order as the shapes.
- **Page motion** (`components/motion/ScrollAnimations.tsx`). Sections stay
  server components and opt in with data attributes (`data-split`,
  `data-reveal`, `data-scrub-words`, …), documented at the top of that file.
- **Preloader** waits for fonts and the scene, then fires an `intro:done`
  signal (`lib/signals.ts`) that starts the hero animation and the cloud's
  reveal.

Nothing is hidden in CSS waiting for JavaScript. With scripts disabled, or
with `prefers-reduced-motion`, the page renders complete and static. three.js
is loaded on demand and the site works without WebGL.
