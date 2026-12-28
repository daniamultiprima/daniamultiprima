import Link from "next/link";
import Logo from "./Logo";
import { SIMRS, SITE, fullAddress, socialLinks } from "@/lib/site";
import { LAYANAN_TEKNIS, LAYANAN_UTAMA } from "@/lib/service-pages";
import { MEDAN_PAGES } from "@/lib/medan-pages";
import { KLIEN_REGIONS } from "@/lib/regions";

const COMPANY = [
  { name: "Tentang kami", href: "/about" },
  { name: "Portofolio", href: "/portfolio" },
  { name: "Solusi per sektor", href: "/solutions" },
  { name: "Semua layanan", href: "/services" },
  { name: "Artikel", href: "/artikel" },
  { name: "Kontak", href: "/contacts" },
];

function Col({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-pixel text-[11px] uppercase tracking-wider text-brand-300">{title}</h2>
      <ul className="mt-3 space-y-1 text-[14px] leading-snug sm:mt-4">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} prefetch={false} className="inline-block py-1 text-ink-300 hover:text-white">
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-ink-300">
      <div className="container-site grid gap-12 border-t-[3px] border-ink-700 py-14 md:py-16 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Logo tone="light" size="lg" />
          <p className="mt-6 text-[14px] leading-relaxed">
            Software house dan konsultan IT. Membangun website, aplikasi, dan sistem untuk bisnis dan instansi di seluruh Indonesia sejak 2017.
          </p>
          <address className="mt-6 space-y-1.5 text-[14px] not-italic">
            <p className="font-semibold text-white">Kantor pusat</p>
            <p>{fullAddress}</p>
            <p>
              <a href={`tel:${SITE.phoneE164}`} className="hover:text-white">
                {SITE.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-white">
                {SITE.email}
              </a>
            </p>
          </address>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:col-span-9 lg:grid-cols-4">
          <Col title="Layanan" links={LAYANAN_UTAMA.map((s) => ({ name: s.name, href: `/services/${s.slug}` }))} />
          <Col title="Layanan teknis" links={LAYANAN_TEKNIS.map((s) => ({ name: s.name, href: `/services/${s.slug}` }))} />
          <div className="space-y-10">
            {/* Audit SEO 21 Des 2026: tautan kota di footer dikurangi, cukup daerah tempat klien kami berada + halaman /wilayah */}
            <Col title="Medan & sekitarnya" links={MEDAN_PAGES.map((p) => ({ name: p.h1, href: `/${p.slug}` }))} />
            <Col title="Wilayah klien" links={[...KLIEN_REGIONS.map((k) => ({ name: k.nama, href: k.href })), { name: "Semua wilayah", href: "/wilayah" }]} />
          </div>
          <div className="space-y-10">
            <nav aria-label="Produk">
              <h2 className="font-pixel text-[11px] uppercase tracking-wider text-brand-300">Produk</h2>
              <ul className="mt-3 space-y-1 text-[14px] leading-snug sm:mt-4">
                <li>
                  <a href={SIMRS.url} className="inline-block py-1 font-semibold text-white hover:text-brand-300">
                    {SIMRS.name}: aplikasi SIMRS rumah sakit
                  </a>
                </li>
                <li>
                  <a href={`${SIMRS.url}/bridging-bpjs`} className="inline-block py-1 text-ink-300 hover:text-white">
                    SIMRS bridging BPJS
                  </a>
                </li>
                <li>
                  <a href={`${SIMRS.url}/satusehat`} className="inline-block py-1 text-ink-300 hover:text-white">
                    SIMRS siap terhubung SATUSEHAT
                  </a>
                </li>
              </ul>
            </nav>
            <Col title="Perusahaan" links={COMPANY} />
          </div>
        </div>
      </div>
      <div className="border-t-2 border-ink-700">
        <div className="container-site flex flex-col gap-3 py-6 text-[13px] md:flex-row md:items-center md:justify-between">
          <p>
            © {year} PT Dania Multi Prima. Hak cipta dilindungi. ·{" "}
            <Link href="/kebijakan-privasi" prefetch={false} className="hover:text-white">
              Kebijakan Privasi
            </Link>{" "}
            ·{" "}
            <Link href="/syarat-ketentuan" prefetch={false} className="hover:text-white">
              Syarat &amp; Ketentuan
            </Link>
          </p>
          <p className="flex flex-wrap gap-5 font-pixel text-[11px] uppercase tracking-wider">
            {socialLinks().map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {l.name}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
