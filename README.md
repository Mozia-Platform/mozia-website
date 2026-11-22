# Mozia Website

Marketing website for Mozia, the open-source MBaaS platform.

## Getting Started

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

The site content should stay aligned with the real product state:

- Mozia Core (`Mozia-Platform/mozia-core`) is open source and self-hosted; there is no
  hosted service, so the site must not show plans, tiers, quotas or usage numbers
- feature claims must match Core 1.0 (`docs-site/guide/features.md` in Core): push,
  cloud functions and payments are not in Core 1.0, realtime is Beta, PostgreSQL 16 is
  the supported database
- no invented metrics (star counts, user counts)
- SDK versions must match the registries; unpublished candidates are labelled as such
- `npm run check:claims` (`scripts/check-claims.sh`) fails on known false claims and runs
  in CI

## License

Apache-2.0. See `LICENSE` and `NOTICE`.
