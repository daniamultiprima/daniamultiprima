import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/ui/JsonLd";
import { Reveal } from "@/ui/Motion";
import { CaseGrid, CheckList, CTA, PageHero, Section, SectionHead } from "@/ui/blocks";
import { PROJECTS } from "@/lib/content";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";
import { getServicePage } from "@/lib/service-pages";
import { getKabByKode } from "@/lib/regions";
import { SITE, pageMeta } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ id: c.id }));
}

const projectOf = (id) => PROJECTS.find((p) => p.id === id);

export async function generateMetadata({ params }) {
  const { id } = await params;
  const c = getCaseStudy(id);
  const p = c && projectOf(id);
  if (!p) return {};
  return pageMeta({
    title: c.metaTitle || `Studi Kasus ${p.title} – ${p.client}`,
    description: c.metaDescription || `${p.desc} Studi kasus proyek PT Dania Multi Prima untuk ${p.client}: kebutuhan, solusi, dan teknologi yang dipakai.`,
    path: `/portfolio/${id}`,
  });
}

// Layanan terkait: slug /services/… atau URL lengkap (mis. situs SIMRS DMP)
function serviceLink(service) {
  if (!service) return null;
  if (service.startsWith("http")) return { href: service, label: "Situs produk SIMRS DMP", external: true };
  const s = getServicePage(service);
  return s ? { href: `/services/${s.slug}`, label: s.name, external: false } : null;
}

export default async function CaseStudyPage({ params }) {
  const { id } = await params;
  const c = getCaseStudy(id);
  const p = c && projectOf(id);
  if (!p) notFound();

  const url = `${SITE.url}/portfolio/${id}`;
  const service = serviceLink(c.service);
  const kab = c.region ? getKabByKode(c.region) : null;
  const others = CASE_STUDIES.filter((x) => x.id !== id)
    .map((x) => projectOf(x.id))
    .filter((x) => x && (x.cat === p.cat || x.client === p.client))
    .slice(0, 3);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `Studi kasus: ${p.title}`,
    description: p.desc,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    ...(c.published ? { datePublished: c.published } : {}),
    ...(c.updated ? { dateModified: c.updated } : {}),
    author: { "@id": `${SITE.url}/#organization` },
    publisher: { "@id": `${SITE.url}/#organization` },
    about: { "@type": "CreativeWork", name: p.title, description: p.desc, creator: { "@id": `${SITE.url}/#organization` }, sourceOrganization: { "@type": "Organization", name: p.client } },
    inLanguage: "id-ID",
  };

  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        crumbs={[
          { name: "Portofolio", href: "/portfolio" },
          { name: p.title, href: `/portfolio/${id}` },
        ]}
        kicker={`Studi kasus · ${p.cat}`}
        title={c.h1 || p.title}
        lead={p.desc}
      >
        <dl className="mt-8 grid gap-4 text-[15px] sm:grid-cols-3">
          <div>
            <dt className="font-pixel text-[11px] uppercase tracking-wider text-ink-500">Klien</dt>
            <dd className="mt-1 font-bold text-ink">{p.client}</dd>
          </div>
          {kab && (
            <div>
              <dt className="font-pixel text-[11px] uppercase tracking-wider text-ink-500">Lokasi</dt>
              <dd className="mt-1 font-bold text-ink">
                <Link href={kab.href} className="hover:underline">
                  {kab.label}
                </Link>
              </dd>
            </div>
          )}
          {c.year && (
            <div>
              <dt className="font-pixel text-[11px] uppercase tracking-wider text-ink-500">Tahun</dt>
              <dd className="mt-1 font-bold text-ink">{c.year}</dd>
            </div>
          )}
        </dl>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="px-box px-drop relative aspect-[16/10] bg-white bg-pixel-dots">
              <Image src={p.logo} alt={`Logo ${p.client}`} fill sizes="(min-width:1024px) 420px, 90vw" className="object-contain p-10" />
            </div>
            <h2 className="mt-8 text-[15px] font-bold text-ink">Teknologi</h2>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Teknologi">
              {p.tech.map((t) => (
                <li key={t} className="bg-sand px-2 py-1 font-pixel text-[11px] text-ink-700">
                  {t}
                </li>
              ))}
            </ul>
            {service && (
              <p className="mt-8 text-[15px] text-ink-600">
                Layanan terkait:{" "}
                {service.external ? (
                  <a href={service.href} className="font-bold text-brand-800 hover:underline">
                    {service.label} →
                  </a>
                ) : (
                  <Link href={service.href} className="font-bold text-brand-800 hover:underline">
                    {service.label} →
                  </Link>
                )}
              </p>
            )}
            {c.links?.length > 0 && (
              <ul className="mt-3 space-y-2 text-[15px]">
                {c.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} className="font-bold text-brand-800 hover:underline">
                        {l.label} →
                      </a>
                    ) : (
                      <Link href={l.href} className="font-bold text-brand-800 hover:underline">
                        {l.label} →
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
          <div className="lg:col-span-7">
            <h2 className="t-h3">Kebutuhan klien</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-700">{c.need}</p>
            <h2 className="t-h3 mt-10">Yang kami bangun</h2>
            <div className="mt-5">
              <CheckList items={c.solution} cols={1} />
            </div>
            {c.results?.length > 0 && (
              <>
                <h2 className="t-h3 mt-10">Hasil</h2>
                <div className="mt-5">
                  <CheckList items={c.results} cols={1} />
                </div>
              </>
            )}
          </div>
        </div>
      </Section>

      {c.images?.length > 0 && (
        <Section>
          <SectionHead kicker="Tampilan" title="Cuplikan sistem" />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {c.images.map((img) => (
              <div key={img.src} className="px-box px-drop relative aspect-[16/10] bg-white">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 45vw, 90vw" className="object-cover" />
              </div>
            ))}
          </div>
        </Section>
      )}

      {c.quote && (
        <Section tone="blue" narrow>
          <figure className="px-box px-drop p-7 sm:p-10" style={{ "--bg": "#fff" }}>
            <blockquote className="text-[19px] leading-relaxed text-ink-700">“{c.quote.text}”</blockquote>
            <figcaption className="mt-6 border-t-2 border-dashed border-line pt-4">
              <span className="block font-bold text-ink">{c.quote.name}</span>
              <span className="block text-[14px] text-ink-500">
                {c.quote.role}, {p.client}
              </span>
            </figcaption>
          </figure>
        </Section>
      )}

      {others.length > 0 && (
        <Section>
          <SectionHead kicker="Studi kasus lain" title={`Proyek ${p.cat.toLowerCase()} lainnya`} action={
              <Link href="/portfolio" className="btn btn-light btn-sm shrink-0 self-start md:self-auto">
                Semua portofolio
              </Link>
            }
          />
          <div className="mt-10">
            <CaseGrid projects={others} />
          </div>
        </Section>
      )}

      <CTA title="Punya kebutuhan serupa?" message={`Halo DMP, saya tertarik dengan proyek seperti ${p.title}. Bisa konsultasi?`} />
    </>
  );
}
