# spools-landing

Landing page and privacy policy for Spools, an iPhone app that saves Threads posts to the device.

Built with Next.js (App Router, static export). No webfonts, no cookies, no analytics. Monochrome like the app, light/dark via `prefers-color-scheme`.

## Routes

| Route | Page |
| --- | --- |
| `/`, `/ko/`, `/ja/` | Landing (English, Korean, Japanese) |
| `/privacy/`, `/ko/privacy/`, `/ja/privacy/` | Privacy policy |
| `/llms.txt` | Plain-Markdown summary for answer engines |
| `/sitemap.xml`, `/robots.txt` | Crawler index and directives |

The app links to `https://spools.euca.co/privacy/`. The English pages redirect to the visitor's browser language before paint ([components/Shell.tsx](components/Shell.tsx)); a language picked by hand is remembered and wins.

- Landing copy: [lib/content.ts](lib/content.ts)
- Policy text and effective date: [lib/privacy.ts](lib/privacy.ts)

## Development

```bash
npm install
npm run dev
```

## Build and verification

```bash
npm run typecheck
npm test
```

`npm run build` outputs a fully static site to `out/` (`output: "export"`), deployable to any static host. The build script refuses to run while this project's dev server is up, because `next build` and `next dev` share `.next/`. `npm test` builds `out/` and verifies routes, metadata, canonical/hreflang, JSON-LD, FAQ anchors, redirect hash preservation, positioning guardrails, and `llms.txt`.

## Notes

- `APP_STORE_URL` in [lib/content.ts](lib/content.ts) is the App Store listing. If it is emptied, the page shows "Coming soon to the App Store" instead of the download button.
- The phone on the landing page is drawn in CSS ([components/PhoneMock.tsx](components/PhoneMock.tsx)), not a screenshot. Keep it in step with the app's library screen.

## When the app changes how it handles data

The policy says the app collects nothing, keeps saved posts on the device, and talks only to Threads, Apple and this site (for the settings file below). If that stops being true (a server, analytics, sync, sign-in), update all three languages in [lib/privacy.ts](lib/privacy.ts) and `EFFECTIVE_DATE` before the app ships.

## Settings file for the app

`public/config/v1.json` is served at `https://spools.euca.co/config/v1.json`. From version 1.1.0 the app reads it about once a day. It can replace the values of the app's Threads request and turn on two switches, so that a change on Threads' side can be answered without an app update; the app checks every value and ignores a file it can't use. `{"version": 1}` changes nothing. The keys and their rules are in the app's repository (`SpoolsShared/ThreadsRemoteConfig.swift`). Keep the path and the `version` number as they are: released apps ask for exactly this file.

## Images

`app/icon.png`, `app/apple-icon.png`, `public/app-icon.png` and `public/opengraph-image.png` come from the app icon. `public/mark.png` is the mark alone as an alpha mask, so it takes the text color.
