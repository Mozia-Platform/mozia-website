<p align="center">
  <img src="public/brand/mozia-icon.svg" alt="Mozia logo" width="72" height="72">
</p>

<h1 align="center">Mozia Website</h1>

<p align="center">
  The marketing site for Mozia Platform.<br>
  <strong>Your Backend. Your Database. Your Hosting.</strong>
</p>

This repository holds the public website for Mozia, served at **https://mozia.zossia.com**:
the home page, pricing (Mozia Core and the upcoming Mozia Cloud), examples, open source, roadmap,
community, support, sponsorship and privacy. The documentation
([`Mozia-Platform/mozia-docs`](https://github.com/Mozia-Platform/mozia-docs)) is served on
the same origin at **/docs/**, and `deploy/` ships both together. The product itself,
Mozia Core, lives in [`Mozia-Platform/mozia-core`](https://github.com/Mozia-Platform/mozia-core).

## Stack

| | |
|---|---|
| Framework | Next.js 16.4.6 (App Router), React 19.2.3, React Compiler |
| Styling | Tailwind CSS 4, design tokens in `src/app/globals.css` |
| Fonts | Manrope and JetBrains Mono, via `next/font/google` (downloaded at build time, served by the site) |
| Node.js | 22 (the version CI uses) |
| Rendering | Static export (`output: "export"`) to `out/`: no Node server, middleware or API routes |

## Local development

```bash
npm ci
npm run dev          # http://localhost:3000
```

Before opening a pull request:

```bash
npm run check:claims # fails on known false product claims
npm run lint
npm run build        # production build
```

`npm run build` writes the static site to `out/`. Links to `/docs/` resolve only when the
docs are deployed next to it (or served by `deploy/assemble.sh` output).

## Project structure

```text
src/
  app/
    (marketing)/          # /, /pricing/, /examples/, /open-source/, /roadmap/, /community/, /support/, /sponsor/, /privacy/
    maintenance/          # served with a 503 while maintenance mode is on
    not-found.tsx         # exported as 404.html
    sitemap.ts            # sitemap.xml for the website's pages
    layout.tsx            # metadata, fonts, measurement layer
    globals.css           # brand tokens and Tailwind theme
  features/
    home/sections/        # home page sections
    pricing/components/   # pricing page
    shared/components/    # Navbar, Footer, Logo, LaunchLink, SdkTable
  components/ui/          # buttons, code blocks
  lib/config.ts           # siteConfig: launch switches, links, measurement IDs
  lib/seo.ts              # per-page metadata and structured data
public/brand/             # logo, social image
public/mz/measure.js      # consent and measurement layer, shared with /docs/
deploy/                   # assemble, deploy and roll back the live site
scripts/check-claims.sh   # product-claim guard
```

## Configuration

All site-wide switches live in `siteConfig` in [`src/lib/config.ts`](src/lib/config.ts).

| Setting | Effect |
|---|---|
| `launch.sourcePublic` | While `false`, GitHub links render as plain text (`LaunchLink`, Navbar, Footer) with `launchNotice`. Set it to `true` only once `mozia-core` is public. |
| `launch.sponsorUrl` | A verified, active sponsorship page. While empty, `/sponsor/` says sponsorship isn't open yet and shows no button. |
| `launch.sponsorOneTimeUrl` | Optional separate channel for one-time support when the main platform is monthly-only. Needs `sponsorUrl`. Both URLs must be HTTPS links to GitHub Sponsors, Open Collective, Ko-fi, Liberapay or Polar, or the build fails. |
| `launch.discussionsUrl` | Organization Discussions, once enabled. While empty, `/support/` and `/community/` show no Discussions link. |
| `docs` | Same-origin documentation paths (`/docs/...`). |
| `links`, `npm`, `coreCloneUrl` | GitHub and npm URLs. |
| `measurement` | Set by `deploy/assemble.sh` from `MZ_GTM_ID` / `MZ_ADS`; never edit by hand. While empty, no analytics or advertising tag exists, and the Privacy page says so. |

Maintenance mode is a server switch: `touch ~/mozia.zossia.com/.maintenance` on the host
serves `/maintenance/` with a 503 for every route; remove the file to end it.

## Content rules

The site must match what Mozia actually ships. `npm run check:claims` enforces the known
cases; these rules apply everywhere:

- **Mozia Core** is free, open source (Apache-2.0) and self-hosted: the product available
  today.
- **Mozia Cloud** is "Coming soon". No prices, tiers, quotas, usage numbers or launch dates.
- **Features** match the documentation's [feature list](https://mozia.zossia.com/docs/guide/features):
  Realtime, Push, Webhooks, Lifecycle Hooks, the OSS Functions Runtime and Advanced Record
  Authorization are available in Beta; legacy in-process Cloud Code and payments are not
  available; PostgreSQL 16, MySQL 8.4 and MariaDB 10.11/11.4 are supported.
- **Versions** match the registries. Unpublished SDKs are labelled as such.
- No invented metrics (stars, users, downloads).

## Brand

| Element | Value |
|---|---|
| Tagline | Your Backend. Your Database. Your Hosting. |
| Primary blue | `#0157FB` |
| Navy | `#051A47` |
| Background | `#FBFBFC` |
| Typography | Manrope (text), JetBrains Mono (code) |
| Logo | [`public/brand/mozia-icon.svg`](public/brand/mozia-icon.svg) and the `Logo` component |

Use the existing tokens (`--mz-*` in `globals.css`) rather than new colors.

## Deployment

The site and the docs are static files on the owner's InMotion hosting account (Apache behind
the host's Nginx cache), in the cPanel subdomain `mozia.zossia.com`. Nothing in CI deploys.

```bash
# 1. Build both and package them with the server rules (both checkouts must be committed).
deploy/assemble.sh --docs ../mozia-docs --mode prelaunch     # or --mode launch

# 2. Upload, verify and sync into the docroot; keeps the 5 newest releases on the server.
deploy/deploy.sh dist-deploy/mozia-site-<…>.tar.gz

# 3. Check the live site by hand in a browser.

# Roll back to a kept release.
deploy/deploy.sh --list
deploy/deploy.sh --rollback mozia-site-<…>
```

- **No automated tests against the hosting.** Scripted checks of the live site (curl loops,
  probes, smoke tests) get the client IP blocked by the host's firewall from every site on
  the account. Verify builds locally (`assemble.sh` checks, `npm run test:measure`) and check
  the live site by hand in a browser.
- **`--mode prelaunch`** sends `X-Robots-Tag: noindex, nofollow` on every response, and
  `robots.txt` lists no sitemap. **`--mode launch`** removes both restrictions.
- **Analytics** stays off unless `MZ_GTM_ID=GTM-…` is set when assembling. Even then,
  Google Tag Manager loads only after a visitor allows it (`public/mz/measure.js`). The layer
  sends its own page views (`mz_page_view`), so GA4's history-based page views must stay off.
- **Search Console** (HTML-file verification): commit the file Google issues as
  `public/google<token>.html`. Every build copies it to the site root, and `assemble.sh`
  checks its name and content.
- **Server rules** are in `deploy/htaccess/`: HTTPS and `www` redirects, clean URLs and the
  404 page for `/docs/`, security headers, caching, and maintenance mode.

The build downloads Google Fonts, so it needs network access.

CircleCI runs `check:claims`, lint, TypeScript, the production build and checks of the
exported pages on `main` and on review branches.

## License

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

Maintained by Mokhlas Hussein ([@iMokhles](https://github.com/iMokhles)) ·
[contact@imokhles.com](mailto:contact@imokhles.com)
