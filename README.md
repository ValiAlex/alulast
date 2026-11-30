# alulast.com

Bilingual (English / French) marketing site for Alulast, built with Next.js (App Router), React and TypeScript. Every page is prerendered as static HTML; the only server code is the form handling, which sends email through [Resend](https://resend.com).

## Getting started

Requires Node.js 20.19 or later.

```bash
npm install
cp .env.example .env.local   # fill in the Resend values to receive form submissions
npm run dev                  # http://localhost:3000
```

| Command             | Purpose                      |
| ------------------- | ---------------------------- |
| `npm run dev`       | Development server           |
| `npm run build`     | Production build             |
| `npm start`         | Serve the production build   |
| `npm run lint`      | ESLint (Next.js recommended) |
| `npm run typecheck` | TypeScript                   |
| `npm run format`    | Prettier                     |

### Environment variables

| Variable            | Required | Purpose                                                                                      |
| ------------------- | -------- | -------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`    | yes      | Resend API key                                                                               |
| `RESEND_FROM`       | yes      | Sender, e.g. `Alulast Website <website@alulast.com>` (the domain must be verified in Resend) |
| `RESEND_TO`         | yes      | Recipients for every form (comma-separated)                                                  |
| `RESEND_TO_CAREERS` | no       | Recipients for job applications (résumé attached)                                            |
| `RESEND_TO_DEALERS` | no       | Recipients for "Become a dealer" requests                                                    |
| `RESEND_SEGMENT_ID` | no       | Newsletter sign-ups are also added to this Resend segment                                    |

Without the Resend variables the site works, but forms show an error message and log the cause on the server. `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GOOGLE_TAG_ID` and `NEXT_PUBLIC_COOKIEYES_ID` can override the defaults in `lib/site.ts`.

## Project structure

```
app/
  (en)/…               English routes (/about-alulast/, /careers/assembler/, …) and their root layout
  (fr)/fr/…            French routes (/fr/a-propos/, …); (fr)/layout.tsx is the French root layout
  global-not-found.tsx 404 page for unknown URLs
  sitemap.ts, robots.ts, icon.png, fonts.ts, globals.css
components/
  pages/               One component per page, shared by both languages (props: locale)
  sections/            Page sections: hero, dealer call-to-action, carousel, retailer map…
  layout/              Document shell, header, footer, analytics
  forms/               Form renderer and newsletter form
  ui/                  Buttons, tabs, icons, rich text
content/
  dictionaries/        All interface copy: en.ts, and fr.ts typed against it
  legal/{en,fr}/       Warranty, privacy and cookie policies (MDX)
  jobs.ts              Job postings (a new entry creates both language pages)
  retailers.ts         Retailers shown on the map
  downloads.ts         Downloadable PDFs
lib/
  i18n.ts              Locales and the URL of every page in each language
  metadata.ts          Page titles, canonical URLs, hreflang and Open Graph
  forms/               Field definitions, validation and Server Actions
  email.ts             Resend integration (server only)
public/
  images/, documents/  Static assets
```

Each route file under `app/` is a few lines: it picks the language, sets the page metadata and renders the shared page component.

## Common changes

- **Edit text**: `content/dictionaries/en.ts` and `fr.ts`. In titles, `**word**` renders in bold.
- **Edit a policy**: the MDX files in `content/legal/`.
- **Add a job**: add an entry to `content/jobs.ts`. Its pages, careers list entry, sitemap entry and language switch are generated from it.
- **Add a retailer**: add an entry to `content/retailers.ts` (logo in `public/images/retailers/`).
- **Replace a PDF**: overwrite the file in `public/documents/`, keeping its name.
- **Add a page**: add its URLs to `routes` in `lib/i18n.ts`, create the page component in `components/pages/`, and add `page.tsx` under both `app/(en)/` and `app/(fr)/fr/`.

## Forms

Forms are React Server Actions (`lib/forms/actions.ts`). Fields are defined once in `lib/forms/definitions.ts` and used both to render the form and to validate it on the server. Every submission is emailed to the team; job applications attach the résumé (PDF or Word, 10 MB maximum). A hidden honeypot field filters out simple spam bots.

## Notes

- URLs are the same as on the previous WordPress site, including trailing slashes. Old PDF links under `/wp-content/uploads/` redirect to `/documents/` (see `next.config.ts`), and the old placeholder blog redirects to the home page.
- The retailer map uses Leaflet with OpenStreetMap tiles.
- CookieYes (consent banner) and the Google tag load only in production builds. CookieYes only runs on the domain registered in its account (alulast.com), so the banner does not appear on localhost or preview URLs.
