import Link from "next/link";
import JsonLd from "@/ui/JsonLd";
import PixelIcon from "@/ui/PixelIcon";
import { RevealGroup, RevealItem } from "@/ui/Motion";
import ServicesExplorer from "./ServicesExplorer";
import { CTA, CtaButtons, PageHero, Section, SectionHead, ServiceShowcase } from "@/ui/blocks";
import { SERVICES } from "@/lib/content";
import { LAYANAN_SPESIFIK, getServicePage } from "@/lib/service-pages";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Layanan IT: Website, Aplikasi, AI & Keamanan Siber",
  description:
    "Layanan IT lengkap: website, aplikasi, chatbot AI, Pemerintah Digital, jaringan, server, dan keamanan siber untuk bisnis dan instansi se-Indonesia.",
  path: "/services",
});

const catalogLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Layanan IT PT Dania Multi Prima",
  url: `${SITE.url}/services`,
  itemListElement: SERVICES.map((s) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: s.title,
      description: s.desc,
      ...(s.href ? { url: s.href } : s.slug ? { url: `${SITE.url}/services/${s.slug}` } : {}),
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: "Indonesia",
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={catalogLd} />
      <PageHero
        crumbs={[{ name: "Layanan", href: "/services" }]}
        title="Layanan IT untuk bisnis dan instansi"
        lead="Satu tim untuk seluruh kebutuhan teknologi: bikin website dan aplikasi, menerapkan AI, memasang jaringan, sampai pengadaan perangkat lewat E-Katalog."
      >
        <CtaButtons />
      </PageHero>
      <Section dots>
        <SectionHead
          kicker="Paling sering dicari"
          title="Layanan utama"
          action={
            <Link href="/solutions" className="btn btn-light btn-sm shrink-0 self-start md:self-auto">
              Solusi per sektor
            </Link>
          }
        />
        <div className="mt-14">
          <ServiceShowcase />
        </div>
      </Section>
      <Section tone="white">
        <SectionHead kicker="Katalog lengkap" title={`Semua ${SERVICES.length} layanan`} lead="Pilih kategori untuk menyaring." />
        <div className="mt-10">
          <ServicesExplorer />
        </div>
      </Section>
      <Section>
        <SectionHead
          kicker="Lebih spesifik"
          title="Solusi untuk kebutuhan tertentu"
          lead="Halaman khusus untuk kebutuhan yang paling sering ditanyakan, masing-masing bagian dari salah satu layanan utama."
        />
        <RevealGroup className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {LAYANAN_SPESIFIK.map((r) => {
            const parent = r.parent ? getServicePage(r.parent) : null;
            return (
              <RevealItem key={r.slug} className="h-full">
                <Link href={`/services/${r.slug}`} className="px-box px-drop px-lift group flex h-full gap-4 p-5 md:p-6" style={{ "--bg": "#fff" }}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-ink text-white group-hover:bg-brand-600">
                    <PixelIcon name={r.icon} size={24} />
                  </span>
                  <span>
                    {parent && <span className="block font-pixel text-[11px] uppercase tracking-wider text-ink-500">{parent.name}</span>}
                    <span className="mt-1 block font-bold text-ink group-hover:text-brand-700">{r.name}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-ink-500">{r.lead}</span>
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Section>
      <CTA title="Belum yakin butuh yang mana?" lead="Ceritakan masalahnya saja. Kami bantu menentukan solusi yang paling masuk akal untuk anggaran Anda." />
    </>
  );
}
