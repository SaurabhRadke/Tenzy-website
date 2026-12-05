import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "About Tenzy";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "A simple, private rent and tenant manager for Indian property owners.",
    label: "About",
  });
}
