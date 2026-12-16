"use client";

import type { Lang } from "@/lib/content";

// A language link that remembers the visitor's manual choice, so the
// automatic language redirect (see components/Shell.tsx) never bounces them
// away from a language they picked on purpose.
export default function LangLink({
  href,
  hreflang,
  className,
  ariaLabel,
  title,
  children,
}: {
  href: string;
  hreflang: Lang;
  className?: string;
  ariaLabel?: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className={className}
      href={href}
      hrefLang={hreflang}
      lang={hreflang}
      rel="alternate"
      aria-label={ariaLabel}
      title={title}
      onClick={() => {
        try {
          localStorage.setItem("spools-lang", hreflang);
        } catch {
          // private mode / storage disabled — the link still navigates
        }
      }}
    >
      {children}
    </a>
  );
}
