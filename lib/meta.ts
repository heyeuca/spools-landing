import type { Metadata } from "next";
import {
  content,
  LANGS,
  OG_LOCALE,
  pathFor,
  SITE_URL,
  type Lang,
  type Page,
} from "@/lib/content";
import { policy } from "@/lib/privacy";

const OG_IMAGE_DIMENSIONS = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
};

/** Canonical, hreflang, Open Graph, and Twitter metadata for one page in one language. */
export function pageMetadata(lang: Lang, page: Page): Metadata {
  const { title, description } =
    page === "privacy" ? policy[lang].meta : content[lang].meta;
  const ogImageAlt = content[lang].meta.ogImageAlt;
  const languages = Object.fromEntries([
    ["x-default", pathFor("en", page)],
    ...LANGS.map((l) => [l, pathFor(l, page)]),
  ]);
  const alternateLocale = LANGS.filter((l) => l !== lang).map(
    (l) => OG_LOCALE[l],
  );
  const ogImage = { ...OG_IMAGE_DIMENSIONS, alt: ogImageAlt };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: pathFor(lang, page), languages },
    openGraph: {
      title,
      description,
      url: pathFor(lang, page),
      siteName: "Spools",
      locale: OG_LOCALE[lang],
      alternateLocale,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
