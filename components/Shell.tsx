import type { Lang } from "@/lib/content";

// Runs before paint on the English pages only ("/" and "/privacy/", the
// default entry points; the app links to "/privacy/"). Sends visitors to the
// page in their browser language, honoring a remembered manual choice (set by
// LangLink) and preserving query/hash anchors (e.g. /#faq-original-link).
// Never runs under /ko/ or /ja/, so those stay predictable and shareable,
// and there is no redirect loop.
const LANG_REDIRECT = `(function(){try{var p=location.pathname;if(p!=="/"&&p!=="/privacy/")return;var m={ko:1,ja:1},t=null,s;try{s=localStorage.getItem("spools-lang")}catch(e){}if(s){if(m[s])t=s}else{var l=navigator.languages||[navigator.language||"en"];for(var i=0;i<l.length;i++){var b=String(l[i]||"").toLowerCase().split("-")[0];if(b==="en")break;if(m[b]){t=b;break}}}if(t)location.replace("/"+t+p+(location.search||"")+(location.hash||""))}catch(e){}})();`;

export default function Shell({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang}>
      <body>
        {lang === "en" && (
          <script dangerouslySetInnerHTML={{ __html: LANG_REDIRECT }} />
        )}
        {children}
      </body>
    </html>
  );
}
