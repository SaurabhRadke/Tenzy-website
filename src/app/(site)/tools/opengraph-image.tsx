import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Free tools for landlords";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "Rent receipts and electricity bill splitting, right in your browser.",
    label: "Free tools",
  });
}
