import Mark from "@/components/Mark";
import { content, pathFor, type Lang } from "@/lib/content";

export default function SiteNav({ lang }: { lang: Lang }) {
  return (
    <header className="nav">
      <a className="nav-brand" href={pathFor(lang)}>
        <Mark className="nav-mark" />
        Spools
      </a>
      <a className="nav-link" href={pathFor(lang, "privacy")}>
        {content[lang].nav.privacy}
      </a>
    </header>
  );
}
