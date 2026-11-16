import LangLink from "@/components/LangLink";
import {
  content,
  LANG_LABEL,
  LANGS,
  MAKER_URL,
  pathFor,
  SUPPORT_EMAIL,
  type Lang,
  type Page,
} from "@/lib/content";

export default function SiteFooter({ lang, page }: { lang: Lang; page: Page }) {
  const t = content[lang].footer;
  return (
    <footer className="footer">
      <p className="footer-links">
        <a href={pathFor(lang, "privacy")}>{t.privacy}</a>
        <span aria-hidden="true"> · </span>
        <a href={`mailto:${SUPPORT_EMAIL}`}>{t.support}</a>
        {LANGS.filter((l) => l !== lang).map((l) => (
          <span key={l}>
            <span aria-hidden="true"> · </span>
            <LangLink href={pathFor(l, page)} hreflang={l}>
              {LANG_LABEL[l]}
            </LangLink>
          </span>
        ))}
      </p>
      <p className="footer-disclaimer">{t.disclaimer}</p>
      <p className="footer-maker">
        <a href={MAKER_URL}>{t.madeBy}</a>
      </p>
    </footer>
  );
}
