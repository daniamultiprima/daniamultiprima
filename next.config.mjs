import dns from "dns";
dns.setDefaultResultOrder("ipv4first");

const isDev = process.env.NODE_ENV !== "production";
// ID Google Analytics 4 (properti dmp.bio). Hanya aktif di build produksi agar kunjungan saat pengembangan tidak tercatat.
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
    return [
      // Beberapa tombol lama mengarah ke /contact (404)
      { source: "/contact", destination: "/contacts", statusCode: 301 },
      // Keyword "software house medan" dipegang beranda; isi unik halaman ini sudah dipindah ke beranda
      { source: "/software-house-medan", destination: "/", statusCode: 301 },
      // SIMRS jadi situs produk mandiri di subdomain
      { source: "/services/simrs", destination: "https://simrs.dmp.bio/", statusCode: 301 },
      {
        source: "/artikel/rekam-medis-elektronik-satusehat",
        destination: "https://simrs.dmp.bio/artikel/rekam-medis-elektronik-permenkes-24-2022",
        statusCode: 301,
      },
      // URL target SearchAction lama di schema (halaman pencarian tidak pernah ada)
      { source: "/search", destination: "/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
