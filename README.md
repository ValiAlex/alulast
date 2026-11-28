# alulast.com — Next.js

A pixel-for-pixel copy of the WordPress/Elementor site alulast.com (EN + FR), served by Next.js. Form submissions are sent with [Resend](https://resend.com).

## Setup

```bash
npm install
cp .env.example .env.local   # fill in the Resend values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend API key |
| `RESEND_FROM` | yes | Sender, e.g. `Alulast Website <website@alulast.com>` (the domain must be verified in Resend) |
| `RESEND_TO` | yes | Recipients for every form (comma-separated) |
| `RESEND_TO_CAREERS` | no | Recipients for job applications (CV attached) |
| `RESEND_TO_DEALERS` | no | Recipients for "Become a dealer" requests |
| `RESEND_SEGMENT_ID` | no | Newsletter sign-ups are also added to this Resend segment |

## How it works

- `content/pages/*.json` holds every page's original markup: `<html>`/`<body>` attributes, `<head>` tags and body HTML. `app/[[...slug]]/layout.tsx` renders them, using the original Elementor CSS and JS from `public/`. All 28 pages are prerendered as static HTML.
- `app/global-not-found.tsx` renders the original 404 page.
- `app/wp-admin/admin-ajax.php/route.ts` accepts Elementor Pro form posts and replies in the format Elementor expects. Elementor's own front-end code therefore still handles validation, the spinner and the success and error messages. Field labels come from `content/forms.json`.
- `app/wp-json/wpgmza/...` and `.../trp-ajax.php` return the retailer-map markers and the TranslatePress strings that were captured from the live site.

## Re-syncing from WordPress

After content changes on the WordPress site, mirror it again and re-import:

```bash
# 1. mirror (see urls.txt in the mirror folder for the page list)
wget -p -E -H -D alulast.com -e robots=off --restrict-file-names=unix -i urls.txt -P <mirror>
node scripts/capture-live.mjs <mirror>/urls.txt <mirror>/capture.json   # lazy assets + AJAX
# 2. import into this project
node scripts/import-site.mjs <mirror>
# 3. check against the live site (screenshots + pixel diff)
npm run build && npm start &
node scripts/compare.mjs ./compare-out
```

## Differences from the live site

- On the live site the "Sofia Pro Light" font is requested over `http://` and browsers block it as mixed content, so visitors see Arial instead. Here it loads correctly.
- CookieYes only runs on the domain registered in its account (alulast.com). On other domains (localhost, preview URLs) the banner does not appear.
