import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

export const dynamic = "force-static";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "Wilayah layanan PT Dania Multi Prima di seluruh Indonesia";

export default function Image() {
  return ogImage({ kicker: "Wilayah", title: "Layanan IT dari Sumatera Utara untuk seluruh Indonesia" });
}
