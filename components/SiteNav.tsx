import LangLink from "@/components/LangLink";
import Mark from "@/components/Mark";
import {
  content,
  LANG_LABEL,
  LANG_SHORT,
  LANGS,
  pathFor,
  type Lang,
  type Page,
} from "@/lib/content";

export default function SiteNav({
  lang,
  page = "home",
}: {
  lang: Lang;
  page?: Page;
}) {
  const t = content[lang].nav;
  const faqHref = page === "home" ? "#faq" : `${pathFor(lang)}#faq`;

  return (
    <header className="nav">
      <a className="nav-brand" href={pathFor(lang)}>
        <Mark className="nav-mark" />
        Spools
      </a>
      <nav className="nav-actions" aria-label={t.mainLabel}>
        <a className="nav-link" href={faqHref}>
          {t.faq}
        </a>
        <a
          className="nav-link"
          href={pathFor(lang, "privacy")}
          aria-current={page === "privacy" ? "page" : undefined}
        >
          {t.privacy}
        </a>
        <span className="nav-sep" aria-hidden="true" />
        <div className="nav-langs" role="group" aria-label={t.langLabel}>
          {LANGS.map((l) =>
            l === lang ? (
              <span
                key={l}
                className="nav-lang nav-lang-current"
                lang={l}
                aria-current="page"
                title={LANG_LABEL[l]}
              >
                {LANG_SHORT[l]}
              </span>
            ) : (
              <LangLink
                key={l}
                className="nav-lang"
                href={pathFor(l, page)}
                hreflang={l}
                ariaLabel={LANG_LABEL[l]}
                title={LANG_LABEL[l]}
              >
                {LANG_SHORT[l]}
              </LangLink>
            ),
          )}
        </div>
      </nav>
    </header>
  );
}
