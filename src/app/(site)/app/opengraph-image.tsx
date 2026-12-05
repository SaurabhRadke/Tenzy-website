import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Open in the Tenzy app";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "This link opens in Tenzy, the rent and tenant manager.",
    label: "App link",
  });
}
