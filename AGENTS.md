# Agent guide

Personal portfolio for Rohit K F, live at https://rohitkf.dev. Single-page
site with a scroll-driven three.js point cloud behind the content.

## Stack

- Next.js 16 (App Router, `cacheComponents`), React 19, TypeScript (strict)
- Tailwind CSS 4, configured in CSS (`@theme` in `app/globals.css`)
- three.js (no React Three Fiber), GSAP with ScrollTrigger and SplitText, Lenis
- pnpm 10. Always run it as `corepack pnpm`; the bare `pnpm` on some machines
  is an older major version.

## Commands

| Task             | Command                   |
| ---------------- | ------------------------- |
| Install          | `corepack pnpm install`   |
| Dev server       | `corepack pnpm dev`       |
| Lint             | `corepack pnpm lint`      |
| Typecheck        | `corepack pnpm typecheck` |
| Production build | `corepack pnpm build`     |
| Format check     | `corepack pnpm format`    |

There is no test suite. Lint, typecheck and build must all pass before a
change is pushed.

## Where things live

| Path                   | What it holds                                             |
| ---------------------- | --------------------------------------------------------- |
| `lib/site.ts`          | Name, role, email, links, section list, "open to work"    |
| `lib/content.ts`       | Journey, skills and recognition copy                      |
| `lib/projects.ts`      | Projects loader (Contentful delivery API via `fetch`)     |
| `components/scene/`    | The point cloud: shapes, shaders, renderer                |
| `components/motion/`   | Preloader, smooth scroll, data-attribute scroll animation |
| `components/sections/` | One file per page section                                 |
| `components/layout/`   | Header and the fixed bottom figure labels                 |

## Conventions

- **Projects come from Contentful**, content type `productPage`. They are
  sorted by the "Featured order" field, lowest first, unnumbered last. Edit
  project content there, not in code. `fallbackProjects` in `lib/projects.ts`
  is only shown when the Contentful variables are missing.
- **Section order is tied to the 3D shapes.** `sections` in `lib/site.ts`
  must stay in the same order as the shapes in `components/scene/shapes.ts`.
- **Animation is declared with data attributes** (`data-reveal`, `data-split`,
  `data-scrub-words`, `data-speed`, ...) handled in
  `components/motion/ScrollAnimations.tsx`. Prefer those over one-off GSAP
  code in a component.
- **Respect reduced motion.** New motion goes inside the `MOTION_OK`
  `gsap.matchMedia` branch so the page stays static for those users.
- **No `new Date()` or other request-time values in server components.** The
  page is prerendered with Cache Components and they break the build.
- **Cached data uses `"use cache"`** with `cacheLife` and `cacheTag`, not
  route-segment `revalidate`.
- Do not format `pnpm-lock.yaml` with Prettier; let pnpm write it.
- Never commit secrets. Environment variables are listed in `.env.example`.

## Shipping changes

The owner has given standing permission for this workflow. Do it without
asking first:

1. Work on a feature branch, never directly on `main`.
2. Run lint, typecheck and build. Fix failures before pushing.
3. Push the branch and open a pull request against `main` with a short
   summary and what was tested.
4. Wait for the Vercel preview check on the pull request to pass.
5. Merge the pull request (merge commit).
6. After the production deployment finishes, load https://rohitkf.dev and
   confirm the change is live and the page has no console errors.

Stop and ask instead of merging when:

- the Vercel check or any local check fails and the fix is not obvious;
- the change deletes user content, rewrites git history, or changes
  environment variables, DNS, or billing-related settings;
- the pull request was opened by someone else.

Merging deploys to production, so report what was merged and what was
verified once it is live.
