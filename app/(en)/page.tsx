import Landing from "@/components/Landing";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return <Landing lang="en" />;
}
