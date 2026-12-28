import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/ui/JsonLd";
import PixelIcon from "@/ui/PixelIcon";
import Journey from "@/ui/Journey";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Motion";
import { CaseGrid, CheckList, CTA, CtaButtons, FAQ, PageHero, PaketHarga, PriceFrom, RelatedPosts, Section, SectionHead, Testimonials, Visual, priceOffer } from "@/ui/blocks";
import { POSTS, postsFor } from "../../artikel/posts";
import { LAYANAN_TEKNIS, LAYANAN_UTAMA, SERVICE_PAGES, getServicePage } from "@/lib/service-pages";
import { PROJECTS } from "@/lib/content";
import { CASE_STUDIES } from "@/lib/case-studies";
import { KLIEN_REGIONS } from "@/lib/regions";
import { SITE, faqLd, pageMeta } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return pageMeta({ title: page.metaTitle, description: page.metaDescription, path: `/services/${slug}` });
}

const VISUAL = {
  "konsultan-it": "dashboard",
  "konsultan-ai": "chat",
  "pembuatan-aplikasi": "phone",
  "pembuatan-website": "browser",
  "spbe-smart-city": "dashboard",
  "keamanan-siber": "security",
  "instalasi-jaringan": "dashboard",
  "pemasangan-cctv": "security",
  "server-cloud": "security",
  "it-support": "chat",
  "erp-crm": "dashboard",
  "integrasi-api": "phone",
  "jasa-seo": "browser",
  "pelatihan-it": "chat",
  "dashboard-analitik": "dashboard",
  "internet-of-things": "dashboard",
  "pembuatan-sistem-informasi": "dashboard",
  "aplikasi-absensi-asn": "phone",
  "aplikasi-e-office": "dashboard",
  "aplikasi-ppdb-spmb": "browser",
  "pembuatan-lms": "browser",
  "pembuatan-toko-online": "browser",
  "maintenance-website-aplikasi": "security",
  "desain-ui-ux": "phone",
  "jasa-pentest": "security",
  "chatbot-whatsapp-ai": "chat",
  "ai-agent": "chat",
};

const STEPS = [
  { t: "Konsultasi", d: "Kami pahami masalah dan target Anda.", time: "gratis" },
  { t: "Proposal", d: "Ruang lingkup, jadwal, dan biaya tertulis.", time: "3–7 hari" },
  { t: "Pengerjaan", d: "Bertahap, dengan demo rutin.", time: "per sprint" },
  { t: "Pendampingan", d: "Pelatihan, garansi, dan perawatan.", time: "seterusnya" },
];

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const projects = page.projects.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  const others = [...LAYANAN_UTAMA, ...LAYANAN_TEKNIS].filter((p) => p.slug !== slug);
  const related = (page.related || []).map(getServicePage).filter(Boolean);
  const parent = page.parent ? getServicePage(page.parent) : null;
  const siblings = parent ? SERVICE_PAGES.filter((p) => p.parent === parent.slug && p.slug !== slug) : [];
  const highlight = page.highlight ? PROJECTS.find((p) => p.id === page.highlight) : null;
  const highlightCase = highlight && CASE_STUDIES.find((c) => c.id === highlight.id);
  const url = `${SITE.url}/services/${slug}`;
  const type = VISUAL[slug];

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.name,
    serviceType: page.name,
    description: page.metaDescription,
    url,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "Country", name: "Indonesia" },
    ...(page.hargaMulai ? { offers: priceOffer(url) } : {}),
  };

  return (
    <>
      <JsonLd data={[serviceLd, faqLd(page.faqs)]} />
      <PageHero
        crumbs={[
          { name: "Layanan", href: "/services" },
          ...(parent ? [{ name: parent.name, href: `/services/${parent.slug}` }] : []),
          { name: page.name, href: `/services/${slug}` },
        ]}
        kicker={page.name}
        title={page.h1}
        lead={page.lead}
        visual={<Visual type={type} className={type === "browser" ? "" : "flex justify-center"} />}
      >
        <CtaButtons message={`Halo DMP, saya ingin konsultasi tentang ${page.name}.`} />
        {page.hargaMulai && <PriceFrom />}
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="t-h2">Tentang {page.name}</h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink-600">
              {page.intro.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="px-box px-drop p-7" style={{ "--bg": "#DCE8FF" }}>
              <h3 className="t-h3">Masalah yang sering kami temui</h3>
              <ul className="mt-5 space-y-5">
                {page.problems.map((pr) => (
                  <li key={pr.t} className="flex gap-3">
                    <span className="mt-1 h-3 w-3 shrink-0 bg-brand-600" />
                    <div>
                      <p className="font-bold text-ink">{pr.t}</p>
                      <p className="mt-1 text-[15px] text-ink-600">{pr.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {highlight && (
        <Section tone="white" className="!pb-0">
          <Reveal className="px-box px-drop grid gap-8 p-6 sm:p-8 md:p-10 lg:grid-cols-12" style={{ "--bg": "#DCE8FF", "--sh": "#1E3A8A" }}>
            <div className="lg:col-span-7">
              <p className="font-pixel text-[11px] uppercase tracking-wider text-brand-800">Studi kasus · {highlight.client}</p>
              <h2 className="t-h2 mt-3 max-sm:!text-[26px]">{highlight.title}</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-600">{highlight.desc}</p>
              {highlightCase && (
                <Link href={`/portfolio/${highlight.id}`} className="mt-6 inline-flex items-center gap-1.5 py-1.5 text-[15px] font-bold text-brand-800 hover:underline">
                  Baca studi kasus lengkap →
                </Link>
              )}
            </div>
            <div className="lg:col-span-5">
              {highlightCase ? <CheckList items={highlightCase.solution.slice(0, 4)} cols={1} /> : null}
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Teknologi">
                {highlight.tech.map((t) => (
                  <li key={t} className="bg-white px-2 py-1 font-pixel text-[11px] text-ink-700">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>
      )}

      <Section tone="white">
        <SectionHead kicker="Cakupan" title={`Yang termasuk dalam ${page.name}`} />
        <RevealGroup className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {page.features.map((f) => (
            <RevealItem key={f.t} className="px-box flex h-full gap-4 p-5 md:block md:p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center bg-ink text-white md:h-12 md:w-12">
                <PixelIcon name={f.icon} size={24} />
              </span>
              <div>
                <h3 className="t-h3 max-md:!text-[18px] md:mt-5">{f.t}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-500 md:mt-2">{f.d}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <PaketHarga paket={page.paket} hargaEkatalog={page.hargaEkatalog} />

      <Section tone="blue">
        <SectionHead kicker="Prosesnya" title={`Tahapan ${page.name}`} />
        <div className="mt-12">
          <Journey steps={page.process || STEPS} />
        </div>
      </Section>

      {projects.length > 0 && (
        <Section dots>
          <SectionHead kicker="Contoh proyek" title="Sudah kami kerjakan" />
          <div className="mt-12">
            <CaseGrid projects={projects} current={slug} />
          </div>
        </Section>
      )}

      <Testimonials page={`/services/${slug}`} />

      {(related.length > 0 || parent) && (
        <Section tone="blue">
          <SectionHead kicker={parent ? `Bagian dari ${parent.name}` : "Layanan spesifik"} title={parent ? "Layanan terkait" : `Lebih spesifik soal ${page.name}`} />
          <RevealGroup className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {(parent ? [parent, ...siblings] : related).map((r) => (
              <RevealItem key={r.slug} className="h-full">
                <Link href={`/services/${r.slug}`} className="px-box px-drop px-lift group flex h-full gap-4 p-5 md:p-6" style={{ "--bg": "#fff" }}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-ink text-white group-hover:bg-brand-600">
                    <PixelIcon name={r.icon} size={24} />
                  </span>
                  <span>
                    <span className="block font-bold text-ink group-hover:text-brand-700">{r.name}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-ink-500">{r.lead}</span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      )}

      <Section tone="white" narrow>
        <SectionHead kicker="Tanya jawab" title={`Seputar ${page.name}`} />
        <div className="mt-10">
          <FAQ items={page.faqs} />
        </div>
        <div className="mt-14">
          <h2 className="text-[15px] font-bold text-ink">Wilayah klien kami</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {KLIEN_REGIONS.map((k) => (
              <li key={k.kode}>
                <Link href={k.href} className="chip">
                  {k.nama}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/wilayah" className="chip">
                Cari daerah Anda →
              </Link>
            </li>
          </ul>
          <h2 className="mt-10 text-[15px] font-bold text-ink">Layanan lainnya</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="chip">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <RelatedPosts posts={[...postsFor(`/services/${slug}`), ...POSTS.filter((p) => p.related !== `/services/${slug}`)].slice(0, 3)} />
      <CTA message={`Halo DMP, saya ingin konsultasi tentang ${page.name}.`} />
    </>
  );
}
