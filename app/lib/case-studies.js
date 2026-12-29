// Studi kasus (halaman /portfolio/[id]) untuk 10 proyek terkuat — audit SEO 21 Des 2026, bagian E.
//
// Isi di bawah HANYA memakai fakta yang sudah tercantum di situs (deskripsi proyek, teknologi, klien).
// Bagian yang paling meyakinkan bagi Google dan calon klien belum ada datanya, jadi masih kosong dan
// otomatis tersembunyi sampai diisi data asli (dengan izin klien):
//   results     hasil dalam angka, mis. ["Waktu rekap laporan turun dari 3 hari menjadi 1 jam"]
//   quote       kutipan klien: { text: "…", name: "Nama", role: "Jabatan" }
//   images      tangkapan layar: [{ src: "/images/studi-kasus/jare-ai-1.png", alt: "…" }]
//   year        tahun pengerjaan, mis. "2025"
//   updated     tanggal isi terakhir diubah (YYYY-MM-DD) untuk sitemap
//   published   tanggal halaman studi kasus pertama kali tayang (YYYY-MM-DD), untuk datePublished di schema.
//               Isi hanya dengan tanggal asli; jangan tanggal perkiraan. Kosong = datePublished tidak ditulis.
//               10 halaman pertama tayang 2026-12-21 (commit 6eaf238, di-push 21 Des 2026 22.53 WIB).
//
// metaTitle, h1, metaDescription = judul, H1, dan deskripsi khusus halaman studi kasus (bila kosong, dibuat dari data proyek)
// need     = kebutuhan klien (diturunkan dari deskripsi proyek)
// solution = yang kami bangun
// service  = slug halaman layanan terkait (/services/…) atau URL lengkap
// region   = kode kab/kota lokasi klien (lihat regions-data.json), null bila tidak spesifik
// links    = opsional, tautan tambahan setelah "Layanan terkait": [{ href, label }]
import { SIMRS } from "./site";

export const CASE_STUDIES = [
  {
    id: "jare-ai",
    metaTitle: "Jare-AI: Chatbot WhatsApp AI Komdigi | Studi Kasus",
    h1: "Jare-AI: chatbot WhatsApp AI untuk Kementerian Komdigi",
    metaDescription:
      "Bagaimana DMP membangun Jare-AI, chatbot WhatsApp Komdigi yang menjawab warga 24 jam dari data resmi. Kebutuhan, solusi, dan teknologinya.",
    region: "31.71",
    service: "chatbot-whatsapp-ai",
    need: "Kementerian ingin masyarakat bisa bertanya lewat WhatsApp kapan saja dan mendapat jawaban yang bersumber dari data resmi kementerian, bukan jawaban karangan AI.",
    solution: [
      "Chatbot WhatsApp berbasis Generative AI (Gemini)",
      "RAG: jawaban dicari dari dokumen dan data resmi kementerian",
      "Terhubung lewat WhatsApp Business API resmi",
      "Pertanyaan yang tidak bisa dijawab diteruskan ke petugas",
      "Melayani masyarakat 24 jam, termasuk di luar jam kerja",
    ],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "simrs-amri",
    metaTitle: "SIMRS RSUD Drs. H. Amri Tambunan | Studi Kasus",
    h1: "SIMRS terintegrasi di RSUD Drs. H. Amri Tambunan",
    metaDescription:
      "SIMRS RSUD Amri Tambunan: pendaftaran online, rekam medis elektronik, farmasi, lab, kasir, dan klaim BPJS dalam satu sistem.",
    region: "12.07",
    service: SIMRS.url,
    links: [{ href: `${SIMRS.url}/harga`, label: "Harga SIMRS DMP" }],
    need: "Rumah sakit membutuhkan satu sistem yang menyatukan layanan dari pendaftaran pasien sampai kasir dan klaim BPJS, agar data tidak dicatat berulang di banyak tempat.",
    solution: [
      "Pendaftaran pasien online",
      "Rekam medis elektronik",
      "Farmasi, laboratorium, dan radiologi dalam satu alur",
      "Kasir dan klaim BPJS",
      "Bridging BPJS V-Claim untuk klaim dan cek rujukan otomatis",
    ],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "dashboard-sergai",
    metaTitle: "Dashboard Keuangan Pemkab Serdang Bedagai | Studi Kasus",
    h1: "Dashboard keuangan daerah Pemkab Serdang Bedagai",
    metaDescription:
      "Dashboard yang membantu Bupati Serdang Bedagai memantau PAD dan serapan anggaran secara real-time dari satu layar.",
    region: "12.18",
    service: "dashboard-analitik",
    need: "Pimpinan daerah membutuhkan angka pendapatan asli daerah (PAD) dan serapan anggaran yang terbaru tanpa menunggu rekap laporan.",
    solution: [
      "Dashboard keuangan daerah untuk pimpinan",
      "PAD dan serapan anggaran terpantau secara real-time",
      "Perubahan data langsung tampil di layar (Socket.io)",
      "Ringkasan dalam satu layar yang mudah dibaca bupati",
    ],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "telkom-pm",
    metaTitle: "Dashboard Proyek Telkom Indonesia | Studi Kasus",
    h1: "Dashboard manajemen proyek Telkom Indonesia",
    metaDescription:
      "Dashboard untuk memantau progres proyek infrastruktur telekomunikasi Telkom Indonesia secara real-time.",
    region: null,
    service: "dashboard-analitik",
    need: "Manajemen membutuhkan gambaran progres proyek infrastruktur telekomunikasi yang tersebar di banyak lokasi di Indonesia.",
    solution: [
      "Dashboard manajemen proyek",
      "Progres proyek infrastruktur telekomunikasi terpantau secara real-time",
      "Ringkasan analitik untuk pengambilan keputusan",
    ],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "usu-pak",
    metaTitle: "Sistem PAK & Remunerasi Dosen USU | Studi Kasus",
    h1: "Sistem PAK dan remunerasi dosen Universitas Sumatera Utara",
    metaDescription:
      "Sistem penilaian angka kredit dan remunerasi dosen USU: hitungan otomatis untuk kenaikan pangkat dan tunjangan.",
    region: "12.71",
    service: "pembuatan-sistem-informasi",
    need: "Penilaian angka kredit (PAK) dosen untuk kenaikan pangkat dan remunerasi melibatkan banyak komponen yang rumit dan rawan salah bila dihitung manual.",
    solution: [
      "Sistem informasi penilaian angka kredit dosen",
      "Angka kredit dihitung otomatis",
      "Hasilnya dipakai untuk kenaikan pangkat dan remunerasi dosen",
    ],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "ajthinklab",
    metaTitle: "LMS Kursus Online AJ ThinkLab | Studi Kasus",
    h1: "LMS kursus bahasa Inggris AJ ThinkLab",
    metaDescription:
      "LMS kursus bahasa Inggris AJ ThinkLab dengan dashboard guru, murid, dan admin, serta pembayaran online lewat Stripe.",
    region: null,
    service: "pembuatan-lms",
    need: "Lembaga kursus bahasa Inggris membutuhkan platform kelas online milik sendiri, termasuk pembayaran kursus secara online.",
    solution: ["Platform kursus online (LMS)", "Dashboard terpisah untuk guru, murid, dan admin", "Pembayaran kursus dengan Stripe"],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "spmb-tjb",
    metaTitle: "SPMB Online Kota Tanjungbalai | Studi Kasus",
    h1: "SPMB online SD dan SMP Kota Tanjungbalai",
    metaDescription:
      "Penerimaan murid baru SD dan SMP se-Kota Tanjungbalai dengan hitung jarak rumah ke sekolah otomatis lewat peta.",
    region: "12.74",
    service: "aplikasi-ppdb-spmb",
    need: "Penerimaan murid baru SD dan SMP se-kota membutuhkan pendaftaran online dan perhitungan jarak zonasi yang konsisten untuk semua pendaftar.",
    solution: ["Pendaftaran murid baru online untuk SD dan SMP se-kota", "Jarak zonasi dihitung otomatis lewat Google Maps", "Pemetaan berbasis GIS"],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "emas-binjai",
    metaTitle: "E-Mas Binjai: Aplikasi Pengaduan Warga | Studi Kasus",
    h1: "E-Mas: aplikasi pengaduan warga Kota Binjai",
    metaDescription:
      "E-Mas, aplikasi warga Binjai untuk melapor keluhan langsung ke dinas terkait lewat Android dan web, lengkap dengan lokasi.",
    region: "12.75",
    service: "spbe-smart-city",
    need: "Pemerintah kota ingin warga bisa menyampaikan keluhan langsung ke dinas yang menanganinya, tanpa harus datang ke kantor.",
    solution: ["Aplikasi warga (super-app) di Android dan web", "Laporan keluhan diteruskan langsung ke dinas terkait", "Dilengkapi peta (GIS)"],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "absensi-binjai",
    metaTitle: "E-Absensi ASN Pemko Binjai | Studi Kasus",
    h1: "E-Absensi ASN Pemko Binjai: GPS dan pengenalan wajah",
    metaDescription:
      "Absensi ASN Pemko Binjai berbasis lokasi GPS dan pengenalan wajah di Android. Kebutuhan, solusi, dan teknologinya.",
    region: "12.75",
    service: "aplikasi-absensi-asn",
    need: "Pemerintah kota membutuhkan absensi pegawai yang memastikan pegawai benar-benar berada di lokasi kerja saat absen.",
    solution: ["Aplikasi absensi pegawai di Android", "Pemeriksaan lokasi berbasis GPS", "Pengenalan wajah (biometrik)"],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
  {
    id: "dprd-eoffice",
    metaTitle: "E-Office DPRD Deli Serdang | Studi Kasus",
    h1: "Si-Kakakade: e-office DPRD Deli Serdang",
    metaDescription:
      "Si-Kakakade, e-office DPRD Deli Serdang untuk surat masuk, surat keluar, dan disposisi tanpa kertas.",
    region: "12.07",
    service: "aplikasi-e-office",
    need: "DPRD Deli Serdang membutuhkan alur surat masuk, surat keluar, dan disposisi yang tidak lagi bergantung pada kertas.",
    solution: ["Tata naskah dinas elektronik (Si-Kakakade)", "Disposisi surat masuk dan keluar secara digital", "Dokumen surat dalam format PDF"],
    published: "2026-12-21",
    updated: "2026-12-28",
  },
];

export const CASE_IDS = new Set(CASE_STUDIES.map((c) => c.id));
export const getCaseStudy = (id) => CASE_STUDIES.find((c) => c.id === id);
