import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

export const alt = "PG and hostel management app for India";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage({
    title: alt,
    description: "What to look for in a PG and hostel management app, and how Tenzy compares with a notebook or Excel.",
    label: "Guide for owners",
  });
}
