import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Terms of service";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "The rules for using Tenzy, in plain language.",
    label: "Legal",
  });
}
