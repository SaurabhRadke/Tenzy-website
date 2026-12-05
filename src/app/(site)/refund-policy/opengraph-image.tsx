import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Refund and cancellation";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "How cancelling and refunds work for Tenzy Cloud.",
    label: "Legal",
  });
}
