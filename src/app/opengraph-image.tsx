import { ogImage, ogSize } from "@/lib/og";

export const alt = "iBrag: career prep from the hiring side of the desk";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Job hunting is hard", title: "You shouldn't have to guess what hiring managers want." });
}
