import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Delete my data";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "Remove anything you shared with us, with or without the app.",
    label: "Your data",
  });
}
