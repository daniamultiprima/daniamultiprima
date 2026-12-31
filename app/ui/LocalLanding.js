import Link from "next/link";
import JsonLd from "./JsonLd";
import Journey from "./Journey";
import { Reveal, RevealGroup, RevealItem } from "./Motion";
import { CaseGrid, CheckList, CTA, CtaButtons, FAQ, PageHero, PaketHarga, PriceFrom, RelatedPosts, Section, SectionHead, Testimonials, Visual, priceOffer } from "./blocks";
import { POSTS } from "@/artikel/posts";
import { PROJECTS } from "@/lib/content";
import { MEDAN_KECAMATAN, MEDAN_PAGES, MEDAN_SEKITAR } from "@/lib/medan-pages";
import { KABS } from "@/lib/regions";
import { SITE, faqLd, fullAddress, pageMeta, waLink } from "@/lib/site";

export function localMeta(page) {
  return pageMeta({ title: page.metaTitle, description: page.metaDescription, path: `/${page.slug}` });
}

export default function LocalLanding({ page }) {
  const projects = page.projects.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  // Kartu contoh situs (opsional, lib/medan-pages.js): kebutuhan, yang dibangun, dan kota asli proyek
  const contoh = (page.contohSitus || []).map((c) => ({ c, p: PROJECTS.find((x) => x.id === c.id) })).filter((x) => x.p);
  const others = MEDAN_PAGES.filter((p) => p.slug !== page.slug);
  const url = `${SITE.url}/${page.slug}`;
  const crumbName = page.h1;
  const sumut = KABS.filter((k) => k.prov === "12");
  const nearLink = (n) => sumut.find((k) => k.nama.toLowerCase() === n.toLowerCase());

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: crumbName,
    serviceType: page.short,
    description: page.metaDescription,
    url,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: [{ "@type": "City", name: "Medan" }, ...MEDAN_SEKITAR.map((n) => ({ "@type": "AdministrativeArea", name: n }))],
    ...(page.hargaMulai ? { offers: priceOffer(url) } : {}),
  };

  return (
    <>
      <JsonLd data={[serviceLd, faqLd(page.faqs)]} />
      <PageHero
        crumbs={[{ name: crumbName, href: `/${page.slug}` }]}
        kicker="Medan & sekitarnya"
        title={page.h1}
        lead={page.lead}
        visual={<Visual type={page.visual} className={page.visual === "browser" ? "" : "flex justify-center"} />}
      >
        <CtaButtons message={`Halo DMP, saya ingin konsultasi soal ${page.short.toLowerCase()} di Medan.`} />
        {page.hargaMulai && <PriceFrom />}
      </PageHero>

      <Section dots>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="t-h2">{page.introJudul || `Kenapa ${page.short.toLowerCase()} perlu digarap serius`}</h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink-600">
              {page.intro.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
          </Reveal>
          {/* Alamat di Google Business Profile disembunyikan (bisnis area layanan), jadi halaman ini tidak mengajak
              datang ke kantor. Yang ditawarkan: tim datang ke lokasi klien di Medan dan sekitarnya. */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="px-box px-drop">
              <div className="bg-ink px-3 py-2 font-pixel text-[11px] uppercase tracking-wider text-white">tatap muka di lokasi anda</div>
              <div className="p-6">
                <p className="text-[15px] leading-relaxed text-ink-600">
                  Untuk klien di Medan, Deli Serdang, Binjai, dan sekitarnya, tim kami datang ke kantor Anda untuk rapat, survei, dan pelatihan.
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-ink-500">
                  Kantor pusat: {fullAddress}
                  <br />
                  {SITE.hours}
                </p>
                <a href={waLink(`Halo DMP, saya ingin membuat janji temu soal ${page.short.toLowerCase()} di Medan.`)} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-6 w-full">
                  Buat janji temu
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {page.isi?.length > 0 && (
        <Section>
          <Reveal className="prose-px max-w-3xl text-[17px] leading-relaxed text-ink-600">
            {page.isi.map((b) => (
              <div key={b.judul}>
                <h2>{b.judul}</h2>
                {b.paragraf.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            ))}
          </Reveal>
        </Section>
      )}

      <Section tone="white">
        <SectionHead kicker="Yang bisa kami buatkan" title={`Jenis ${page.short.toLowerCase()} yang kami kerjakan`} />
        <RevealGroup className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {page.types.map((t, i) => (
            <RevealItem key={t.t} className="px-box h-full p-5 md:p-6">
              <span className="font-pixel text-[22px] text-brand-600">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-2 max-md:!text-[18px] md:mt-3">{t.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{t.d}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section dots>
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal className="px-box px-drop p-7 md:p-9">
            <h2 className="t-h3">Yang sudah termasuk</h2>
            <div className="mt-6">
              <CheckList items={page.included} cols={1} />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="px-box px-drop p-7 md:p-9" style={{ "--bg": "#0F1A33", "--sh": "#2563EB" }}>
            <h2 className="t-h3 !text-white">Berapa biayanya?</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-300">Setiap proyek berbeda. Harga ditentukan oleh:</p>
            <ul className="mt-5 space-y-3">
              {page.priceFactors.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] text-ink-300">
                  <i className="mt-2 h-2 w-2 shrink-0 bg-brand-400" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-white">Kirim kebutuhan Anda, kami balas dengan rincian biaya dan jadwal tertulis.</p>
            {page.slug === "jasa-pembuatan-website-medan" && (
              <Link href="/artikel/biaya-pembuatan-website-medan" className="mt-3 inline-block text-[15px] font-bold text-brand-300 hover:underline">
                Baca: kisaran biaya pembuatan website di Medan →
              </Link>
            )}
          </Reveal>
        </div>
      </Section>

      <PaketHarga paket={page.paket} hargaEkatalog={page.hargaEkatalog} tone="white" />

      <Section tone="blue">
        <SectionHead kicker="Prosesnya" title="Dari obrolan pertama sampai online" />
        <div className="mt-12">
          <Journey steps={page.steps} />
        </div>
      </Section>

      {contoh.length > 0 ? (
        <Section tone="white">
          <SectionHead kicker="Contoh situs klien" title="Lima situs yang sudah kami bangun" />
          <RevealGroup className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {contoh.map(({ c, p }) => (
              <RevealItem key={c.id} className="px-box flex h-full flex-col p-5 md:p-6">
                <span className="font-pixel text-[11px] uppercase tracking-wider text-brand-700">{c.kota || "Kota klien belum dicantumkan"}</span>
                <h3 className="t-h3 mt-2 max-md:!text-[18px]">{p.title}</h3>
                <p className="mt-1 text-[14px] font-semibold text-ink-500">{p.client}</p>
                <dl className="mt-4 flex-1 space-y-3 text-[15px] leading-relaxed text-ink-600">
                  <div>
                    <dt className="font-bold text-ink">Kebutuhan</dt>
                    <dd>{c.kebutuhan}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Yang kami bangun</dt>
                    <dd>{c.dibangun}</dd>
                  </div>
                </dl>
                {c.href && (
                  <Link href={c.href} className="mt-4 text-[14px] font-bold text-brand-700 hover:underline">
                    {c.href.startsWith("/portfolio") ? "Baca studi kasusnya →" : "Lihat layanannya →"}
                  </Link>
                )}
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      ) : projects.length > 0 && (
        <Section tone="white">
          <SectionHead kicker="Contoh proyek" title="Yang sudah kami kerjakan" />
          <div className="mt-12">
            <CaseGrid projects={projects.slice(0, 3)} />
          </div>
        </Section>
      )}

      <Testimonials page={`/${page.slug}`} />

      <Section dots>
        <SectionHead kicker="Area layanan" title="Seluruh Medan dan sekitarnya" lead="Klien di wilayah ini bisa bertemu langsung dengan tim kami. Kota lain di Indonesia kami layani secara online." />
        <Reveal className="mt-10">
          <h3 className="font-pixel text-[11px] uppercase tracking-wider text-ink-600">21 kecamatan di Kota Medan</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {MEDAN_KECAMATAN.map((k) => (
              <li key={k} className="chip">
                {k}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-pixel text-[11px] uppercase tracking-wider text-ink-600">Sekitar Medan</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {MEDAN_SEKITAR.map((n) => {
              const k = nearLink(n);
              return <li key={n}>{k ? <Link href={k.href} className="chip">{n}</Link> : <span className="chip">{n}</span>}</li>;
            })}
          </ul>
        </Reveal>
      </Section>

      <Section tone="white" narrow>
        <SectionHead kicker="Tanya jawab" title={`Seputar ${page.short.toLowerCase()} di Medan`} />
        <div className="mt-10">
          <FAQ items={page.faqs} />
        </div>
        <div className="mt-14">
          <h2 className="text-[15px] font-bold text-ink">Layanan lain di Medan</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/${o.slug}`} className="chip">
                  {o.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <RelatedPosts posts={[...POSTS.filter((p) => p.related === `/${page.slug}`), ...POSTS.filter((p) => p.related !== `/${page.slug}`)]} />
      <CTA message={`Halo DMP, saya ingin konsultasi soal ${page.short.toLowerCase()} di Medan.`} />
    </>
  );
}
