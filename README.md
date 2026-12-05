# Simphonia — Marketing Website

The public marketing site for [Simphonia](https://simphonia.pt), a global eSIM connectivity
app for travelers. Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui (Base UI variant)
- **Animation:** `motion` (scroll reveals and route transitions, respecting reduced motion)
- **QR codes:** generated server-side with the `qrcode` package (no third-party API dependency)

## Getting Started

```bash
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) to view the site. The dev server runs on port
3001 because the backend (`simphonia-be`) uses 3000 locally, which is the dev default for
`NEXT_PUBLIC_API_BASE`.

## Project Structure

```
src/
  app/                  Route segments (App Router): home, about, destinations,
                        download, how-it-works, support, privacy, terms, plus
                        robots.ts, sitemap.ts, not-found.tsx and template.tsx
                        (route enter transition)
    join/               Referral deep-link landing page
    open-in-app/        "Continue on mobile" page (QR code + store badges)
    .well-known/        apple-app-site-association + assetlinks.json routes
  components/
    home/ about/ how-it-works/ support/ destinations/ download/ not-found/
    legal/              Shared renderer for Privacy Policy / Terms of Service
    deeplink/           Shared components for the deep-link pages above
    layout/             Header, footer
    motion/             Motion provider + scroll reveal
    shared/             Logo, store badges, JSON-LD
    ui/                 shadcn/ui primitives
  data/                 Static content: destinations, features, FAQs, nav,
                        legal/ (JSON mirrored from the backend)
  lib/                  Shared utilities (env, site/SEO config, JSON-LD builders,
                        API client, motion presets, QR generation, device/UA sniffing)
public/                 Favicon, PWA icons and manifest, store badge SVGs
scripts/                check-legal-sync.mjs (npm run check:legal)
```

## Legal Content

`src/data/legal/privacy.json` and `terms.json` (rendered by `/privacy` and `/terms`) are
**mirrored from the backend**, which is the source of truth
(`simphonia-be/src/main/resources/legal/`, also served to the app). Whenever the backend's
legal text changes, copy those files here unchanged and verify with:

```bash
npm run check:legal   # expects a sibling ../simphonia-be checkout, or set LEGAL_SOURCE_DIR
```

## Deep-link Pages

`/join` and `/open-in-app` are server-rendered, `noindex` pages that back the app's
universal/deep links. They carry referral data, not authentication tokens.

- `/join?code=…` validates the referral code and reads the request's `User-Agent`: on mobile
  it tries to open the app (`simphonia://app/join`) and falls back to a store button; on
  desktop it shows a QR code + store badges.
- `/open-in-app?action=…&code=…` (used by app deep links/QR codes) always shows a QR code
  to continue on a phone, plus store badges; with `action=join` the QR encodes the
  `/join?code=…` link, otherwise the site root.

Account sign-in uses a single-use verification code sent by email, or a linked
social provider. The code is entered directly in the app.

## Scripts

```bash
npm run dev        # start the dev server on http://localhost:3001
npm run build      # production build
npm run start      # run the production build locally
npm run lint       # eslint
npm run typecheck  # next typegen + tsc --noEmit
npm run check:legal # legal JSON matches the backend (see "Legal Content")
```

CI (`.github/workflows/ci.yaml`, Node 22) runs lint, typecheck and build on every push/PR to `develop`; Dependabot keeps npm packages and Actions up to date.

## Deployment

This site deploys to **Vercel** (native Next.js hosting) straight from GitHub; there is no deploy script.

Two Vercel projects (Hobby-plan friendly, full isolation), both linked to this repo:

| Environment | Vercel project | Production Branch | Domain |
|-------------|----------------|-------------------|--------|
| Simphonia TEST (mirror of prod) | `simphonia-test` | `develop` | `test.simphonia.pt` |
| Simphonia PROD | `simphonia-prod` | `develop` | `simphonia.pt` (`www` → 308 to apex) |

There is no `main` branch: both projects use `develop` as their production branch (Settings > Environments > Production > Branch Tracking); `simphonia-prod` builds only production deployments of `develop` (Ignored Build Step: `[ "$VERCEL_GIT_COMMIT_REF" != "develop" ] || [ "$VERCEL_ENV" != "production" ]`), so a merge into `develop` deploys TEST and PROD together, and its **Production** environment holds that environment's values. DNS in Cloudflare (DNS only, not proxied): apex `A 216.198.79.1` + `A 64.29.17.1`, `www` and `test` `CNAME <project-specific>.vercel-dns-017.com` (values shown in Vercel > Domains). `simphonia-test` uses Vercel Authentication on all deployments (including `test.simphonia.pt`), so only team members can open it.

Set these variables in Vercel (Settings > Environment Variables), per environment (`NEXT_PUBLIC_*` is inlined at build time):

| Variable | `simphonia-test` | `simphonia-prod` |
|----------|---------|------------|
| `NEXT_PUBLIC_APP_ENV` | `staging` | `production` |
| `NEXT_PUBLIC_API_BASE` | `https://api-test.simphonia.pt` | `https://api.simphonia.pt` |
| `NEXT_PUBLIC_SITE_URL` | `https://test.simphonia.pt` | `https://simphonia.pt` |

They are read in `src/lib/env.ts`; staging/production builds fail if a URL is missing, so a deployed site can never silently fall back to another backend. Staging serves `X-Robots-Tag: noindex, nofollow` and a disallow-all `robots.txt`. For local dev copy `.env.example` to `.env` (the only local env file).

### Security headers, robots & sitemap

`next.config.ts` sets a Content-Security-Policy and standard security headers (X-Frame-Options,
HSTS, Referrer-Policy, Permissions-Policy, COOP) on every route. `src/app/robots.ts` and
`src/app/sitemap.ts` generate `/robots.txt` and `/sitemap.xml` — the deep-link pages are
excluded from both (they're single-use functional redirects, already `noindex` via page metadata).

### Structured data (JSON-LD)

`src/lib/structured-data.ts` builds the schema.org objects and `src/components/shared/json-ld.tsx`
renders them as `<script type="application/ld+json">`. URLs are built from `NEXT_PUBLIC_SITE_URL`.

| Schema | Where |
|--------|-------|
| `Organization` + `WebSite` | Every page (`src/app/layout.tsx`) |
| `MobileApplication` (App Store + Google Play install URLs) | Home |
| `BreadcrumbList` (Home > page) | About, Destinations, Download, How It Works, Support |
| `FAQPage` | Support (same Q&A as the visible FAQ in `src/data/support-faqs.ts`) |

### Production readiness and indexing

See [`docs/INDEXING.md`](docs/INDEXING.md) for the verified production host, canonical and
crawler behavior, and the remaining Google Search Console submission steps.

### ⚠️ Universal Links / App Links — Android needs the Play signing fingerprint

`src/app/.well-known/apple-app-site-association/route.ts` claims `/join` for
`TMZ469B3A7.com.simphonia.app` (the team the iOS project signs with), so iOS Universal Links work
once the app is installed from the App Store or TestFlight.

`src/app/.well-known/assetlinks.json/route.ts` reads `ANDROID_APP_SHA256_FINGERPRINTS`
(comma-separated `AB:CD:…`) and answers 404 until it is set. Set it in Vercel (Production) to the
**App signing key certificate** SHA-256 from Play Console → Test and release → App integrity (not
the upload key; add the upload key's too if you install builds signed with it), then redeploy.

Until then Android App Links to `/join` will not open the app directly (the pages still work
standalone as web fallbacks with QR codes / store badges).

### ⚠️ Known gap: no i18n (previous site had 21 languages)

The previous static site shipped translations for 21 locales (`js/i18n/*.json`: ar, cs, de, en,
es, fa, fr, hi, hu, id, it, ja, ko, nl, pl, pt, ru, tr, uk, vi, zh). This rebuild is **English-only**.
Re-adding full i18n (e.g. via `next-intl`) is a substantial follow-up project — translating 10
pages into 20 additional languages — and was intentionally left out of this rebuild rather than
attempted with unreviewed machine translations. Flagging here as a deliberate scope decision for
follow-up, not an oversight.
