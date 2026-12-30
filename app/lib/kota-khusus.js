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
import Link from "next/link";
import { HARGA_MULAI_LABEL, SITE } from "./site";

const luar = { target: "_blank", rel: "noopener noreferrer" };

// Sumber resmi yang dibuka saat menulis (30 Des 2026).
const BPS_PDRB_SBY =
  "https://surabayakota.bps.go.id/id/publication/2025/04/11/7eb9cffe0913e5236b774e31/produk-domestik-regional-bruto-kota-surabaya-menurut-lapangan-usaha-2020-2024.html";
const SIER = "https://sier.id/";

export const KOTA_KHUSUS = {
  // Kota Surabaya. Angka sektor dari BPS Kota Surabaya, PDRB menurut lapangan usaha 2020–2024 (rilis 11 April 2025),
  // hlm. 46–48: peranan 2024 perdagangan 27,75%, industri pengolahan 19,07%, akomodasi & makan minum 16,34%.
  "35.78": {
    metaTitle: "Jasa Pembuatan Website Surabaya: Harga & Proses",
    h1: "Jasa pembuatan website di Surabaya",
    metaDescription: `Jasa pembuatan website di Surabaya untuk toko, pabrik, hotel, dan restoran, mulai ${HARGA_MULAI_LABEL}. Dikerjakan jarak jauh, konsultasi gratis.`,
    lead: `Company profile, toko online, dan sistem web untuk usaha di Surabaya, mulai dari ${HARGA_MULAI_LABEL}. Kami bekerja jarak jauh dari kantor pusat di Deli Serdang, Sumatera Utara.`,
    isi: [
      {
        judul: "Siapa yang kami layani dan bagaimana kerjanya",
        paragraf: [
          "PT Dania Multi Prima (DMP) membuat website untuk pelaku usaha, sekolah, dan instansi di Surabaya. Bentuknya bisa company profile, toko online, katalog produk, atau sistem web untuk urusan internal. Kantor pusat kami ada di Diski, Sunggal, Deli Serdang, Sumatera Utara. Kami tidak punya kantor cabang di Surabaya. Karena itu, pekerjaan untuk klien di Surabaya berjalan jarak jauh: rapat online, demo progres rutin, dan dokumen kerja bersama.",
          `Harga website company profile sederhana mulai dari ${HARGA_MULAI_LABEL}. Kami tidak memakai paket harga tetap. Biaya dihitung dari fitur, jumlah menu dan halaman, alur kerja yang perlu dibuat, dan teknologi yang dipakai. Angka pastinya tertulis di proposal setelah konsultasi gratis, sebelum pekerjaan dimulai.`,
        ],
      },
      {
        judul: "Website untuk tiga sektor terbesar di Surabaya",
        paragraf: [
          <>
            Ekonomi Surabaya paling banyak digerakkan oleh perdagangan, industri, serta hotel dan kuliner. Menurut publikasi BPS Kota Surabaya,{" "}
            <a href={BPS_PDRB_SBY} {...luar}>
              PDRB Kota Surabaya Menurut Lapangan Usaha 2020–2024
            </a>
            , peranan terbesar pada 2024 dipegang perdagangan besar dan eceran (27,75 persen), lalu industri pengolahan (19,07 persen), serta
            penyediaan akomodasi dan makan minum (16,34 persen). PDRB (produk domestik regional bruto) adalah nilai tambah seluruh kegiatan
            ekonomi di suatu daerah. Angka 2024 itu masih berstatus angka sangat sementara.
          </>,
          <>
            <strong>Perdagangan.</strong> Distributor, grosir, dan toko butuh katalog produk yang mudah dicari, daftar harga untuk mitra atau
            reseller, dan formulir permintaan penawaran. Untuk menjual langsung ke konsumen, toko online dengan keranjang, ongkos kirim, dan
            pembayaran online lebih cocok. Rinciannya ada di halaman{" "}
            <Link href="/services/pembuatan-toko-online">jasa pembuatan toko online</Link>.
          </>,
          <>
            <strong>Industri pengolahan.</strong> Surabaya punya kawasan industri seperti{" "}
            <a href={SIER} {...luar}>
              SIER (Surabaya Industrial Estate Rungkut)
            </a>
            . Website pabrik dan pemasok industri biasanya berisi profil perusahaan, daftar produk dengan spesifikasi teknis, sertifikat mutu,
            dan kontak bagian penjualan. Versi bahasa Inggris berguna bila pembeli Anda datang dari luar negeri.
          </>,
          <>
            <strong>Akomodasi dan makan minum.</strong> Hotel, penginapan, restoran, dan kafe butuh halaman yang cepat dibuka di HP: foto kamar
            atau menu, harga, lokasi di peta, jam buka, dan tombol pesan lewat WhatsApp. Bila usaha Anda punya beberapa cabang di Surabaya, satu
            halaman per cabang memudahkan pengunjung menemukan lokasi terdekat.
          </>,
          "Di luar tiga sektor itu, kami juga melayani sekolah dan layanan kesehatan. Website klinik, misalnya klinik gigi, biasanya berisi profil dokter, jadwal praktik, dan pendaftaran online. Untuk bidang kesehatan gigi, kami pernah membangun sistem informasi rumah sakit untuk RSGM USU di Medan.",
        ],
      },
      {
        judul: "Contoh pekerjaan dan lokasinya",
        paragraf: [
          "Tiga contoh di bagian bawah halaman ini bukan proyek di Surabaya. Kami menampilkannya karena jenis pekerjaannya sama dengan yang biasa dibutuhkan usaha dan lembaga di Surabaya.",
          "Portal Informasi DPRD Deli Serdang, Sumatera Utara, berisi profil dewan, jadwal rapat, risalah, dan berita kegiatan. Website SMP Darussalam Medan berisi profil sekolah, info guru, dan pendaftaran murid baru. Website korporat PT Dat Daramenta Sejahtera, perusahaan kelapa sawit, adalah company profile yang dibangun dengan Next.js dan dasar SEO.",
        ],
      },
      {
        judul: "Cara kerja jarak jauh dengan klien di Surabaya",
        paragraf: [
          `Konsultasi pertama berjalan lewat WhatsApp atau rapat video. Kami menanyakan tujuan website, contoh tampilan yang Anda suka, dan materi yang sudah ada. Pada jam kerja (${SITE.hours}), pesan WhatsApp kami balas ${SITE.replyTime}.`,
          "Setelah proposal disetujui, pekerjaan dibagi per tahap. Di setiap tahap kami menunjukkan progres lewat demo online. Masukan Anda dicatat dan dikerjakan sebelum pekerjaan masuk ke tahap berikutnya.",
          "Pembuatan website hampir selalu bisa selesai tanpa tatap muka. Bila proyek membutuhkan implementasi atau pelatihan di lokasi, misalnya sistem yang dipakai banyak staf, tim kami datang ke Surabaya. Kebutuhan kunjungan dibahas saat konsultasi, supaya sudah jelas sebelum pekerjaan dimulai.",
          <>
            Setelah website selesai, Anda mendapat panel admin untuk mengubah konten sendiri. Domain dan hosting bisa kami siapkan, atau website
            dipasang di domain dan hosting yang sudah Anda miliki. Perawatan rutin sesudahnya tersedia lewat layanan{" "}
            <Link href="/services/maintenance-website-aplikasi">maintenance website dan aplikasi</Link>.
          </>,
        ],
      },
      {
        judul: "Layanan lain untuk usaha di Surabaya",
        paragraf: [
          <>
            <Link href="/services/pembuatan-aplikasi">Jasa pembuatan aplikasi</Link>: aplikasi Android, iOS, dan web untuk urusan internal,
            misalnya stok, pesanan, atau laporan penjualan.
          </>,
          <>
            <Link href="/services/chatbot-whatsapp-ai">Chatbot WhatsApp AI</Link>: asisten di nomor WhatsApp bisnis Anda yang menjawab
            pertanyaan berulang seperti harga, stok, dan jam buka, lalu menyerahkan percakapan ke petugas saat perlu.
          </>,
          <>
            <Link href="/services/jasa-seo">Jasa SEO</Link>: perbaikan teknis, kecepatan, dan isi website supaya lebih mudah ditemukan orang
            di Surabaya yang mencari usaha seperti milik Anda di Google.
          </>,
        ],
      },
    ],
    contoh: ["dprd-portal", "smp-web", "dds-web"],
    faqs: [
      {
        q: "Berapa biaya jasa pembuatan website di Surabaya?",
        a: `Mulai dari ${HARGA_MULAI_LABEL} untuk website company profile sederhana. Kami tidak memakai paket harga tetap. Biaya dihitung dari fitur, jumlah menu, alur kerja, dan teknologi yang dipakai, lalu ditulis di proposal setelah konsultasi gratis.`,
      },
      {
        q: "Berapa lama pembuatan website?",
        a: "Website company profile umumnya 2–4 minggu sejak materi (teks dan foto) lengkap. Toko online umumnya 4–8 minggu. Aplikasi atau sistem yang lebih besar 2–6 bulan, tergantung jumlah fitur dan integrasinya.",
      },
      {
        q: "Apakah DMP punya kantor di Surabaya?",
        a: "Tidak. Kantor pusat kami ada di Diski, Sunggal, Deli Serdang, Sumatera Utara, dan kami tidak punya kantor cabang di Surabaya. Klien di Surabaya kami layani lewat rapat online dan demo progres rutin. Bila dibutuhkan implementasi atau pelatihan di lokasi, tim kami datang ke Surabaya.",
      },
      {
        q: "Bagaimana cara pembayarannya?",
        a: "Pembayaran mengikuti termin yang disepakati dalam perjanjian, misalnya uang muka sebelum pekerjaan dimulai, pembayaran per tahap, dan pelunasan saat serah terima. Pembayaran yang sah hanya ke rekening yang tercantum di invoice resmi PT Dania Multi Prima.",
      },
      {
        q: "Bagaimana perawatan website setelah selesai?",
        a: "Setelah serah terima, ada garansi perbaikan bug pada pekerjaan kami. Lama dan cakupannya tertulis di proposal. Setelah masa garansi, Anda bisa memakai layanan maintenance bulanan untuk pembaruan keamanan, backup, perbaikan bug, dan penambahan fitur kecil.",
      },
    ],
    updated: "2026-12-30",
  },
};

export const getKotaKhusus = (kode) => KOTA_KHUSUS[kode] || null;
