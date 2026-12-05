import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Pricing";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "Start free. Add Tenzy Cloud when you want backup and sync.",
    label: "Pricing",
  });
}
