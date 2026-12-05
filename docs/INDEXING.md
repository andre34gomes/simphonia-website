# Production hosting and Google indexing

The first sections are current guidance. The last section lists the open items that are still
unverified or failing.

## Hosting

The public website is this Next.js marketing site; its canonical production host is
`https://simphonia.pt` (`www` 308-redirects to the apex). The Simphonia application is a native
Flutter app, so do not create an `app.simphonia.pt` alias: it would not host the app and could
create a second indexable copy of the marketing site. The backend uses `api.simphonia.pt`; the
test site and API use `test.simphonia.pt` and `api-test.simphonia.pt`.

Vercel projects, domains and the Cloudflare DNS records are described in the README
([Deployment](../README.md#deployment)). When touching DNS, preserve the existing apex, `www`,
mail and MX records, and do not change the apex A records without first reconciling any
Vercel Domains advisory for the active project.

## Crawl and canonical behavior

- `/robots.txt` (`src/app/robots.ts`) and `/sitemap.xml` (`src/app/sitemap.ts`) are generated
  from `NEXT_PUBLIC_SITE_URL`. The sitemap lists the eight public marketing/legal routes and
  excludes `/join` and `/open-in-app`; those functional deep-link pages carry `noindex` and are
  disallowed in production `robots.txt`.
- Staging (the test site) serves a disallow-all `robots.txt` and `X-Robots-Tag: noindex, nofollow`,
  and is protected by Vercel Authentication. Keep it out of public indexing.
- Every page sets a route-specific canonical URL built from `SITE_URL`. Open Graph and Twitter
  images point to `/icon-512.png`.
- Every page carries `Organization` and `WebSite` JSON-LD. The home page adds
  `MobileApplication`, the top-level content pages add `BreadcrumbList`, and Support adds
  `FAQPage` (see the README's [Structured data](../README.md#structured-data-json-ld) section). Validate changes with
  Google's Rich Results Test.

## Manual Search Console steps

1. Sign in to Google Search Console using the account that owns the `simphonia.pt` property.
   If it is not already verified, use the existing DNS TXT token (`google-site-verification`
   on the apex) rather than adding a second verification record.
2. Confirm the Domain property covers both `simphonia.pt` and its subdomains. If using a URL
   prefix property instead, verify `https://simphonia.pt/`.
3. Submit `https://simphonia.pt/sitemap.xml` under **Sitemaps** and confirm Google reports it
   fetched successfully.
4. Use **URL Inspection** for the homepage and key public pages (`/destinations`,
   `/how-it-works`, `/download`, `/support`, `/about`) to request indexing if appropriate.
5. Monitor indexing and crawl errors. Submission and successful fetch are not guarantees that
   Google will index a URL.

## Open items (re-checked 5 December 2026)

- Search Console is not connected, so submission and indexing status are unverified. The DNS
  TXT token proves a token is published, not that the property is verified or indexed.
- The Vercel team's plan was not confirmed. The backend deployment guide describes Hobby as
  non-commercial, so confirm the plan before commercial production use.
- `https://api.simphonia.pt/q/health/ready` and the same path on `api-test` return HTTP 404,
  although `simphonia-api-prod` now has READY production deployments of `develop`. Check the
  health route before treating API readiness as verified.
