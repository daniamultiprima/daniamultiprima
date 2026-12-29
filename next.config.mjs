import dns from "dns";
dns.setDefaultResultOrder("ipv4first");

const isDev = process.env.NODE_ENV !== "production";
// Domain utama situs (sama dengan SITE.url di app/lib/site.js)
const SITE_URL = "https://dania.id";
// ID Google Analytics 4 (properti situs DMP). Hanya aktif di build produksi agar kunjungan saat pengembangan tidak tercatat.
// Bisa ditimpa lewat environment variable NEXT_PUBLIC_GA_ID di Vercel.
const gaId = process.env.NEXT_PUBLIC_GA_ID || (isDev ? "" : "G-W4Y1Z30VYB");

// CSP statis (tanpa nonce) supaya halaman tetap bisa di-cache statis.
// 'unsafe-inline' untuk script masih dibutuhkan oleh hydration Next.js,
// tapi sumber script eksternal tetap dibatasi ketat.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${gaId ? " https://www.googletagmanager.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google.com https://*.gstatic.com https://*.googleapis.com",
  "font-src 'self'",
  `connect-src 'self'${gaId ? " https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com" : ""}${isDev ? " ws:" : ""}`,
  // Belum ada iframe di situs (peta Google di /contacts dihapus). Tambahkan domain di sini bila nanti menyematkan video,
  // mis. https://www.youtube-nocookie.com untuk video demo produk.
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Satu sumber untuk ID GA: dipakai layout.js (tag GA), kebijakan-privasi (teks cookie), dan CSP di atas
  env: { NEXT_PUBLIC_GA_ID: gaId },
  poweredByHeader: false,
  reactStrictMode: true,
  // 1.100+ halaman & gambar OG dibuat paralel; batas 60 dtk bawaan memicu percobaan ulang yang tidak perlu
  staticPageGenerationTimeout: 180,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      { source: "/wilayah/cari.json", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  async redirects() {
    // statusCode 301 (bukan permanent: true yang menghasilkan 308) sesuai rekomendasi audit SEO 21 Des 2026.
    // URL lama yang dipindah. Tujuan berupa path ("/…") berarti halaman di domain ini (https://dania.id).
    const MOVED = [
      // Beberapa tombol lama mengarah ke /contact (404)
      ["/contact", "/contacts"],
      // Keyword "software house medan" dipegang beranda; isi unik halaman ini sudah dipindah ke beranda
      ["/software-house-medan", "/"],
      // SIMRS jadi situs produk mandiri di subdomain
      ["/services/simrs", "https://simrs.dania.id/"],
      ["/artikel/rekam-medis-elektronik-satusehat", "https://simrs.dania.id/artikel/rekam-medis-elektronik-permenkes-24-2022"],
      // URL target SearchAction lama di schema (halaman pencarian tidak pernah ada)
      ["/search", "/"],
    ];
    // Pindah domain dmp.bio → dania.id (23 Des 2026). dmp.bio tetap terpasang di project Vercel ini agar tautan lama
    // (backlink, bookmark, hasil Google) tidak putus; 301 per-path memindahkan sinyal SEO ke halaman yang sama di dania.id.
    const OLD_HOSTS = ["dmp.bio", "www.dmp.bio"];
    const abs = (to) => (to.startsWith("http") ? to : `${SITE_URL}${to}`);
    return [
      // URL lama di domain lama langsung ke tujuan akhirnya (satu kali pengalihan, bukan dua)
      ...OLD_HOSTS.flatMap((host) => MOVED.map(([source, to]) => ({ source, has: [{ type: "host", value: host }], destination: abs(to), statusCode: 301 }))),
      // Semua URL lain di domain lama → path yang sama di domain baru
      ...OLD_HOSTS.map((host) => ({ source: "/:path*", has: [{ type: "host", value: host }], destination: `${SITE_URL}/:path*`, statusCode: 301 })),
      ...MOVED.map(([source, destination]) => ({ source, destination, statusCode: 301 })),
    ];
  },
};

// STATIS=1 (npm run build:statis) menghasilkan situs statis penuh di out/ untuk Cloudflare.
// Di mode itu headers() dan redirects() tidak didukung; gantinya cloudflare/_headers dan cloudflare/_redirects.
// Tanpa STATIS, build tetap sama seperti sebelumnya, jadi project Vercel tidak terpengaruh.
if (process.env.STATIS === "1") {
  delete nextConfig.headers;
  delete nextConfig.redirects;
  nextConfig.output = "export";
  nextConfig.images = {
    loader: "custom",
    loaderFile: "./app/lib/gambar-loader.js",
    imageSizes: [96, 192, 384],
    deviceSizes: [640, 828, 1200, 1920],
  };
}

export default nextConfig;
