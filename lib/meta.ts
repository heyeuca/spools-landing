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

/** Canonical, hreflang and Open Graph metadata for one page in one language. */
export function pageMetadata(lang: Lang, page: Page): Metadata {
  const { title, description } =
    page === "privacy" ? policy[lang].meta : content[lang].meta;
  const languages = Object.fromEntries([
    ["x-default", pathFor("en", page)],
    ...LANGS.map((l) => [l, pathFor(l, page)]),
  ]);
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
      type: "website",
    },
  };
}
