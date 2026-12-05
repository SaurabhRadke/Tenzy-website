import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Privacy policy";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "What stays on your phone, what we can see, and how to turn it off.",
    label: "Legal",
  });
}
