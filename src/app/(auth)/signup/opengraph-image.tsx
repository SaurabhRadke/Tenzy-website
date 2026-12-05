import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Create your Tenzy Cloud account";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "One account for the app and the website.",
    label: "Account",
  });
}
