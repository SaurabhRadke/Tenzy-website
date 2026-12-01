import { GUIDES } from "@/lib/content";
import { contentOgImage, OG_SIZE, OG_TYPE } from "@/lib/og";

const page = GUIDES[0];

export const alt = page.title;
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return contentOgImage(page);
}
