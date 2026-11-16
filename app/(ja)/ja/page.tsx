import Landing from "@/components/Landing";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata("ja", "home");

export default function Page() {
  return <Landing lang="ja" />;
}
