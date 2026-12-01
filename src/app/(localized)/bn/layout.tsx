import { LocalizedSite } from "@/components/i18n/localized-site";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LocalizedSite lang="bn">{children}</LocalizedSite>;
}
