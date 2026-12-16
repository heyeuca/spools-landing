import type { Metadata, Viewport } from "next";
import Mark from "@/components/Mark";
import { content, SITE_URL } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Spools — Page not found",
  robots: { index: false },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="notfound">
          <Mark className="notfound-mark" />
          <h1>{content.en.notFound}</h1>
          <p lang="ko">{content.ko.notFound}</p>
          <p lang="ja">{content.ja.notFound}</p>
          <p className="notfound-link">
            <a href="/">Spools</a>
          </p>
        </main>
      </body>
    </html>
  );
}
