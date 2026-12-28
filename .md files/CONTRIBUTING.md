# Contributing to Zyphuel

Thanks for your interest in improving Zyphuel — the on-demand doorstep fuel
delivery platform for Lahore, Pakistan. This guide covers how to get set up, the
conventions we use, and how to get a change merged.

By participating in this project you agree to follow our
[Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- **Report a bug** — open an issue with the bug report template.
- **Request a feature** — open an issue with the feature request template.
- **Improve documentation** — fixes to the README, `docs/`, or code comments.
- **Send a pull request** — bug fixes, accessibility improvements, performance
  work, translations, or new features that fit the product.
- **Report a security issue** — please do **not** open a public issue. Follow
  [SECURITY.md](SECURITY.md) instead.

For anything larger than a small fix, open an issue first so we can agree on the
approach before you invest time in the implementation.

## Development setup

### Prerequisites

- **Node.js** v18.0.0 or newer
- **npm** v9.0.0 or newer
- Git

### Steps

```bash
# 1. Fork the repository on GitHub, then clone your fork
git clone https://github.com/<your-username>/Zyphuel.git
cd Zyphuel

# 2. Install dependencies
npm install

# 3. Copy the example environment file and adjust if needed
cp .env.example .env

# 4. Start the dev server
npm run dev
```

Open <http://localhost:5173> — the app runs with Vite HMR.

### Useful commands

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Production build: client bundle, SSR bundle, prerender, IndexNow ping |
| `npm run preview` | Serve the production build locally |

> **Note:** `npm run build` also runs `node scripts/indexnow.js`, which pings
> search engines. Keep that in mind when building locally, and never commit
> generated secrets.

The offline analytics checks live in `tests/posthog-analytics/` and run through
the verifier, which injects a synthetic PostHog config and blocks network access:

```bash
node posthog-analytics.verify.mjs
```

There is currently no ESLint/Prettier configuration in the repository. Match the
style of the surrounding code — the codebase uses two-space indentation,
functional React components, and CSS custom properties for design tokens.

## Repository layout

```
src/
├── components/   # Reusable UI: header, footer, modals, toasts
├── context/      # React context providers
├── data/         # Fuel prices, services, app version registry
├── hooks/        # useSEO, useScrollReveal
├── pages/        # One component per route
├── utils/        # Barcode, invoice PDF, helpers
├── App.jsx       # Client router
├── entry-server.jsx
├── index.css     # Design tokens and global styles
└── main.jsx
public/           # Static assets, robots.txt, sitemap, llms.txt
scripts/          # Build, SEO, chart, and maintenance scripts
docs/             # Page-level docs, audits, reports, and the phase log
prerender.js      # Static HTML prerenderer (SSR build output → dist/)
```

## Coding guidelines

- **React 18 + Vite 5.** Use function components and hooks.
- **Routing** is handled by `react-router-dom`. Add new routes in `src/App.jsx`
  and mirror them in `vite.config.js` / `prerender.js` where route lists are
  declared.
- **SEO matters.** Every route should set a unique title, description, and
  canonical URL through `useSEO`. If you add a page, update the sitemap,
  `public/llms.txt`, and `docs/pages/`.
- **Documentation is part of the change.** Per `AGENTS.md`, every page has a
  matching file in `docs/pages/` (or `docs/pages/subpages/`) that must be updated
  in the same pull request.
- **Accessibility.** Interactive elements need keyboard support, visible focus
  states, and sensible ARIA labels. Test with a screen reader when you can.
- **Performance.** Avoid new heavy dependencies. Prefer CSS over JavaScript for
  animation, and lazy-load anything below the fold.
- **Business rules are not suggestions.** Pricing, fuel volume limits, delivery
  windows, and the 10:00 PM order cutoff are documented in `AGENTS.md` and the
  README. Changes to them need explicit maintainer approval.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) where possible:

```
feat: add generator refueling guide page
fix: correct delivery fee for 11L orders
docs: update contributing guide
perf: lazy-load below-the-fold sections
```

Keep the subject under ~72 characters, use the imperative mood, and explain the
*why* in the body when it is not obvious.

## Pull request process

1. **Branch** from `main`: `git checkout -b feat/short-description`.
2. **Keep it focused.** One logical change per pull request.
3. **Test locally.** Run `npm run build` and confirm the affected routes render.
   If you touched analytics, run the analytics checks.
4. **Update docs** — README, `docs/pages/`, `docs/changes.md`, and any report the
   change affects.
5. **Open the PR** using the template and fill in the summary, screenshots for
   visual changes, and test evidence.
6. **Sign off your work.** Add a `Signed-off-by: Your Name <you@example.com>`
   line to your commit message (`git commit -s`) to certify the
   [Developer Certificate of Origin](https://developercertificate.org/).
7. **Review.** A maintainer will review, request changes if needed, and merge.

Please do not force-push to a branch under review unless asked — it makes review
harder. Squash merging is enabled, so your branch history can stay as-is.

## Licensing of contributions

Zyphuel is licensed under the [Apache License 2.0](LICENSE). By submitting a pull
request you agree that your contribution is your original work and is licensed
under the same terms, and you grant the project the rights described in
Section 5 of the license. Do not submit code you cannot license this way.

## Questions

Open an issue or email **m.daniyalkhan490@gmail.com**. For security matters, use
the private process in [SECURITY.md](SECURITY.md).
