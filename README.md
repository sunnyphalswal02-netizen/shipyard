# Shipyard Supply

Thoughtful outdoor essentials for the trails, the shoreline, and everywhere in
between.

## Live site

https://sunnyphalswal02-netizen.github.io/shipyard/

## Lighthouse

Mobile Lighthouse Performance: **100** on the deployed GitHub Pages site
(LCP 1.1 s, CLS 0). The report was run against the live URL, not the development
server, and showed no performance opportunities.

![Mobile Lighthouse Performance report](./docs/lighthouse-performance.png)

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To create the static production export:

```bash
npm run build
```

The site is written to `out/`. The GitHub Pages workflow builds with
`NEXT_PUBLIC_BASE_PATH=/shipyard` so links and product images resolve under the
repository path.
