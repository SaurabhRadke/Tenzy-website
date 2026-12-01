import { HomeContent } from "@/components/home/home-content";
import { homeMetadata } from "@/lib/home-seo";

export const metadata = homeMetadata("ta");

export default function Page() {
  return <HomeContent lang="ta" />;
}
