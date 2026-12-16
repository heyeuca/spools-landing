import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { pathFor, SUPPORT_EMAIL, type Lang } from "@/lib/content";
import { EFFECTIVE_DATE, policy } from "@/lib/privacy";

export default function Privacy({ lang }: { lang: Lang }) {
  const p = policy[lang];
  return (
    <>
      <SiteNav lang={lang} page="privacy" />
      <main className="policy">
        <h1>{p.title}</h1>
        <p className="policy-date">
          {p.effectiveLabel}{" "}
          <time dateTime={EFFECTIVE_DATE}>{p.effectiveDate}</time>
        </p>
        {p.intro.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {p.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}
        <section>
          <h2>{p.contact.heading}</h2>
          <p>
            {p.contact.body}{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>
        </section>
        <p className="policy-back">
          <a href={pathFor(lang)}>{p.back}</a>
        </p>
      </main>
      <SiteFooter lang={lang} page="privacy" />
    </>
  );
}
