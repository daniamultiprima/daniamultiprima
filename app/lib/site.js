export const SITE = {
  url: "https://dania.id",
  name: "PT Dania Multi Prima",
  shortName: "Dania Multi Prima",
  foundingYear: 2017,
  phoneDisplay: "+62 813-8050-510",
  phoneE164: "+628138050510",
  waNumber: "628138050510",
  email: "company@dania.id",
  hours: "Senin–Sabtu, 09.00–17.00 WIB",
  // Waktu balas pesan pada jam kerja (dari pemilik, 28 Des 2026). null = tidak ditampilkan.
  replyTime: "maksimal 30 menit",
  // Foto depan kantor untuk halaman Kontak, mis. { src: "/images/kantor-depan.jpg", alt: "…" }. null = tidak ditampilkan.
  officePhoto: null,
  address: {
    street: "Jl. Medan-Binjai, Km 14.5, Diski, Sunggal",
    locality: "Deli Serdang",
    region: "Sumatera Utara",
    postalCode: "20351",
    country: "ID",
    // Patokan lokasi untuk tamu (dari pemilik, 28 Des 2026)
    landmark: "Perumahan Grand Banten Diski",
  },
  // Titik kantor pusat dari Google Maps
  geo: { lat: 3.6047284163459925, lng: 98.55457777204025 },
  // Profil resmi perusahaan. Isi URL yang masih null (Facebook, YouTube, Google Business, Clutch, GoodFirms,
  // profil E-Katalog atas nama perusahaan); yang null tidak ikut ke schema sameAs maupun footer.
  social: {
    instagram: "https://www.instagram.com/daniamultiprima",
    linkedin: null, // halaman perusahaan LinkedIn belum tersedia (dicek 28 Des 2026). Isi lagi URL-nya setelah halamannya aktif.
    facebook: "https://www.facebook.com/profile.php?id=61597386205513",
    youtube: "https://www.youtube.com/channel/UCz8NMyhgG7owe3IK2USs7Jg",
  },
  profiles: {
    googleBusiness: "https://share.google/kmwPpAeFj0f9xZALV", // tautan "Bagikan profil" dari Google Business Profile
    clutch: null,
    goodfirms: null,
    // Profil penyedia E-Katalog. Bila nanti ada profil atas nama PT (audit: profil saat ini atas nama perorangan), ganti di sini dan di `ekatalog`.
    ekatalogPerusahaan: "https://katalog.inaproc.id/gusfahmi-alghazali",
  },
  ekatalog: "https://katalog.inaproc.id/gusfahmi-alghazali",
};

// Harga "mulai dari" (ditetapkan pemilik 21 Des 2026). Ganti angka ini untuk mengubah semua halaman sekaligus.
export const HARGA_MULAI = 2000000;
export const HARGA_MULAI_LABEL = `Rp${(HARGA_MULAI / 1000000).toLocaleString("id-ID")} juta`;

// Akhiran judul halaman: nama lengkap merek, bukan singkatan "DMP" yang juga dipakai perusahaan lain
export const TITLE_SUFFIX = " | Dania Multi Prima";
// Judul beranda: nama lengkap + keyword utama (software house & konsultan IT Medan)
export const HOME_TITLE = "Software House & Konsultan IT Medan – PT Dania Multi Prima";

const SOCIAL_LABEL = { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook", youtube: "YouTube" };
export const socialLinks = () =>
  Object.entries(SITE.social)
    .filter(([, url]) => url)
    .map(([key, url]) => ({ name: SOCIAL_LABEL[key], url }));

// Produk SIMRS punya situs sendiri; ditautkan dari beberapa halaman agar pengunjung & mesin pencari menemukannya
export const SIMRS = {
  name: "SIMRS DMP",
  url: "https://simrs.dania.id",
  tagline: "Aplikasi SIMRS lengkap, siap terhubung BPJS & SATUSEHAT",
  desc: "224 menu dari pendaftaran sampai akuntansi: rekam medis elektronik, bridging BPJS & antrean Mobile JKN, SATUSEHAT, telemedicine, pembayaran QRIS, dan jurnal akuntansi otomatis.",
  links: [
    { name: "Fitur lengkap SIMRS", path: "/fitur" },
    { name: "Bridging BPJS", path: "/bridging-bpjs" },
    { name: "Integrasi SATUSEHAT", path: "/satusehat" },
    { name: "SIMRS di Medan", path: "/simrs-medan" },
    { name: "Harga SIMRS", path: "/harga" },
    { name: "Apa itu SIMRS?", path: "/artikel/apa-itu-simrs" },
  ],
};

export const fullAddress = `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region} ${SITE.address.postalCode}`;

export const yearsActive = () => new Date().getFullYear() - SITE.foundingYear;

export function waLink(message = "Halo DMP, saya ingin konsultasi teknologi.") {
  return `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { name: "Layanan", href: "/services", menu: true },
  { name: "Portofolio", href: "/portfolio" },
  { name: "Solusi", href: "/solutions" },
  // Produk SIMRS tinggal di subdomainnya sendiri; ditautkan dari menu utama
  { name: "SIMRS", href: SIMRS.url, external: true },
  { name: "Artikel", href: "/artikel" },
  { name: "Tentang", href: "/about" },
  { name: "Kontak", href: "/contacts" },
];

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: ["Dania Multi Prima", "DMP", "PT DMP"],
  url: SITE.url,
  logo: `${SITE.url}/brand/logo-512.png`,
  image: `${SITE.url}/opengraph-image.jpg`,
  description:
    "Software house dan konsultan IT sejak 2017, berkantor pusat di Deli Serdang (Medan–Sumatera Utara), yang membangun website, aplikasi, dan solusi AI untuk pemerintah, rumah sakit, kampus, dan bisnis di seluruh Indonesia.",
  foundingDate: String(SITE.foundingYear),
  telephone: SITE.phoneE164,
  email: SITE.email,
  priceRange: `Mulai ${HARGA_MULAI_LABEL}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  areaServed: [
    { "@type": "City", name: "Medan" },
    { "@type": "AdministrativeArea", name: "Deli Serdang" },
    { "@type": "City", name: "Binjai" },
    { "@type": "AdministrativeArea", name: "Sumatera Utara" },
    { "@type": "Country", name: "Indonesia" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "17:00",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phoneE164,
    contactType: "customer service",
    areaServed: "ID",
    availableLanguage: ["Indonesian", "English"],
  },
  slogan: "Software house & konsultan IT untuk seluruh Indonesia",
  identifier: [{ "@type": "PropertyValue", propertyID: "Tanda Daftar PSE Komdigi", value: "021471.01/DJAI.PSE/12/2025" }],
  hasMap: `https://maps.google.com/?q=${encodeURIComponent("PT Dania Multi Prima, Jl. Medan-Binjai Km 14.5, Diski, Sunggal, Deli Serdang")}`,
  knowsAbout: [
    "Konsultan IT",
    "Kecerdasan Buatan (AI)",
    "Pengembangan Aplikasi",
    "Pembuatan Website",
    "SIMRS",
    "Rekam Medis Elektronik",
    "Bridging BPJS",
    "SATUSEHAT",
    "SPBE",
    "Smart City",
    "Keamanan Siber",
    "Jaringan Komputer",
    "Cloud Computing",
    "ERP",
    "Search Engine Optimization",
    "Internet of Things",
  ],
  // Produk SIMRS (situs terpisah) dikaitkan ke organisasi ini sebagai penawaran
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "SoftwareApplication",
      "@id": `${SIMRS.url}/#produk`,
      name: SIMRS.name,
      url: SIMRS.url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
    },
  },
  sameAs: [...Object.values(SITE.social), ...Object.values(SITE.profiles)].filter(Boolean),
};

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.href === "/" ? "" : it.href}`,
    })),
  };
}

export function faqLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// Metadata dasar per halaman: canonical, OG, Twitter konsisten.
// noindex: true → "noindex, follow" (halaman tetap meneruskan tautan, tapi tidak masuk indeks Google)
// Gambar bagikan bawaan (app/opengraph-image.jpg, 1200×630).
const OG_DEFAULT = "/opengraph-image.jpg";

// defaultImage: pakai gambar bawaan sebagai og:image. Hanya untuk halaman TANPA opengraph-image.js sendiri.
// Tidak dibuat otomatis karena images dari metadata halaman menimpa berkas opengraph-image di segmen yang sama
// (dicek di build Next 16), dan halaman tanpa berkas itu tidak mewarisi gambar beranda karena openGraph-nya diganti utuh.
export function pageMeta({ title, description, path = "/", ogTitle, noindex = false, defaultImage = false }) {
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  return {
    // Akhiran merek dibuang bila judul jadi lebih dari 65 karakter (supaya tidak terpotong di Google) atau sudah memuat nama merek
    title: title.length + TITLE_SUFFIX.length > 65 || title.includes(SITE.shortName) ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
    openGraph: {
      type: "website",
      locale: "id_ID",
      url,
      siteName: SITE.name,
      title: ogTitle || title,
      description,
      ...(defaultImage ? { images: [{ url: OG_DEFAULT, width: 1200, height: 630, alt: SITE.name }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle || title,
      description,
      ...(defaultImage ? { images: [OG_DEFAULT] } : {}),
    },
  };
}
