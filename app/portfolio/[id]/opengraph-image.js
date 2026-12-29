import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { PROJECTS } from "@/lib/content";
import { CASE_STUDIES } from "@/lib/case-studies";

export const dynamic = "force-static";

export const generateStaticParams = () => CASE_STUDIES.map((c) => ({ id: c.id }));

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "Studi kasus PT Dania Multi Prima";

export default async function Image({ params }) {
  const { id } = await params;
  const p = PROJECTS.find((x) => x.id === id);
  return ogImage({ kicker: `Studi kasus · ${p.client}`, title: p.title });
}
