import { OG_SIZE, OG_TYPE, pageOgImage } from "@/lib/og";

const text = {
  title: "Farmhouse and villa rental app for owners",
  description: "Bookings by the night, availability calendar, advances, deposits, expenses and monthly profit. Works offline.",
  label: "Farmhouse rentals",
};

export const alt = text.title;
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return pageOgImage(text);
}
