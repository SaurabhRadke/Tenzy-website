import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "Tenzy: questions and answers";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "What Tenzy is, what it costs, where data is kept and which languages and devices it supports.",
    label: "FAQ",
  });
}
