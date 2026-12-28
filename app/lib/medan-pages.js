import { HARGA_MULAI_LABEL } from "./site";

// Halaman lokal Medan. Masing-masing menargetkan satu kelompok kata kunci
// dan punya isi sendiri (jenis pekerjaan, contoh proyek, FAQ lokal).
// Pembagian keyword (audit SEO 21 Des 2026): "software house medan" & nama merek → beranda;
// jasa website / aplikasi / konsultan IT / SEO / CCTV Medan → halamannya masing-masing di bawah ini.
// Kantor pusat ada di Jl. Medan–Binjai Km 14,5, Diski, Sunggal, Deli Serdang (bukan di Kota Medan),
// jadi teks memakai "Medan dan sekitarnya" untuk area layanan, bukan "kantor kami di Medan".
//
// Field opsional:
//   paket     opsional, paket harga: [{ nama, harga, lama, isi: [] }]. harga = angka rupiah (mis. 2000000).
//             Paket terkecil harus cocok dengan HARGA_MULAI di site.js. Kosong = tabel paket tidak tampil.
//   hargaEkatalog  opsional, { harga, url }: baris "Harga E-Katalog" untuk instansi (harus sama dengan INAPROC hari itu).

export const MEDAN_KECAMATAN = [
  "Medan Amplas", "Medan Area", "Medan Barat", "Medan Baru", "Medan Belawan", "Medan Deli", "Medan Denai",
  "Medan Helvetia", "Medan Johor", "Medan Kota", "Medan Labuhan", "Medan Maimun", "Medan Marelan",
  "Medan Perjuangan", "Medan Petisah", "Medan Polonia", "Medan Selayang", "Medan Sunggal", "Medan Tembung",
  "Medan Timur", "Medan Tuntungan",
];

export const MEDAN_SEKITAR = ["Binjai", "Deli Serdang", "Langkat", "Serdang Bedagai", "Karo", "Tebing Tinggi", "Pematangsiantar", "Asahan", "Tanjungbalai"];

export const MEDAN_PAGES = [
  {
    slug: "jasa-pembuatan-website-medan",
    hargaMulai: true,
    short: "Pembuatan Website",
    visual: "browser",
    metaTitle: "Jasa Pembuatan Website Medan: Harga & Contoh",
    metaDescription:
      "Jasa pembuatan website di Medan: company profile, toko online, sekolah, dan instansi yang cepat dan siap SEO. Bisa bertemu langsung, konsultasi gratis.",
    h1: "Jasa Pembuatan Website di Medan",
    lead: "Website yang cepat dibuka di HP, rapi, dan mudah ditemukan di Google. Dikerjakan tim yang berkantor di Jalan Medan–Binjai, jadi rapat tatap muka di Medan dan sekitarnya mudah diatur.",
    intro: [
      "Bagi banyak orang, website adalah tempat pertama mereka menilai sebuah usaha atau instansi. Website yang lambat, berantakan di HP, atau tidak muncul di Google membuat calon pelanggan pindah ke tempat lain.",
      "PT Dania Multi Prima membuat website untuk perusahaan, sekolah, DPRD, toko online, sampai brand yang menjual ke luar negeri. Kantor pusat kami di Jalan Medan–Binjai Km 14,5 (Diski, Sunggal, Deli Serdang), jadi klien di Medan dan sekitarnya bisa rapat tatap muka, sementara klien di kota lain kami layani secara online.",
    ],
    types: [
      { t: "Website company profile", d: "Profil perusahaan, layanan, portofolio, dan kontak. Cocok untuk perusahaan, kontraktor, klinik, dan kantor jasa." },
      { t: "Toko online", d: "Katalog produk, keranjang, ongkir, dan pembayaran online. Bisa juga terhubung ke WhatsApp untuk pesanan." },
      { t: "Website sekolah & kampus", d: "Profil sekolah, berita, data guru, dan pendaftaran siswa baru (PPDB) online." },
      { t: "Website instansi pemerintah", d: "Portal informasi, berita kegiatan, dokumen publik, dan JDIH untuk dinas, DPRD, dan desa." },
      { t: "Landing page", d: "Satu halaman untuk promosi produk atau iklan, dirancang agar pengunjung langsung menghubungi Anda." },
      { t: "Website custom", d: "Portal anggota, sistem booking, atau fitur khusus lain yang tidak bisa dipenuhi template." },
    ],
    included: [
      "Desain khusus, tidak memakai template pasaran",
      "Tampil rapi di HP, tablet, dan laptop",
      "Dasar SEO: struktur judul, meta, sitemap, dan schema",
      "HTTPS (SSL) dan header keamanan",
      "Panel admin untuk mengubah isi sendiri",
      "Tombol WhatsApp dan Google Maps",
      "Pendaftaran ke Google Search Console",
      "Pelatihan singkat cara mengelola website",
    ],
    steps: [
      { t: "Konsultasi", d: "Ngobrol soal tujuan website, target pengunjung, dan contoh yang Anda suka.", time: "1 hari" },
      { t: "Desain", d: "Kami buat rancangan tampilan halaman utama. Anda bisa minta revisi.", time: "3–5 hari" },
      { t: "Pengembangan", d: "Website dibangun, diisi konten, lalu diuji di berbagai perangkat.", time: "1–3 minggu" },
      { t: "Online", d: "Website dipasang di domain Anda dan didaftarkan ke Google.", time: "1 hari" },
    ],
    priceFactors: [
      "Jumlah halaman dan fitur (misalnya katalog, booking, multi-bahasa)",
      "Desain khusus atau mengikuti panduan brand yang sudah ada",
      "Siapa yang menyiapkan konten: teks, foto, dan terjemahan",
      "Integrasi tambahan seperti payment gateway, ongkir, atau sistem internal",
      "Domain, hosting, dan kontrak perawatan bulanan",
    ],
    projects: ["dds-web", "dprd-portal", "smp-web", "amber-ecom", "lagizha"],
    faqs: [
      { q: "Berapa biaya pembuatan website di Medan?", a: `Mulai dari ${HARGA_MULAI_LABEL} untuk website company profile sederhana. Toko online dan portal instansi lebih tinggi karena fiturnya lebih banyak. Kirim kebutuhan Anda lewat WhatsApp, kami balas dengan rincian biaya dan jadwal.` },
      { q: "Berapa lama website selesai dibuat?", a: "Website company profile umumnya selesai dalam 2–4 minggu setelah materi lengkap. Toko online dan website custom biasanya 4–8 minggu." },
      { q: "Apakah bisa bertemu langsung di Medan?", a: "Bisa. Untuk klien di Medan dan sekitarnya, tim kami datang ke kantor Anda untuk rapat, presentasi desain, dan pelatihan. Buat janji lewat WhatsApp agar tim yang tepat bisa menemui Anda." },
      { q: "Apakah website saya pasti muncul di halaman 1 Google?", a: "Tidak ada pihak yang bisa menjamin posisi di Google. Yang kami pastikan adalah fondasi teknis SEO yang benar dan konten yang disusun untuk kata kunci bisnis Anda. Untuk persaingan ketat, kami juga menyediakan layanan optimasi SEO lanjutan." },
      { q: "Apakah saya bisa mengubah isi website sendiri?", a: "Bisa. Kami sediakan panel admin dan pelatihan singkat agar Anda bisa memperbarui berita, produk, atau foto tanpa harus menghubungi developer." },
      { q: "Website lama saya lambat, apakah bisa diperbaiki?", a: "Bisa. Kami audit dulu penyebabnya, lalu sarankan apakah cukup dioptimasi atau lebih hemat dibangun ulang." },
    ],
  },
  {
    slug: "jasa-pembuatan-aplikasi-medan",
    hargaMulai: true,
    short: "Pembuatan Aplikasi",
    visual: "phone",
    metaTitle: "Jasa Pembuatan Aplikasi Medan: Android, iOS & Web",
    metaDescription:
      "Jasa pembuatan aplikasi Android, iOS, dan web custom di Medan. Dari aplikasi kasir dan absensi sampai sistem rumah sakit. Konsultasi gratis.",
    h1: "Jasa Pembuatan Aplikasi di Medan",
    lead: "Aplikasi Android, iOS, dan web yang dibuat mengikuti cara kerja tim Anda. Dari absensi pegawai sampai sistem kasir multi-cabang.",
    intro: [
      "Aplikasi yang bagus bukan yang fiturnya paling banyak, tapi yang dipakai setiap hari tanpa membuat orang bingung. Karena itu kami selalu mulai dari proses kerja Anda, baru memilih teknologinya.",
      "Tim kami sudah membuat aplikasi absensi pegawai berbasis wajah dan GPS untuk Pemko Binjai, aplikasi pengaduan warga, sistem kasir kafe, hingga sistem penilaian dosen di Universitas Sumatera Utara.",
    ],
    types: [
      { t: "Aplikasi Android & iOS", d: "Untuk pelanggan, petugas lapangan, atau warga. Bisa dipublikasikan ke Play Store dan App Store." },
      { t: "Aplikasi web (dashboard)", d: "Dibuka lewat browser, cocok untuk sistem internal kantor tanpa instalasi." },
      { t: "Kasir (POS) & inventori", d: "Penjualan, stok, dan laporan harian untuk toko, kafe, dan gudang." },
      { t: "Absensi & HRIS", d: "Absensi GPS atau wajah, cuti, lembur, dan penggajian." },
      { t: "ERP & keuangan", d: "Pembelian, penjualan, stok, dan akuntansi dalam satu sistem." },
      { t: "Aplikasi layanan publik", d: "Pengaduan warga, perizinan, dan layanan dinas untuk pemerintah daerah." },
    ],
    included: [
      "Analisis kebutuhan dan alur kerja",
      "Prototipe yang bisa dicoba sebelum dibangun",
      "Desain tampilan yang mudah dipakai",
      "Pengembangan bertahap dengan demo rutin",
      "Pengujian di perangkat nyata",
      "Publikasi ke Play Store / App Store",
      "Dokumentasi dan pelatihan pengguna",
      "Garansi perbaikan setelah rilis",
    ],
    steps: [
      { t: "Analisis", d: "Kami pelajari alur kerja dan daftar fitur yang benar-benar dibutuhkan.", time: "1–2 minggu" },
      { t: "Prototipe", d: "Rancangan layar yang bisa diklik, supaya Anda bisa mencoba lebih dulu.", time: "1–2 minggu" },
      { t: "Pengembangan", d: "Dibangun per tahap, setiap tahap ada demo dan masukan.", time: "1–4 bulan" },
      { t: "Rilis & pendampingan", d: "Aplikasi dipasang, tim dilatih, dan kami tetap memantau.", time: "berkelanjutan" },
    ],
    priceFactors: [
      "Platform: Android saja, iOS, web, atau semuanya",
      "Jumlah peran pengguna (admin, petugas, pelanggan, dan lain-lain)",
      "Integrasi dengan sistem lain: pembayaran, peta, WhatsApp, BPJS",
      "Fitur khusus seperti pengenalan wajah, GPS, atau mode offline",
      "Server, perawatan, dan pengembangan lanjutan",
    ],
    projects: ["absensi-binjai", "emas-binjai", "kian-pos", "usu-pak", "ajthinklab"],
    faqs: [
      { q: "Berapa biaya membuat aplikasi di Medan?", a: `Mulai dari ${HARGA_MULAI_LABEL}. Biaya akhirnya ditentukan oleh platform, jumlah fitur, dan integrasi. Setelah konsultasi gratis, Anda akan menerima proposal dengan rincian biaya per tahap.` },
      { q: "Berapa lama membuat aplikasi?", a: "Aplikasi sederhana bisa selesai sekitar 1–2 bulan. Sistem yang lebih besar seperti ERP atau SIMRS biasanya 3–6 bulan, dikerjakan bertahap." },
      { q: "Apakah source code menjadi milik kami?", a: "Untuk proyek custom, source code diserahkan kepada klien sesuai kesepakatan di kontrak." },
      { q: "Apakah aplikasi bisa dipakai tanpa internet?", a: "Bisa untuk fitur tertentu, misalnya pencatatan di lapangan. Data akan tersinkron otomatis saat perangkat kembali online." },
      { q: "Apakah ada perawatan setelah aplikasi jadi?", a: "Ada. Kami menyediakan garansi perbaikan dan kontrak perawatan untuk update keamanan, server, dan penambahan fitur." },
    ],
  },
  {
    slug: "konsultan-it-medan",
    hargaMulai: true,
    short: "Konsultan IT",
    visual: "chat",
    metaTitle: "Konsultan IT Medan untuk Bisnis & Instansi",
    metaDescription:
      "Konsultan IT di Medan: audit sistem, perencanaan teknologi, penerapan AI, keamanan siber, dan dokumen pengadaan. Konsultasi pertama gratis.",
    h1: "Konsultan IT di Medan",
    lead: "Kami bantu Anda memutuskan teknologi apa yang perlu dibangun, dibeli, atau dibiarkan saja, lalu mendampingi sampai benar-benar berjalan.",
    intro: [
      "Banyak proyek IT gagal bukan karena teknologinya, tapi karena perencanaannya: fiturnya terlalu banyak, anggarannya tidak realistis, atau vendornya tidak paham proses kerja. Konsultan IT membantu Anda menghindari masalah itu sejak awal.",
      "Kami bekerja dengan perusahaan dan instansi di Medan, Deli Serdang, Binjai, dan daerah lain di Sumatera Utara. Kalau dibutuhkan, tim yang sama juga bisa membangun sistemnya, jadi rencana dan eksekusi tidak terputus.",
    ],
    types: [
      { t: "Audit sistem & proses", d: "Memetakan sistem yang sudah ada, menemukan yang lambat, boros, atau berisiko." },
      { t: "Roadmap teknologi", d: "Rencana 6–24 bulan lengkap dengan prioritas dan perkiraan biaya." },
      { t: "Penerapan AI", d: "Memilih pekerjaan yang paling cocok dibantu AI, lalu menerapkannya dengan aman." },
      { t: "Keamanan siber & UU PDP", d: "Penetration testing, hardening server, dan pendampingan kepatuhan data pribadi." },
      { t: "Jaringan & infrastruktur", d: "Perencanaan LAN/WAN, fiber optik, server, CCTV, dan cadangan data." },
      { t: "Dokumen pengadaan", d: "Bantuan menyusun KAK/TOR dan spesifikasi teknis untuk tender atau E-Katalog." },
    ],
    included: [
      "Sesi konsultasi awal gratis",
      "Laporan temuan dalam bahasa yang mudah dipahami",
      "Rekomendasi yang disertai perkiraan biaya",
      "Pendampingan saat memilih vendor",
      "Pengawasan teknis selama proyek berjalan",
      "Pelatihan untuk tim internal",
    ],
    steps: [
      { t: "Diskusi awal", d: "Kami dengarkan masalah dan target Anda.", time: "gratis" },
      { t: "Audit", d: "Kami periksa sistem, jaringan, dan proses yang ada.", time: "1–3 minggu" },
      { t: "Rekomendasi", d: "Laporan dan roadmap yang bisa langsung dijalankan.", time: "1 minggu" },
      { t: "Pendampingan", d: "Kami bantu sampai solusi berjalan.", time: "opsional" },
    ],
    priceFactors: [
      "Ukuran organisasi dan jumlah sistem yang diaudit",
      "Kedalaman audit keamanan yang dibutuhkan",
      "Durasi pendampingan",
      "Kebutuhan kunjungan ke lokasi",
    ],
    projects: ["jare-ai", "dashboard-sergai", "simrs-amri"],
    faqs: [
      { q: "Kapan perusahaan perlu konsultan IT?", a: "Saat akan membeli atau membangun sistem baru, saat sistem lama sering bermasalah, setelah mengalami insiden keamanan, atau saat harus memenuhi aturan seperti UU PDP dan SPBE." },
      { q: "Berapa biaya konsultan IT?", a: `Sesi konsultasi pertama gratis. Pekerjaan konsultasi berikutnya mulai dari ${HARGA_MULAI_LABEL}, tergantung ruang lingkupnya, misalnya audit, roadmap, atau pendampingan pengadaan. Rinciannya tertulis di proposal.` },
      { q: "Apakah konsultasi pertama benar-benar gratis?", a: "Ya. Sesi pertama gratis dan tanpa kewajiban. Kami jelaskan gambaran solusi dan perkiraan biayanya." },
      { q: "Apakah DMP juga melayani konsultasi AI?", a: "Ya. Kami membantu menentukan di mana AI benar-benar berguna, misalnya chatbot WhatsApp atau pencarian dokumen internal, dan menerapkannya dengan aman." },
      { q: "Apakah bisa datang ke kantor kami?", a: "Bisa, untuk wilayah Medan dan sekitarnya. Untuk kota lain, kunjungan bisa diatur saat audit atau implementasi." },
    ],
  },
  {
    slug: "jasa-seo-medan",
    hargaMulai: true,
    short: "Jasa SEO",
    visual: "browser",
    metaTitle: "Jasa SEO Medan: Website & Google Maps",
    metaDescription:
      "Jasa SEO Medan untuk website dan Google Bisnis: audit teknis, konten, dan optimasi Google Maps. Laporan bulanan yang mudah dibaca.",
    h1: "Jasa SEO di Medan",
    lead: "Kami benahi teknis website, isi halaman, dan profil Google Business Anda supaya muncul saat calon pelanggan di Medan mencari layanan Anda.",
    intro: [
      "Banyak usaha di Medan sudah punya website, tapi tidak muncul saat orang mencari layanannya di Google. Penyebabnya jarang hanya satu: halaman belum terindeks, judul tidak memakai kata yang dicari orang, website lambat dibuka di HP, atau profil Google Business belum lengkap.",
      "Kami mulai dari audit, lalu mengerjakan perbaikannya dan melaporkan perkembangan setiap bulan dengan angka dari Google Search Console yang bisa Anda cek sendiri. Untuk pencarian lokal seperti “… di Medan”, kami juga membantu merapikan Google Business Profile: kategori, area layanan, daftar layanan, foto, dan cara meminta ulasan dari pelanggan.",
    ],
    types: [
      { t: "Audit SEO teknis", d: "Halaman yang belum terindeks, tautan rusak, halaman ganda, dan struktur yang membingungkan mesin pencari." },
      { t: "Kecepatan & Core Web Vitals", d: "Website dipercepat agar nyaman dibuka di HP, sesuai ukuran yang dipakai Google." },
      { t: "Riset kata kunci & konten", d: "Halaman disusun dari apa yang benar-benar dicari calon pelanggan Anda di Medan." },
      { t: "SEO lokal & Google Business Profile", d: "Kategori, area layanan, layanan, dan foto dirapikan agar lebih mudah muncul di Google Maps." },
      { t: "Data terstruktur (schema)", d: "Membantu Google memahami info bisnis, layanan, dan tanya jawab di website Anda." },
      { t: "Laporan bulanan", d: "Klik, tayangan, dan posisi kata kunci dari Search Console, dijelaskan dengan bahasa sederhana." },
    ],
    included: [
      "Audit awal dan daftar prioritas perbaikan",
      "Perbaikan judul, deskripsi, dan struktur halaman",
      "Pemasangan dan verifikasi Google Search Console",
      "Pengecekan sitemap dan halaman yang belum terindeks",
      "Saran konten berdasarkan kata kunci",
      "Perapian Google Business Profile",
      "Laporan perkembangan bulanan",
    ],
    steps: [
      { t: "Audit", d: "Kami cek kondisi teknis website, kata kunci, dan profil Google Business Anda.", time: "awal" },
      { t: "Rencana", d: "Daftar perbaikan diurutkan dari yang paling berdampak.", time: "tertulis" },
      { t: "Perbaikan", d: "Teknis, konten, dan profil bisnis dikerjakan bertahap.", time: "bertahap" },
      { t: "Laporan", d: "Perkembangan klik dan posisi kata kunci dibahas bersama Anda.", time: "bulanan" },
    ],
    priceFactors: [
      "Jumlah halaman website dan kondisi teknisnya saat ini",
      "Ketatnya persaingan kata kunci yang dituju",
      "Siapa yang menulis konten tambahan",
      "Apakah platform website bisa kami ubah langsung",
      "Durasi pendampingan bulanan",
    ],
    projects: ["dds-web", "dprd-portal"],
    faqs: [
      { q: "Apakah dijamin halaman 1 Google?", a: "Tidak ada pihak yang bisa menjamin posisi di Google. Yang kami janjikan adalah pekerjaan yang jelas dan terukur, dengan laporan yang bisa Anda cek sendiri di Search Console." },
      { q: "Berapa biaya jasa SEO di Medan?", a: `Mulai dari ${HARGA_MULAI_LABEL}. Biayanya tergantung kondisi website, jumlah halaman yang dioptimasi, dan ketatnya persaingan kata kunci. Rinciannya tertulis di proposal setelah audit awal.` },
      { q: "Berapa lama hasil SEO terlihat?", a: "Perbaikan teknis bisa terasa dalam hitungan minggu setelah Google merayapi ulang halaman. Untuk kata kunci yang persaingannya ketat, dibutuhkan konten tambahan dan waktu beberapa bulan." },
      { q: "Apakah termasuk Google Maps?", a: "Ya. Kami membantu merapikan Google Business Profile agar data bisnis Anda lengkap dan konsisten. Posisi di Google Maps juga dipengaruhi jarak pencari ke lokasi bisnis dan ulasan pelanggan, jadi kami bantu menyiapkan cara meminta ulasan secara rutin." },
      { q: "Apakah bisa untuk website buatan vendor lain?", a: "Bisa, selama kami mendapat akses untuk mengubah isi dan pengaturan website tersebut." },
      { q: "Apakah bisa bertemu langsung di Medan?", a: "Bisa. Untuk klien di Medan dan sekitarnya, hasil audit dan laporan bulanan bisa dibahas tatap muka di kantor Anda." },
    ],
  },
  {
    slug: "jasa-pemasangan-cctv-medan",
    hargaMulai: true,
    short: "Pemasangan CCTV",
    visual: "security",
    metaTitle: "Jasa Pasang CCTV Medan: Kantor, Gudang & Instansi",
    metaDescription:
      "Jasa pemasangan CCTV di Medan dan sekitarnya untuk kantor, sekolah, gudang, dan instansi: survei titik kamera, pantau dari HP, dan rekaman yang aman.",
    h1: "Jasa pasang CCTV di Medan",
    lead: "Survei langsung ke lokasi Anda di Medan dan sekitarnya, kamera dipasang di titik yang tepat, dan rekaman bisa dipantau dari HP dengan aman.",
    intro: [
      "Banyak CCTV terpasang tapi tidak berguna saat dibutuhkan: rekamannya sudah tertimpa, sudut kameranya salah, atau tidak ada yang tahu kata sandinya. Karena itu pemasangan kami selalu dimulai dengan survei ke lokasi untuk menentukan area yang benar-benar perlu diawasi.",
      "Tim kami melayani pemasangan di Medan, Deli Serdang, Binjai, dan sekitarnya. Kamera dan jaringannya dipisah dari jaringan kantor agar tidak menjadi pintu masuk peretas. Bila dibutuhkan, CCTV bisa dilengkapi analitik video seperti penghitung orang, deteksi kendaraan, atau pengenalan wajah untuk keamanan gedung.",
    ],
    types: [
      { t: "CCTV kantor & ruko", d: "Pintu masuk, kasir, dan ruang penting terpantau, bisa dilihat pemilik dari HP." },
      { t: "CCTV gudang & pabrik", d: "Area bongkar muat dan stok diawasi, dengan penyimpanan rekaman yang cukup panjang." },
      { t: "CCTV sekolah & kampus", d: "Gerbang, koridor, dan area umum terpantau tanpa mengganggu ruang privat." },
      { t: "CCTV instansi & area publik", d: "Puluhan titik kamera dengan hak akses berbeda untuk tiap petugas." },
      { t: "CCTV pintar (analitik video)", d: "Peringatan otomatis untuk area terlarang, hitung orang, atau deteksi kendaraan." },
      { t: "Perawatan & perbaikan CCTV", d: "Pengecekan kamera, harddisk, dan rekaman secara berkala, termasuk CCTV yang sudah ada." },
    ],
    included: [
      "Survei titik kamera di lokasi",
      "Kamera IP dan perekam (NVR) sesuai kebutuhan",
      "Penarikan kabel dan instalasi yang rapi",
      "Akses pantau dari HP dengan akun yang bisa dibatasi",
      "Penggantian kata sandi bawaan pabrik",
      "Pengaturan lama penyimpanan rekaman",
      "Pelatihan singkat cara melihat dan mengunduh rekaman",
    ],
    steps: [
      { t: "Survei", d: "Tim kami datang untuk melihat area yang perlu diawasi dan jalur kabelnya.", time: "di lokasi" },
      { t: "Penawaran", d: "Jumlah kamera, spesifikasi, dan biaya dijelaskan tertulis.", time: "tertulis" },
      { t: "Pemasangan", d: "Kamera, kabel, dan perekam dipasang lalu diuji siang dan malam.", time: "terjadwal" },
      { t: "Serah terima", d: "Akses HP diatur dan tim Anda dilatih memakai rekaman.", time: "termasuk" },
    ],
    priceFactors: [
      "Jumlah dan jenis kamera",
      "Resolusi dan lama penyimpanan rekaman",
      "Panjang jalur kabel dan kondisi gedung",
      "Fitur tambahan seperti analitik video atau pengenalan wajah",
      "Kontrak perawatan berkala",
    ],
    projects: [],
    faqs: [
      { q: "Berapa biaya pemasangan CCTV di Medan?", a: `Mulai dari ${HARGA_MULAI_LABEL}. Biayanya tergantung jumlah dan jenis kamera, panjang kabel, serta kapasitas penyimpanan rekaman. Kami survei lokasi dulu, lalu memberi penawaran tertulis.` },
      { q: "Berapa lama rekaman CCTV tersimpan?", a: "Tergantung jumlah kamera, resolusi, dan kapasitas harddisk. Umumnya diatur 14–30 hari dan bisa diperpanjang dengan penyimpanan tambahan." },
      { q: "Apakah CCTV bisa dilihat dari HP?", a: "Bisa, baik siaran langsung maupun rekaman, dengan akun yang aksesnya bisa dibatasi per pengguna." },
      { q: "Apakah bisa memakai kamera yang sudah ada?", a: "Bisa bila kameranya masih layak dan kompatibel. Kami periksa dulu saat survei." },
      { q: "Apakah melayani di luar Kota Medan?", a: "Ya. Kami melayani Medan, Deli Serdang, Binjai, dan daerah sekitarnya. Untuk lokasi yang lebih jauh, jadwal survei diatur bersama." },
    ],
  },
];

export const getMedanPage = (slug) => MEDAN_PAGES.find((p) => p.slug === slug);
