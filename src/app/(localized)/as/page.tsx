import { HomeContent } from "@/components/home/home-content";
import { homeMetadata } from "@/lib/home-seo";

export const metadata = homeMetadata("as");

export default function Page() {
  return <HomeContent lang="as" />;
}
