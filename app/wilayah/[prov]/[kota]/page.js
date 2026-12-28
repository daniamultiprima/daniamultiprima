import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/ui/JsonLd";
import PixelIcon from "@/ui/PixelIcon";
import { KabShape, ProvinceMap } from "@/ui/maps";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Motion";
import { CaseGrid, CTA, CtaButtons, FAQ, PageHero, RelatedPosts, Section, SectionHead } from "@/ui/blocks";
import { POSTS } from "../../../artikel/posts";
import { ISLAND_INTRO, kabIntro, kabSolutions } from "../../region-copy";
import { PROJECTS } from "@/lib/content";
import { MEDAN_PAGES } from "@/lib/medan-pages";
import { KABS, KLIEN_REGIONS, getKab, isPrioritas, titleName } from "@/lib/regions";
import { kabIndexed } from "@/lib/wilayah-index";
import { getKotaKhusus } from "@/lib/kota-khusus";
import { SITE, faqLd, pageMeta } from "@/lib/site";

export const dynamicParams = false;

const MEDAN = "12.71";

export function generateStaticParams() {
  return KABS.map((k) => ({ prov: k.province.slug, kota: k.slug }));
}

export async function generateMetadata({ params }) {
  const { prov, kota } = await params;
  const k = getKab(prov, kota);
  if (!k) return {};
  // Kota Medan: halaman penghubung proyek & klien. Keyword jasa Medan ditangani halaman /jasa-…-medan
  // dan beranda, jadi judul halaman ini sengaja tidak memakai kata "jasa" atau "software house".
  if (k.kode === MEDAN) {
    return pageMeta({
      title: "Proyek dan Klien DMP di Medan",
      description: "Proyek PT Dania Multi Prima untuk klien di Kota Medan, dari Universitas Sumatera Utara dan Politeknik Negeri Medan sampai RS Prima Vision dan SMP Darussalam.",
      path: k.href,
    });
  }
  // Kota dengan isi khusus (lib/kota-khusus.js)
  const kh = getKotaKhusus(k.kode);
  if (kh) return pageMeta({ title: kh.metaTitle, description: kh.metaDescription, path: k.href, noindex: !kabIndexed(k) });
  const name = titleName(k);
  const long = `Jasa Pembuatan Website & Konsultan IT ${name}`;
  const desc = `Jasa pembuatan website, aplikasi, dan konsultan IT di ${k.label}, ${k.province.nama}. Untuk pemda, sekolah, RS, dan UMKM. Konsultasi gratis.`;
  return pageMeta({
    title: long.length > 54 ? `Jasa Pembuatan Website ${name}` : long,
    description: desc.length > 160 ? `Jasa pembuatan website, aplikasi, dan konsultan IT di ${k.label}. Untuk pemda, sekolah, RS, dan UMKM. Konsultasi gratis.` : desc,
    path: k.href,
    noindex: !kabIndexed(k),
  });
}

function KabVisual({ k }) {
  return (
    <div className="px-box px-drop">
      <div className="bg-ink px-3 py-2 font-pixel text-[11px] uppercase tracking-wider text-white">
        <span className="block truncate">{k.label}</span>
      </div>
      <div className="grid grid-cols-5 bg-brand-50 bg-pixel-dots">
        <div className="col-span-3 grid place-items-center p-5">
          {k.map.bits.length > 2 ? <KabShape kab={k} /> : <PixelIcon name="mapPinned" size={96} className="text-brand-600" />}
        </div>
        <div className="col-span-2 border-l-[3px] border-ink bg-white p-3">
          <p className="font-pixel text-[11px] uppercase text-ink-500">Di {k.province.nama}</p>
          <div className="mt-2">
            <ProvinceMap prov={k.province} highlight={k.kode} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Halaman penghubung untuk Kota Medan (audit SEO 21 Des 2026, bagian G)
function MedanHub({ k }) {
  const sekitar = KLIEN_REGIONS.filter((r) => r.prov === "12" && r.kode !== MEDAN);
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Proyek dan klien PT Dania Multi Prima di Medan",
    url: `${SITE.url}${k.href}`,
    about: { "@type": "City", name: "Medan", containedInPlace: { "@type": "AdministrativeArea", name: "Sumatera Utara" } },
    publisher: { "@id": `${SITE.url}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: k.projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: `${p.title} – ${p.client}` })),
    },
  };
  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        crumbs={[
          { name: "Wilayah", href: "/wilayah" },
          { name: k.province.nama, href: `/wilayah/${k.province.slug}` },
          { name: k.label, href: k.href },
        ]}
        kicker={k.province.nama}
        title="Proyek dan klien DMP di Medan"
        lead="Sistem yang sudah kami bangun untuk kampus, rumah sakit, dan sekolah di Kota Medan, ditambah halaman layanan untuk klien di Medan dan sekitarnya."
        visual={<KabVisual k={k} />}
      >
        <CtaButtons message="Halo DMP, saya dari Kota Medan ingin konsultasi." />
      </PageHero>

      <Section dots>
        <SectionHead kicker={`${k.projects.length} proyek di Kota Medan`} title="Yang sudah kami kerjakan di Medan" />
        <div className="mt-12">
          <CaseGrid projects={k.projects} />
        </div>
      </Section>

      <Section tone="white">
        <SectionHead kicker="Layanan untuk klien di Medan" title="Pilih layanan yang Anda butuhkan" lead="Klien di Medan dan sekitarnya bisa bertemu langsung dengan tim kami untuk rapat, survei, dan pelatihan." />
        <RevealGroup className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {MEDAN_PAGES.map((m) => (
            <RevealItem key={m.slug} className="h-full">
              <Link href={`/${m.slug}`} className="px-box px-drop px-lift group flex h-full flex-col p-5 md:p-6">
                <h3 className="t-h3 max-md:!text-[18px]">{m.h1}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-500">{m.lead}</p>
                <span className="mt-4 text-[14px] font-bold text-brand-700">Lihat layanan →</span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section dots>
        <SectionHead kicker="Sekitar Medan" title="Klien kami di Sumatera Utara" />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sekitar.map((r) => (
            <li key={r.kode}>
              <Link href={r.href} prefetch={false} className="px-box px-lift flex items-center justify-between gap-3 p-4">
                <span>
                  <span className="block font-bold text-ink">{r.label}</span>
                  <span className="block text-[13px] text-ink-500">{[...new Set(r.projects.map((p) => p.client))].join(", ")}</span>
                </span>
                <PixelIcon name="arrow" size={24} className="shrink-0 text-ink-400" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CTA message="Halo DMP, saya dari Kota Medan ingin konsultasi." />
    </>
  );
}

export default async function KabPage({ params }) {
  const { prov, kota } = await params;
  const k = getKab(prov, kota);
  if (!k) notFound();
  if (k.kode === MEDAN) return <MedanHub k={k} />;

  // Isi khusus kota (lib/kota-khusus.js). Tanpa data ini, semua bagian di bawah memakai templat umum.
  const kh = getKotaKhusus(k.kode);
  const intro = kabIntro(k);
  const solutions = kabSolutions(k);
  const contoh = kh?.contoh?.length ? kh.contoh.map((id) => PROJECTS.find((x) => x.id === id)).filter(Boolean) : null;
  const projects = k.projects.length ? k.projects : k.province.projects.length ? k.province.projects : PROJECTS.filter((x) => ["jare-ai", "dashboard-sergai", "telkom-pm"].includes(x.id));
  const projectNote = contoh ? "Contoh pekerjaan" : k.projects.length ? `Proyek di ${k.label}` : k.province.projects.length ? `Proyek di ${k.province.nama}` : "Contoh proyek";
  const medanArea = k.prov === "12" && isPrioritas(k);

  const faqs = kh?.faqs?.length ? kh.faqs : [
    { q: `Apakah DMP melayani pembuatan website dan aplikasi di ${k.label}?`, a: `Ya. Klien di ${k.label} kami layani lewat rapat online, demo progres rutin, dan kunjungan ke lokasi saat implementasi atau pelatihan bila diperlukan.` },
    { q: `Apakah instansi pemerintah di ${k.nama} bisa membeli lewat E-Katalog?`, a: "Bisa. PT Dania Multi Prima terdaftar sebagai penyedia di E-Katalog LKPP (INAPROC), sehingga pengadaan dapat dilakukan melalui jalur resmi." },
    { q: "Berapa lama dan berapa biayanya?", a: "Website sederhana umumnya 2–4 minggu, aplikasi atau sistem yang lebih besar 2–6 bulan. Biaya mengikuti fitur dan skala, dan dijelaskan tertulis setelah konsultasi gratis." },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Jasa pembuatan website, aplikasi & konsultan IT di ${k.label}`,
    url: `${SITE.url}${k.href}`,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: {
      "@type": k.tipe === "Kota" ? "City" : "AdministrativeArea",
      name: k.label,
      containedInPlace: { "@type": "AdministrativeArea", name: k.province.nama },
    },
    serviceType: ["Pembuatan website", "Pembuatan aplikasi", "Konsultan IT", "Konsultan AI"],
  };

  return (
    <>
      <JsonLd data={[ld, faqLd(faqs)]} />
      <PageHero
        crumbs={[
          { name: "Wilayah", href: "/wilayah" },
          { name: k.province.nama, href: `/wilayah/${k.province.slug}` },
          { name: k.label, href: k.href },
        ]}
        kicker={k.province.nama}
        title={kh?.h1 || `Jasa pembuatan website, aplikasi & konsultan IT di ${k.label}`}
        lead={kh?.lead || `Untuk pemerintah daerah, sekolah, rumah sakit, dan pelaku usaha di ${k.nama}. Konsultasi gratis, dikerjakan bertahap, dan didampingi sampai sistemnya dipakai.`}
        visual={<KabVisual k={k} />}
      >
        <CtaButtons message={`Halo DMP, saya dari ${k.label} ingin konsultasi.`} />
      </PageHero>

      <Section>
        <Reveal className="max-w-3xl space-y-5 text-[17px] leading-relaxed text-ink-600">
          {kh?.isi?.length ? (
            <div className="prose-px">
              {kh.isi.map((b) => (
                <div key={b.judul}>
                  <h2>{b.judul}</h2>
                  {(b.paragraf || []).map((t, i) => (
                    <p key={i}>{t}</p>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <>
              <h2 className="t-h2">Kebutuhan digital di {k.label}</h2>
              {intro.map((t) => (
                <p key={t.slice(0, 30)}>{t}</p>
              ))}
              <p>{ISLAND_INTRO[k.pulau]}</p>
            </>
          )}
          {medanArea && (
            <div className="px-box p-5" style={{ "--bg": "#DCE8FF" }}>
              <p className="font-bold text-ink">{k.label} termasuk area tatap muka kami di sekitar Medan. Lihat layanan untuk klien di Medan dan sekitarnya:</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {MEDAN_PAGES.map((m) => (
                  <li key={m.slug}>
                    <Link href={`/${m.slug}`} className="chip">
                      {m.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>
      </Section>

      <Section tone="white">
        <SectionHead kicker="Rekomendasi" title={`Solusi yang paling sering dibutuhkan di daerah seperti ${k.nama}`} />
        <RevealGroup className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-8">
          {solutions.map((s) => (
            <RevealItem key={s.t} className="h-full">
              <Link href={s.href} className="px-box px-drop px-lift group flex h-full gap-4 p-5 md:flex-col md:gap-0 md:p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-ink text-white group-hover:bg-brand-600 md:h-14 md:w-14">
                  <PixelIcon name={s.icon} size={48} className="max-md:scale-75" />
                </span>
                <div className="flex flex-1 flex-col">
                  <h3 className="t-h3 max-md:!text-[18px] md:mt-5">{s.t}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-500">{s.d}</p>
                  <span className="mt-3 text-[14px] font-bold text-brand-700 md:mt-4">Lihat layanan →</span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section dots>
        <SectionHead kicker={projectNote} title={!contoh && k.projects.length ? "Sudah kami kerjakan di sini" : "Contoh pekerjaan kami"} />
        <div className="mt-12">
          <CaseGrid projects={contoh || (k.projects.length ? k.projects : projects.slice(0, 3))} />
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="t-h3">Daerah terdekat dari {k.nama}</h2>
            <ul className="mt-5 space-y-3">
              {k.nearby.map((n) => (
                <li key={n.kode}>
                  <Link href={n.href} prefetch={false} className="px-box px-lift flex items-center justify-between p-3.5">
                    <span className="font-semibold text-ink">{n.label}</span>
                    <PixelIcon name="arrow" size={24} className="shrink-0 text-ink-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="t-h3">Di {k.province.nama}</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-600">
              Lihat daerah lain di {k.province.nama}, atau langsung hubungi kami bila daerah Anda belum tercantum di halaman ini.
            </p>
            <Link href={`/wilayah/${k.province.slug}`} className="btn btn-light mt-6">
              Semua daerah di {k.province.nama} →
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section narrow dots>
        <SectionHead kicker="Tanya jawab" title={`Seputar layanan di ${k.nama}`} />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
      </Section>
      <RelatedPosts posts={[...POSTS.filter((p) => solutions.some((s) => s.href === p.related)), ...POSTS].filter((p, i, a) => a.indexOf(p) === i).slice(0, 3)} />
      <CTA message={`Halo DMP, saya dari ${k.label} ingin konsultasi.`} />
    </>
  );
}
