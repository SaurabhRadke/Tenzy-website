import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Contact us";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "Help with the app, privacy questions and grievances.",
    label: "Contact",
  });
}
