# getfriction.dev

The server-rendered website for Friction, a local-first feedback loop for
coding agents.

## Local development

Install dependencies and start Astro:

```bash
npm ci
npm run dev
```

## Production

Build and run the standalone Node server:

```bash
npm run check
npm run start
```

The production build uses Astro 7 in server output mode with the official Node
adapter. The page is plain Astro and CSS; two small inline scripts handle the
copy buttons and the System/Light/Dark switch.

The version number and the latest releases are read at request time from the npm
registry and from `CHANGELOG.md` in the Friction repository, cached for an hour.
If either fetch fails, the page uses `src/data/changelog-snapshot.md`.

## Deploying

Dokploy builds and deploys the site from the `codex/prototype-landing-page`
branch; a push to `main` deploys nothing. Commit there and push (no pull
requests). The new version is live on https://getfriction.dev/ about four
minutes later; fetch the page to confirm.

## Integrations

- `@astrojs/node` for standalone Node SSR
- `@astrojs/sitemap` for sitemap generation
- Geist and Geist Mono through Fontsource

Canonical metadata, Open Graph and Twitter cards, JSON-LD, `robots.txt`, and
sitemap discovery use `https://getfriction.dev` as the production origin.
