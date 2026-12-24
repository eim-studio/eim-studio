<p align="center">
  <a href="https://eim.studio">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./brand/exports/github/readme-banner-dark-1280x320.png" />
      <source media="(prefers-color-scheme: light)" srcset="./brand/exports/github/readme-banner-light-1280x320.png" />
      <img alt="eim studio — software · interfaces · small tools · seattle" src="./brand/exports/github/readme-banner-dark-1280x320.png" width="100%" />
    </picture>
  </a>
</p>

# eim studio

small, sharp software built with care — website and brand source for [eim.studio](https://eim.studio).

## stack

- **framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **styling:** Tailwind CSS v4 + finalized brand tokens ([`brand/tokens.css`](./brand/tokens.css))
- **typography:** `Sora` (display & wordmark), `Geist` (body UI), `Geist Mono` (nav indices & metadata)
- **hosting & security:** Vercel (Fluid Compute, Firewall WAF, baseline CSP & security headers)

## local development

```zsh
pnpm install
pnpm dev
```

Verify types, lint, and production build:

```zsh
pnpm typecheck && pnpm lint && pnpm build
```

## brand assets

- [`brand/BRAND.md`](./brand/BRAND.md) — brand specification, lockups, and palette
- [`brand/tokens.css`](./brand/tokens.css) — CSS custom properties for colors and typography
- [`brand/svg/`](./brand/svg/) — 100% vector `g1` marks and app icons
- [`brand/exports/`](./brand/exports/) — exported assets for GitHub, Vercel, Linear, Google Workspace, and web

## security

See [`SECURITY.md`](./SECURITY.md) for reporting vulnerabilities via GitHub Private Vulnerability Reporting.
