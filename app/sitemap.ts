import type { MetadataRoute } from "next";
import { LANGS, pathFor, SITE_URL, type Page } from "@/lib/content";

export const dynamic = "force-static";

const PAGES: Page[] = ["home", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = Object.fromEntries(
      LANGS.map((l) => [l, `${SITE_URL}${pathFor(l, page)}`]),
    );
    return LANGS.map((l) => ({
      url: `${SITE_URL}${pathFor(l, page)}`,
      changeFrequency: "monthly" as const,
      priority: page === "home" ? (l === "en" ? 1 : 0.8) : 0.3,
      alternates: {
        languages: { ...languages, "x-default": `${SITE_URL}${pathFor("en", page)}` },
      },
    }));
  });
}
