import JsonLd from "@/components/JsonLd";
import Mark from "@/components/Mark";
import PhoneMock from "@/components/PhoneMock";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { APP_STORE_URL, content, pathFor, type Lang } from "@/lib/content";

function StoreAction({ lang }: { lang: Lang }) {
  const t = content[lang].hero;
  if (!APP_STORE_URL) {
    return <p className="store-soon">{t.soon}</p>;
  }
  return (
    <a className="button" href={APP_STORE_URL}>
      {t.appStore}
    </a>
  );
}

export default function Landing({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <>
      <JsonLd lang={lang} />
      <SiteNav lang={lang} page="home" />

      <main>
        <section className="hero">
          <img
            className="hero-icon"
            src="/app-icon.png"
            alt=""
            width={96}
            height={96}
          />
          <h1>{t.hero.title}</h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <div className="hero-actions">
            <StoreAction lang={lang} />
          </div>
          <p className="hero-fineprint">{t.hero.fineprint}</p>
        </section>

        <section className="showcase">
          <PhoneMock phone={t.phone} />
        </section>

        <section id="features" className="features">
          <h2 className="section-heading">{t.features.heading}</h2>
          <div className="features-grid">
            {t.features.items.map((f) => (
              <div className="feature" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="statement">
          <h2>{t.pricing.heading}</h2>
          <p>{t.pricing.body}</p>
        </section>

        <section id="privacy" className="statement">
          <h2>{t.privacy.heading}</h2>
          <ul>
            {t.privacy.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="statement-link">
            <a href={pathFor(lang, "privacy")}>{t.privacy.link}</a>
          </p>
        </section>

        <section id="faq" className="faq">
          <h2 className="section-heading">{t.faq.heading}</h2>
          {/* Native <details>: closed by default, no client JS, and the
              answers stay in the static HTML for crawlers and find-in-page. */}
          <div className="faq-list">
            {t.faq.items.map((item) => (
              <details id={item.id} className="faq-item" key={item.id}>
                <summary>
                  <h3>{item.q}</h3>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="outro">
          <Mark className="outro-mark" />
          <p className="outro-line">{t.outro.line}</p>
          <div className="hero-actions">
            <StoreAction lang={lang} />
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} page="home" />
    </>
  );
}
