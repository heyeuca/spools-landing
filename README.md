# spools-landing

Landing page and privacy policy for Spools, an iPhone app that saves Threads posts to the device.

Built with Next.js (App Router, static export). No webfonts, no cookies, no analytics. Monochrome like the app, light/dark via `prefers-color-scheme`.

## Routes

| Route | Page |
| --- | --- |
| `/`, `/ko/`, `/ja/` | Landing (English, Korean, Japanese) |
| `/privacy/`, `/ko/privacy/`, `/ja/privacy/` | Privacy policy |

The app links to `https://spools.euca.co/privacy/`. The English pages redirect to the visitor's browser language before paint ([components/Shell.tsx](components/Shell.tsx)); a language picked by hand is remembered and wins.

- Landing copy: [lib/content.ts](lib/content.ts)
- Policy text and effective date: [lib/privacy.ts](lib/privacy.ts)

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs a fully static site to `out/` (`output: "export"`), deployable to any static host. The build script refuses to run while this project's dev server is up, because `next build` and `next dev` share `.next/`.

## Notes

- `APP_STORE_URL` in [lib/content.ts](lib/content.ts) is the App Store listing. If it is emptied, the page shows "Coming soon to the App Store" instead of the download button.
- The phone on the landing page is drawn in CSS ([components/PhoneMock.tsx](components/PhoneMock.tsx)), not a screenshot. Keep it in step with the app's library screen.

## When the app changes how it handles data

The policy says the app collects nothing, keeps saved posts on the device, and talks only to Threads and Apple. If that stops being true (a server, analytics, sync, sign-in), update all three languages in [lib/privacy.ts](lib/privacy.ts) and `EFFECTIVE_DATE` before the app ships.

## Images

`app/icon.png`, `app/apple-icon.png`, `public/app-icon.png` and `app/opengraph-image.png` come from the app icon. `public/mark.png` is the mark alone as an alpha mask, so it takes the text color.
