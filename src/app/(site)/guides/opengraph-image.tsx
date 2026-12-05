import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Guides for property owners";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "PG and hostel management, police verification and rent agreements.",
    label: "Guides",
  });
}
