import {
  APP_STORE_URL,
  content,
  LANG_LABEL,
  LANGS,
  MAKER_URL,
  pathFor,
  SITE_URL,
  SUPPORT_EMAIL,
} from "@/lib/content";

export const dynamic = "force-static";

// /llms.txt: a plain-Markdown summary of the site for language models
// (https://llmstxt.org). Built from the same English copy as the page so it
// can't drift from what visitors read.
export function GET() {
  const t = content.en;
  const link = (label: string, href: string, note?: string) =>
    `- [${label}](${href})${note ? `: ${note}` : ""}`;

  const body = [
    "# Spools",
    "",
    `> ${t.summary}`,
    "",
    `${t.hero.fineprint}.`,
    "",
    "## Features",
    "",
    ...t.features.items.map((f) => `- **${f.title}**: ${f.body}`),
    "",
    "## Pricing",
    "",
    t.pricing.body,
    "",
    "## Privacy",
    "",
    ...t.privacy.items.map((item) => `- ${item}`),
    "",
    "## FAQ",
    "",
    ...t.faq.items.flatMap((item) => [`### ${item.q}`, "", item.a, ""]),
    "## Links",
    "",
    ...(APP_STORE_URL ? [link("App Store", APP_STORE_URL, "iPhone app")] : []),
    link("Privacy Policy", `${SITE_URL}${pathFor("en", "privacy")}`),
    `- Support: ${SUPPORT_EMAIL}`,
    link("Made by euca", MAKER_URL),
    ...LANGS.map((l) => link(LANG_LABEL[l], `${SITE_URL}${pathFor(l)}`)),
    "",
    t.footer.disclaimer,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
