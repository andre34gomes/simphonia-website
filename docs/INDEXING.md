# Production hosting and Google indexing

The first sections are current guidance. The last section keeps the point-in-time audit notes
for reference; re-check them before acting on them.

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

## Audit notes (recorded October 2026; point-in-time, not re-verified)

- Vercel reported the production and test domains verified and not misconfigured, but also
  `ipStatus: required-change`, recommending `76.76.21.21` for the apex. The apex then resolved
  and served HTTPS correctly; no DNS changes were made.
- The deployed homepage, `/robots.txt` and `/sitemap.xml` returned HTTPS 200 and the live
  sitemap had eight entries. The deployed homepage did not yet emit a canonical tag and still
  referenced a missing `/og-image.png`; both were fixed in source for the next deployment.
- The live `robots.txt` contained legacy disallows for `/reset-password` and `/verify-email`
  that are not in the current source; confirm they are gone after deployment.
- Search Console was not connected, so submission and indexing status were unverified. The
  DNS TXT token proves a token is published, not that the property is verified or indexed.
- The connected Vercel account was on Hobby, which the backend deployment guide describes as
  non-commercial; confirm the plan before commercial production use.
- `https://api.simphonia.pt/q/health/ready` and the same path on `api-test` returned HTTP 404;
  the only production deployment of `simphonia-api-prod` had been canceled by the
  ignored-build-step branch filter. Verify the health route and a successful production-branch
  deployment before treating API readiness as verified.
