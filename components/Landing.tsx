import Mark from "@/components/Mark";
import PhoneMock from "@/components/PhoneMock";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import {
  APP_STORE_URL,
  content,
  pathFor,
  SITE_URL,
  type Lang,
} from "@/lib/content";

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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Spools",
    headline: t.hero.title.replace(/​/g, ""),
    description: t.meta.description,
    url: `${SITE_URL}${pathFor(lang)}`,
    inLanguage: lang,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "iOS 26",
    installUrl: APP_STORE_URL || undefined,
    image: `${SITE_URL}/opengraph-image.png`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteNav lang={lang} />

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

        <section className="features">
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

        <section className="statement">
          <h2>{t.pricing.heading}</h2>
          <p>{t.pricing.body}</p>
        </section>

        <section className="statement">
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
