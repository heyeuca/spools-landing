import type { Viewport } from "next";
import "../globals.css";
import Shell from "@/components/Shell";

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Shell lang="ja">{children}</Shell>;
}
