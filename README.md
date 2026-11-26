<p align="center">
  <img src="public/brand/mozia-icon.svg" alt="Mozia logo" width="72" height="72">
</p>

<h1 align="center">Mozia Website</h1>

<p align="center">
  The marketing site for Mozia Platform.<br>
  <strong>Your Backend. Your Database. Your Hosting.</strong>
</p>

This repository holds the public website for Mozia: the home page, pricing (Mozia Core and
the upcoming Mozia Cloud), examples and the open-source page. It describes the product; the
product itself, Mozia Core, lives in
[`Mozia-Platform/mozia-core`](https://github.com/Mozia-Platform/mozia-core).

## Stack

| | |
|---|---|
| Framework | Next.js 16.4.6 (App Router), React 19.2.3, React Compiler |
| Styling | Tailwind CSS 4, design tokens in `src/app/globals.css` |
| Fonts | Manrope and JetBrains Mono, via `next/font/google` |
| Node.js | 22 (the version CI uses) |
| Rendering | Every route is prerendered at build time; no API routes, no environment variables |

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

`npm run start` serves a production build locally.

## Project structure

```text
src/
  app/
    (marketing)/          # /, /pricing, /examples, /open-source
    maintenance/          # /maintenance
    layout.tsx            # metadata, fonts
    globals.css           # brand tokens and Tailwind theme
  features/
    home/sections/        # home page sections
    pricing/components/   # pricing page
    shared/components/    # Navbar, Footer, Logo, LaunchLink, SdkTable
  components/ui/          # buttons, code blocks
  lib/config.ts           # siteConfig: launch and maintenance switches, links
middleware.ts             # maintenance redirect
public/brand/             # logo
scripts/check-claims.sh   # product-claim guard
```

## Configuration

All site-wide switches live in `siteConfig` in [`src/lib/config.ts`](src/lib/config.ts).

| Setting | Effect |
|---|---|
| `launch.sourcePublic` | While `false`, GitHub and documentation links render as plain text (`LaunchLink`, Navbar, Footer) with `launchNotice`. Set it to `true` only once `mozia-core` is public. |
| `maintenance` | When `true`, `middleware.ts` redirects every page to `/maintenance`. |
| `links`, `coreCloneUrl` | Repository and documentation URLs, all in `mozia-core`. |

## Content rules

The site must match what Mozia actually ships. `npm run check:claims` enforces the known
cases; these rules apply everywhere:

- **Mozia Core** is free, open source (Apache-2.0) and self-hosted: the product available
  today.
- **Mozia Cloud** is "Coming soon". No prices, tiers, quotas, usage numbers or launch dates.
- **Features** match the documentation's [feature list](https://github.com/Mozia-Platform/mozia-docs/blob/main/docs/guide/features.md):
  push, Cloud Code and payments are not available; realtime is Beta; PostgreSQL 16 is the
  supported database.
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

The site is not deployed yet and no production domain is configured.

- **Vercel** runs the project as it is, middleware included; no environment variables are
  needed.
- **A static host** (Cloudflare Pages, GitHub Pages) needs `output: 'export'` in
  `next.config.ts` and the maintenance redirect moved from `middleware.ts` to the host.

The build downloads Google Fonts, so it needs network access.

CircleCI runs `check:claims`, lint, TypeScript and the production build on `main` and on
review branches. Nothing in CI deploys the site.

## License

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

Maintained by Mokhlas Hussein ([@iMokhles](https://github.com/iMokhles)) ·
[contact@imokhles.com](mailto:contact@imokhles.com)
