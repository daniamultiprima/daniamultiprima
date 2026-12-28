// Isi khusus halaman kab/kota (/wilayah/[prov]/[kota]), kunci = kode wilayah di regions-data.json, mis. "35.78".
// Kota yang tidak ada di sini tetap memakai templat umum tanpa perubahan. Kota Medan (12.71) punya halaman
// penghubung sendiri (MedanHub) dan tidak memakai data ini.
//
// Panduan isi: panduan-seo/03-KOTA.md (tidak di-commit). Ringkasnya: tulis halaman jasa yang benar-benar
// tentang kota itu, jujur bahwa kantor pusat di Deli Serdang, tanpa klien karangan.
//
// Kolom:
//   metaTitle        judul <title>, maksimal 60 karakter
//   h1               judul utama halaman
//   metaDescription  maksimal 155 karakter
//   lead             paragraf di bawah H1
//   isi              bagian berjudul: [{ judul: "…", paragraf: ["…", <>teks dengan <a href="…">sumber</a></>] }]
//                    paragraf boleh teks atau JSX (untuk tautan ke sumber resmi)
//   contoh           id proyek di content.js (PROJECTS), mis. ["jare-ai", "dashboard-sergai", "telkom-pm"]
//   faqs             [{ q, a }] pengganti tanya jawab umum (a berupa teks, ikut ke schema FAQPage)
//   updated          tanggal isi terakhir diubah (YYYY-MM-DD), dipakai sebagai lastmod di sitemap
//
// Halaman yang punya isi khusus selalu terindeks (lihat kabIndexed di wilayah-index.js).
export const KOTA_KHUSUS = {};

export const getKotaKhusus = (kode) => KOTA_KHUSUS[kode] || null;
