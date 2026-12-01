import { HomeContent } from "@/components/home/home-content";
import { homeMetadata } from "@/lib/home-seo";

export const metadata = homeMetadata("en");

export default function HomePage() {
  return <HomeContent lang="en" />;
}
