import {
  APP_STORE_URL,
  content,
  pathFor,
  PUBLISHER,
  SITE_URL,
  type Lang,
} from "@/lib/content";

// schema.org SoftwareApplication + FAQPage. Rendered per locale so the text
// matches the visible page; shared URLs come from lib/content.ts.
//
// softwareVersion and dateModified are omitted on purpose: the app ships
// independently of this site, and a hardcoded version would go stale.
export default function JsonLd({ lang }: { lang: Lang }) {
  const t = content[lang];
  const url = `${SITE_URL}${pathFor(lang)}`;
  const publisher = { "@type": "Organization", ...PUBLISHER };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "Spools",
        // The ja headline carries U+200B wrap hints that are only for layout.
        headline: t.hero.title.replace(/\u200B/g, ""),
        description: t.summary,
        url,
        inLanguage: lang,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS 26+",
        installUrl: APP_STORE_URL || undefined,
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: publisher,
        publisher,
        image: `${SITE_URL}/opengraph-image.png`,
        sameAs: [APP_STORE_URL].filter(Boolean),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage: lang,
        about: { "@id": `${url}#app` },
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no string in the copy can close the script element.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
