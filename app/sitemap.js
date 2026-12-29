import { SITE } from "./lib/site";
import { SERVICE_PAGES } from "./lib/service-pages";
import { MEDAN_PAGES } from "./lib/medan-pages";
import { PROVINCES } from "./lib/regions";
import { INDEXED_KABS } from "./lib/wilayah-index";
import { KOTA_KHUSUS } from "./lib/kota-khusus";
import { CASE_STUDIES } from "./lib/case-studies";
import { POSTS } from "./artikel/posts";

export const dynamic = "force-static";

// lastmod = tanggal isi halaman itu benar-benar berubah (audit SEO 21 Des 2026: jangan satu tanggal untuk semua URL).
// Saat mengubah isi sebuah halaman, perbarui tanggalnya di sini, atau field `updated` di data
// (layanan: service-pages.js · halaman Medan: medan-pages.js · artikel: posts.js · studi kasus: case-studies.js).
const D = {
  utama: "2026-12-28", // judul dan H1 halaman utama diubah
  audit: "2026-12-21", // perombakan sesuai audit SEO (beranda, Medan, wilayah, kontak, dll.)
  layanan: "2026-12-28", // judul, H1, dan subjudul semua halaman layanan diubah
};

// Halaman kab/kota yang di-noindex tidak dimasukkan ke sitemap (lihat lib/wilayah-index.js)
export default function sitemap() {
  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly", date: D.utama },
    { path: "/services", priority: 0.9, changeFrequency: "monthly", date: D.utama },
    ...SERVICE_PAGES.map((p) => ({ path: `/services/${p.slug}`, priority: p.spesifik ? 0.8 : 0.9, changeFrequency: "monthly", date: p.updated || D.layanan })),
    ...MEDAN_PAGES.map((p) => ({ path: `/${p.slug}`, priority: 0.85, changeFrequency: "monthly", date: p.updated || D.utama })),
    { path: "/portfolio", priority: 0.8, changeFrequency: "monthly", date: D.utama },
    ...CASE_STUDIES.map((c) => ({ path: `/portfolio/${c.id}`, priority: 0.7, changeFrequency: "yearly", date: c.updated || D.audit })),
    { path: "/solutions", priority: 0.7, changeFrequency: "monthly", date: D.utama },
    { path: "/wilayah", priority: 0.8, changeFrequency: "monthly", date: D.audit },
    ...PROVINCES.map((p) => ({ path: `/wilayah/${p.slug}`, priority: 0.6, changeFrequency: "monthly", date: D.audit })),
    // Kota dengan isi khusus memakai tanggal `updated`-nya sendiri (lib/kota-khusus.js)
    ...INDEXED_KABS.map((k) => ({ path: k.href, priority: k.kode === "12.71" ? 0.7 : 0.5, changeFrequency: "monthly", date: KOTA_KHUSUS[k.kode]?.updated || D.audit })),
    { path: "/artikel", priority: 0.6, changeFrequency: "weekly", date: D.audit },
    ...POSTS.map((p) => ({ path: `/artikel/${p.slug}`, priority: 0.6, changeFrequency: "yearly", date: p.updated || p.date })),
    { path: "/about", priority: 0.5, changeFrequency: "yearly", date: D.utama },
    { path: "/contacts", priority: 0.7, changeFrequency: "yearly", date: D.utama },
    { path: "/kebijakan-privasi", priority: 0.2, changeFrequency: "yearly", date: D.audit },
    { path: "/syarat-ketentuan", priority: 0.2, changeFrequency: "yearly", date: D.audit },
  ];
  return pages.map((p) => ({ url: `${SITE.url}${p.path}`, lastModified: new Date(p.date), changeFrequency: p.changeFrequency, priority: p.priority }));
}
