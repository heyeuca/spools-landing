import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out");
const SITE_URL = "https://spools.euca.co";

const HOME_LOCALES = [
  { lang: "en", ogLocale: "en_US", file: "index.html", canonical: `${SITE_URL}/` },
  { lang: "ko", ogLocale: "ko_KR", file: "ko/index.html", canonical: `${SITE_URL}/ko/` },
  { lang: "ja", ogLocale: "ja_JP", file: "ja/index.html", canonical: `${SITE_URL}/ja/` },
];

const PRIVACY_LOCALES = [
  { lang: "en", ogLocale: "en_US", file: "privacy/index.html", canonical: `${SITE_URL}/privacy/` },
  { lang: "ko", ogLocale: "ko_KR", file: "ko/privacy/index.html", canonical: `${SITE_URL}/ko/privacy/` },
  { lang: "ja", ogLocale: "ja_JP", file: "ja/privacy/index.html", canonical: `${SITE_URL}/ja/privacy/` },
];

const EXPECTED_FAQ_IDS = [
  "faq-what-is-spools",
  "faq-original-link",
  "faq-offline",
  "faq-backup-transfer",
  "faq-privacy-network",
  "faq-pricing",
  "faq-requirements",
];

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));
}

function readOut(relPath) {
  return fs.readFileSync(path.join(OUT, relPath), "utf8");
}

function getAttr(tag, attrName) {
  const re = new RegExp(`(?:^|\\s)${attrName}="([^"]*)"`, "i");
  const match = tag.match(re);
  return match ? decodeHtml(match[1]) : null;
}

function getMeta(html, attrName, attrValue) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    if (getAttr(tag, attrName) === attrValue) {
      return getAttr(tag, "content");
    }
  }
  return null;
}

function getAllMeta(html, attrName, attrValue) {
  const values = [];
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    if (getAttr(tag, attrName) === attrValue) {
      const content = getAttr(tag, "content");
      if (content !== null) values.push(content);
    }
  }
  return values;
}

function getCanonical(html) {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    if (getAttr(tag, "rel") === "canonical") {
      return getAttr(tag, "href");
    }
  }
  return null;
}

function getHreflangs(html) {
  const map = {};
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    if (getAttr(tag, "rel") === "alternate") {
      const hreflang = getAttr(tag, "hreflang");
      const href = getAttr(tag, "href");
      if (hreflang && href) map[hreflang] = href;
    }
  }
  return map;
}

function getHtmlLang(html) {
  const match = html.match(/<html\b[^>]*>/i);
  assert.ok(match, "Expected <html> opening tag");
  return getAttr(match[0], "lang");
}

function getFaqSection(html) {
  const match = html.match(/<section\b([^>]*\bclass="[^"]*\bfaq\b[^"]*"[^>]*)>([\s\S]*?)<\/section>/i);
  assert.ok(match, "Expected <section class='faq'> in exported HTML");
  return {
    id: getAttr(`<section ${match[1]}>`, "id"),
    innerHtml: match[2],
  };
}

function getVisibleFaqItems(html) {
  const section = getFaqSection(html);
  const items = [];
  const re =
    /<details\b([^>]*)>\s*<summary>\s*<h3>([\s\S]*?)<\/h3>\s*<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/gi;
  for (const m of section.innerHtml.matchAll(re)) {
    items.push({
      id: getAttr(`<details ${m[1]}>`, "id"),
      q: decodeHtml(m[2]),
      a: decodeHtml(m[3]),
    });
  }
  return items;
}

function getAllElementIds(html) {
  const withoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const ids = [];
  for (const tagMatch of withoutScripts.matchAll(/<[a-z][^>]*>/gi)) {
    const id = getAttr(tagMatch[0], "id");
    if (id) ids.push(id);
  }
  return ids;
}

function getJsonLd(html) {
  const matches = [
    ...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
  ];
  assert.equal(matches.length, 1, "Expected exactly one JSON-LD script block");
  return JSON.parse(matches[0][1]);
}

function getLangRedirectScript(html) {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const matches = scripts.filter(
    (s) => s.startsWith("(function(){") && s.includes("spools-lang") && s.includes("location.replace"),
  );
  assert.equal(matches.length, 1, "Expected exactly one inline LANG_REDIRECT script");
  return matches[0];
}

function runLangRedirect(
  script,
  {
    pathname = "/",
    search = "",
    hash = "",
    languages = ["en-US"],
    language = "en-US",
    storedLang = null,
    throwStorage = false,
  } = {},
) {
  const replaced = [];
  const sandbox = {
    location: {
      pathname,
      search,
      hash,
      replace(target) {
        replaced.push(target);
      },
    },
    navigator: { languages, language },
    localStorage: {
      getItem(key) {
        if (throwStorage) throw new Error("storage disabled");
        return key === "spools-lang" ? storedLang : null;
      },
    },
  };
  vm.runInNewContext(script, sandbox);
  return replaced;
}

test("All static routes, crawl files, llms.txt, and app remote config are exported", () => {
  const requiredFiles = [
    "index.html",
    "ko/index.html",
    "ja/index.html",
    "privacy/index.html",
    "ko/privacy/index.html",
    "ja/privacy/index.html",
    "robots.txt",
    "sitemap.xml",
    "llms.txt",
    "opengraph-image.png",
    "config/v1.json",
  ];
  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(OUT, rel)), `Expected exported file out/${rel}`);
  }
  const config = JSON.parse(readOut("config/v1.json"));
  assert.equal(config.version, 1, "Remote config version must remain 1");
});

test("Meta, Open Graph, Twitter cards, canonical, and hreflang are complete across EN/KO/JA home and privacy pages", () => {
  const expectedHomeAlternates = {
    "x-default": `${SITE_URL}/`,
    en: `${SITE_URL}/`,
    ko: `${SITE_URL}/ko/`,
    ja: `${SITE_URL}/ja/`,
  };
  const expectedPrivacyAlternates = {
    "x-default": `${SITE_URL}/privacy/`,
    en: `${SITE_URL}/privacy/`,
    ko: `${SITE_URL}/ko/privacy/`,
    ja: `${SITE_URL}/ja/privacy/`,
  };

  for (const [group, expectedAlternates] of [
    [HOME_LOCALES, expectedHomeAlternates],
    [PRIVACY_LOCALES, expectedPrivacyAlternates],
  ]) {
    for (const locale of group) {
      const html = readOut(locale.file);
      assert.equal(getHtmlLang(html), locale.lang, `${locale.file} html lang mismatch`);
      assert.equal(getCanonical(html), locale.canonical, `${locale.file} canonical mismatch`);
      assert.deepEqual(getHreflangs(html), expectedAlternates, `${locale.file} hreflang mismatch`);

      const desc = getMeta(html, "name", "description");
      assert.ok(desc && desc.length > 40, `${locale.file} must have a meaningful meta description`);
      assert.equal(getMeta(html, "property", "og:url"), locale.canonical, `${locale.file} og:url mismatch`);
      assert.equal(getMeta(html, "property", "og:locale"), locale.ogLocale, `${locale.file} og:locale mismatch`);
      assert.equal(
        getAllMeta(html, "property", "og:locale:alternate").length,
        2,
        `${locale.file} should list the 2 alternate OG locales`,
      );
      assert.equal(
        getMeta(html, "property", "og:image"),
        `${SITE_URL}/opengraph-image.png`,
        `${locale.file} must expose absolute og:image`,
      );
      assert.equal(
        getMeta(html, "name", "twitter:card"),
        "summary_large_image",
        `${locale.file} must use summary_large_image twitter card`,
      );
      assert.equal(
        getMeta(html, "name", "twitter:image"),
        `${SITE_URL}/opengraph-image.png`,
        `${locale.file} must expose absolute twitter:image`,
      );
    }
  }

  // Ensure 404 page does not leak localhost URLs into social tags.
  const notFoundHtml = readOut("404.html");
  assert.doesNotMatch(notFoundHtml, /http:\/\/localhost:3000/, "404.html must not contain localhost URLs");
});

test("Header navigation and footer include locale switchers and FAQ navigation across all locales", () => {
  for (const locale of HOME_LOCALES) {
    const html = readOut(locale.file);
    assert.match(html, /class="nav-langs"/, `${locale.lang} nav must include language switcher`);
    assert.match(html, /href="#faq"/, `${locale.lang} home nav must link to #faq`);
    for (const target of HOME_LOCALES) {
      if (target.lang === locale.lang) {
        assert.match(
          html,
          new RegExp(`class="nav-lang nav-lang-current"[^>]*lang="${target.lang}"[^>]*aria-current="page"`),
          `${locale.lang} nav should mark active language`,
        );
      } else {
        const expectedPath = target.lang === "en" ? "/" : `/${target.lang}/`;
        assert.match(
          html,
          new RegExp(`href="${expectedPath}"[^>]*hrefLang="${target.lang}"`, "i"),
          `${locale.lang} page must link to ${target.lang} locale`,
        );
      }
    }
  }

  for (const locale of PRIVACY_LOCALES) {
    const html = readOut(locale.file);
    assert.match(html, /class="nav-langs"/, `${locale.file} nav must include language switcher`);
    for (const target of PRIVACY_LOCALES) {
      if (target.lang !== locale.lang) {
        const expectedPath = target.lang === "en" ? "/privacy/" : `/${target.lang}/privacy/`;
        assert.match(
          html,
          new RegExp(`href="${expectedPath}"[^>]*hrefLang="${target.lang}"`, "i"),
          `${locale.file} must link to ${target.lang} privacy page`,
        );
      }
    }
  }
});

test("English LANG_REDIRECT preserves query and #faq-* hash anchors on locale redirect", () => {
  for (const { file, pathname, targetPrefix } of [
    { file: "index.html", pathname: "/", targetPrefix: "" },
    { file: "privacy/index.html", pathname: "/privacy/", targetPrefix: "privacy/" },
  ]) {
    const html = readOut(file);
    const script = getLangRedirectScript(html);

    assert.deepEqual(
      runLangRedirect(script, {
        pathname,
        hash: "#faq-original-link",
        languages: ["ko-KR", "en-US"],
      }),
      [`/ko/${targetPrefix}#faq-original-link`],
      `${file} should preserve hash when redirecting to ko`,
    );
    assert.deepEqual(
      runLangRedirect(script, {
        pathname,
        search: "?ref=share",
        hash: "#faq-backup-transfer",
        languages: ["ja-JP"],
      }),
      [`/ja/${targetPrefix}?ref=share#faq-backup-transfer`],
      `${file} should preserve search and hash when redirecting to ja`,
    );
    assert.deepEqual(
      runLangRedirect(script, {
        pathname,
        hash: "#faq",
        languages: ["en-US"],
        storedLang: "ko",
      }),
      [`/ko/${targetPrefix}#faq`],
      `${file} should preserve hash when honoring stored spools-lang`,
    );
    assert.deepEqual(
      runLangRedirect(script, {
        pathname,
        hash: "#faq-offline",
        languages: ["ko-KR"],
        throwStorage: true,
      }),
      [`/ko/${targetPrefix}#faq-offline`],
      `${file} should still redirect with hash if localStorage throws`,
    );
    assert.deepEqual(
      runLangRedirect(script, {
        pathname,
        hash: "#faq",
        languages: ["ko-KR"],
        storedLang: "en",
      }),
      [],
      `${file} must not redirect when user chose en`,
    );
    assert.deepEqual(
      runLangRedirect(script, {
        pathname: "/ko/",
        hash: "#faq",
        languages: ["ja"],
      }),
      [],
      `${file} must not redirect non-English paths`,
    );
  }
});

test("FAQ section has #faq and all 7 stable #faq-* anchors synchronized with JSON-LD SoftwareApplication + FAQPage", () => {
  for (const locale of HOME_LOCALES) {
    const html = readOut(locale.file);
    const faqSection = getFaqSection(html);
    assert.equal(faqSection.id, "faq", `${locale.lang} FAQ section must have id="faq"`);

    const allIds = getAllElementIds(html);
    assert.equal(
      new Set(allIds).size,
      allIds.length,
      `${locale.lang} HTML must not contain duplicate element ids`,
    );

    const visibleItems = getVisibleFaqItems(html);
    assert.equal(visibleItems.length, EXPECTED_FAQ_IDS.length, `${locale.lang} FAQ item count mismatch`);
    assert.deepEqual(
      visibleItems.map((it) => it.id),
      EXPECTED_FAQ_IDS,
      `${locale.lang} FAQ item ids must match stable anchors`,
    );

    const ld = getJsonLd(html);
    const types = ld["@graph"].map((node) => node["@type"]);
    assert.deepEqual(
      types,
      ["SoftwareApplication", "FAQPage"],
      `${locale.lang} JSON-LD @graph must contain SoftwareApplication and FAQPage`,
    );

    const app = ld["@graph"][0];
    assert.equal(app["@id"], `${locale.canonical}#app`);
    assert.equal(app.name, "Spools");
    assert.equal(app.inLanguage, locale.lang);
    assert.equal(app.author?.name, "euca");
    assert.equal(app.publisher?.name, "euca");
    assert.equal(app.author?.url, "https://euca.co");
    assert.equal(app.operatingSystem, "iOS 26+");
    assert.doesNotMatch(app.headline, /\u200B/, `${locale.lang} JSON-LD headline must strip U+200B`);

    const faqLd = ld["@graph"][1];
    assert.equal(faqLd["@id"], `${locale.canonical}#faq`);
    assert.equal(faqLd.inLanguage, locale.lang);
    assert.equal(faqLd.mainEntity.length, EXPECTED_FAQ_IDS.length);

    for (let i = 0; i < EXPECTED_FAQ_IDS.length; i++) {
      assert.equal(
        visibleItems[i].q,
        faqLd.mainEntity[i].name,
        `${locale.lang} FAQ #${i + 1} question mismatch between HTML and JSON-LD`,
      );
      assert.equal(
        visibleItems[i].a,
        faqLd.mainEntity[i].acceptedAnswer.text,
        `${locale.lang} FAQ #${i + 1} answer mismatch between HTML and JSON-LD`,
      );
    }
  }
});

test("Copy and positioning guardrails: personal archive with original links, no weaponized framing, honest network & backup claims", () => {
  const forbiddenWeaponized = [
    /박제/,
    /증거\s*(수집|보존|확보)/,
    /weaponiz/i,
    /receipts\b/i,
    /expose\s+deleted/i,
    /even if the original is gone/i,
    /원본이 사라진 뒤에도/,
    /元の投稿が消えたあとでも/,
  ];

  const requiredChecks = {
    en: {
      link: [/link back to the original Threads post/i, /personal/i, /not for republishing or redistributing/i],
      backup: [/iCloud/i, /computer/i, /no Spools account or separate cloud sync/i],
      network: [/Threads/i, /spools\.euca\.co/i, /Apple/i, /no personal data/i],
    },
    ko: {
      link: [/원본/, /개인 아카이브/, /다시 올리거나 외부에 퍼뜨리는 도구가 아니라/],
      backup: [/iCloud/, /컴퓨터/, /자체 클라우드 동기화 없이/],
      network: [/Threads/, /spools\.euca\.co/, /Apple/, /개인정보를 수집하지 않으며/],
    },
    ja: {
      link: [/元の/, /個人用アーカイブ/, /再公開・再配布するためではなく/],
      backup: [/iCloud/, /コンピュータ/, /独自のクラウド同期はなく/],
      network: [/Threads/, /spools\.euca\.co/, /Apple/, /個人情報を収集せず/],
    },
  };

  for (const locale of HOME_LOCALES) {
    const html = readOut(locale.file);
    for (const bad of forbiddenWeaponized) {
      assert.doesNotMatch(html, bad, `${locale.lang} HTML must avoid weaponized/박제 framing (${bad})`);
    }

    const items = Object.fromEntries(getVisibleFaqItems(html).map((it) => [it.id, it]));
    const checks = requiredChecks[locale.lang];
    for (const req of checks.link) {
      assert.match(items["faq-original-link"].a, req, `${locale.lang} #faq-original-link missing ${req}`);
    }
    for (const req of checks.backup) {
      assert.match(items["faq-backup-transfer"].a, req, `${locale.lang} #faq-backup-transfer missing ${req}`);
    }
    for (const req of checks.network) {
      assert.match(items["faq-privacy-network"].a, req, `${locale.lang} #faq-privacy-network missing ${req}`);
    }
  }
});

test("llms.txt, robots.txt, and sitemap.xml are valid and synchronized", () => {
  const llms = readOut("llms.txt");
  const enHtml = readOut("index.html");
  assert.match(llms, /^# Spools\n/, "llms.txt must start with # Spools");
  assert.ok(llms.includes("https://spools.euca.co/ko/"), "llms.txt must link to KO page");
  assert.ok(llms.includes("https://spools.euca.co/ja/"), "llms.txt must link to JA page");
  assert.ok(llms.includes("https://spools.euca.co/privacy/"), "llms.txt must link to Privacy Policy");
  for (const item of getVisibleFaqItems(enHtml)) {
    assert.ok(llms.includes(item.q), `llms.txt must include FAQ question: ${item.q}`);
    assert.ok(llms.includes(item.a), `llms.txt must include FAQ answer for ${item.id}`);
  }

  const robots = readOut("robots.txt");
  assert.match(robots, /User-Agent:\s*\*/i);
  assert.match(robots, /Allow:\s*\//i);
  assert.match(robots, /Sitemap:\s*https:\/\/spools\.euca\.co\/sitemap\.xml/i);

  const sitemap = readOut("sitemap.xml");
  for (const url of [
    `${SITE_URL}/`,
    `${SITE_URL}/ko/`,
    `${SITE_URL}/ja/`,
    `${SITE_URL}/privacy/`,
    `${SITE_URL}/ko/privacy/`,
    `${SITE_URL}/ja/privacy/`,
  ]) {
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap.xml missing ${url}`);
  }
});
