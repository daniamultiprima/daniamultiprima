import DIKLIK from "./wilayah-diklik.json";
import PERMINTAAN from "./wilayah-permintaan.json";
import { KABS, isPrioritas } from "./regions";
import { KOTA_KHUSUS } from "./kota-khusus";

// Pengaturan indeks halaman kabupaten/kota (audit SEO 21 Des 2026, bagian A).
//
// Rencana: halaman prioritas (klien nyata + yang sudah mendapat klik) tetap terindeks dan diperkaya.
// Halaman lain diberi "noindex, follow" dan dikeluarkan dari sitemap SECARA BERTAHAP dalam 2–4 minggu,
// sambil memantau klik di Search Console.
//
// Cara menjalankan:
// 1. Ekspor daftar halaman /wilayah/ yang pernah diklik dari Search Console (Performa › Halaman,
//    filter URL berisi "/wilayah/", rentang 12 bulan, Ekspor › CSV), lalu jalankan:
//        npm run wilayah:diklik -- "path/ke/Halaman.csv"
//    Ini mengisi app/lib/wilayah-diklik.json. Halaman di daftar itu tidak akan pernah di-noindex.
// 2. Isi NOINDEX_PROVINSI dengan kode provinsi untuk tahap pertama (mis. ["62", "63", "64"]),
//    deploy, catat tanggalnya, pantau 1 minggu, lalu tambah provinsi berikutnya. Tahap terakhir: ["semua"].
//
// Pengaman: selama wilayah-diklik.json masih kosong, TIDAK ADA halaman yang di-noindex, apa pun isi
// NOINDEX_PROVINSI. Ini sesuai audit: simpan dulu daftar 87 halaman yang pernah diklik sebelum noindex.
export const NOINDEX_PROVINSI = [];

const CLICKED = new Set(DIKLIK.paths || []);
// Daerah yang ada pencarinya (saran Google / tayangan jasa / proyek) ikut dilindungi, walau belum pernah diklik
const ADA_PERMINTAAN = new Set(PERMINTAAN.paths || []);
export const DIKLIK_SIAP = CLICKED.size > 0;

export function kabIndexed(k) {
  // Halaman yang ditulis khusus (lib/kota-khusus.js) selalu terindeks
  if (KOTA_KHUSUS[k.kode] || isPrioritas(k) || CLICKED.has(k.href) || ADA_PERMINTAAN.has(k.href)) return true;
  if (!DIKLIK_SIAP) return true;
  return !(NOINDEX_PROVINSI.includes("semua") || NOINDEX_PROVINSI.includes(k.prov));
}

export const INDEXED_KABS = KABS.filter(kabIndexed);
