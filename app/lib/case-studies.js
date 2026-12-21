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
//
// need     = kebutuhan klien (diturunkan dari deskripsi proyek)
// solution = yang kami bangun
// service  = slug halaman layanan terkait (/services/…) atau URL lengkap
// region   = kode kab/kota lokasi klien (lihat regions-data.json), null bila tidak spesifik
import { SIMRS } from "./site";

export const CASE_STUDIES = [
  {
    id: "jare-ai",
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
    updated: "2026-12-21",
  },
  {
    id: "simrs-amri",
    region: "12.07",
    service: SIMRS.url,
    need: "Rumah sakit membutuhkan satu sistem yang menyatukan layanan dari pendaftaran pasien sampai kasir dan klaim BPJS, agar data tidak dicatat berulang di banyak tempat.",
    solution: [
      "Pendaftaran pasien online",
      "Rekam medis elektronik",
      "Farmasi, laboratorium, dan radiologi dalam satu alur",
      "Kasir dan klaim BPJS",
      "Bridging BPJS V-Claim untuk klaim dan cek rujukan otomatis",
    ],
    updated: "2026-12-21",
  },
  {
    id: "dashboard-sergai",
    region: "12.18",
    service: "dashboard-analitik",
    need: "Pimpinan daerah membutuhkan angka pendapatan asli daerah (PAD) dan serapan anggaran yang terbaru tanpa menunggu rekap laporan.",
    solution: [
      "Dashboard keuangan daerah untuk pimpinan",
      "PAD dan serapan anggaran terpantau secara real-time",
      "Perubahan data langsung tampil di layar (Socket.io)",
      "Ringkasan dalam satu layar yang mudah dibaca bupati",
    ],
    updated: "2026-12-21",
  },
  {
    id: "telkom-pm",
    region: null,
    service: "dashboard-analitik",
    need: "Manajemen membutuhkan gambaran progres proyek infrastruktur telekomunikasi yang tersebar di banyak lokasi di Indonesia.",
    solution: [
      "Dashboard manajemen proyek",
      "Progres proyek infrastruktur telekomunikasi terpantau secara real-time",
      "Ringkasan analitik untuk pengambilan keputusan",
    ],
    updated: "2026-12-21",
  },
  {
    id: "usu-pak",
    region: "12.71",
    service: "pembuatan-sistem-informasi",
    need: "Penilaian angka kredit (PAK) dosen untuk kenaikan pangkat dan remunerasi melibatkan banyak komponen yang rumit dan rawan salah bila dihitung manual.",
    solution: [
      "Sistem informasi penilaian angka kredit dosen",
      "Angka kredit dihitung otomatis",
      "Hasilnya dipakai untuk kenaikan pangkat dan remunerasi dosen",
    ],
    updated: "2026-12-21",
  },
  {
    id: "ajthinklab",
    region: null,
    service: "pembuatan-lms",
    need: "Lembaga kursus bahasa Inggris membutuhkan platform kelas online milik sendiri, termasuk pembayaran kursus secara online.",
    solution: ["Platform kursus online (LMS)", "Dashboard terpisah untuk guru, murid, dan admin", "Pembayaran kursus dengan Stripe"],
    updated: "2026-12-21",
  },
  {
    id: "spmb-tjb",
    region: "12.74",
    service: "aplikasi-ppdb-spmb",
    need: "Penerimaan murid baru SD dan SMP se-kota membutuhkan pendaftaran online dan perhitungan jarak zonasi yang konsisten untuk semua pendaftar.",
    solution: ["Pendaftaran murid baru online untuk SD dan SMP se-kota", "Jarak zonasi dihitung otomatis lewat Google Maps", "Pemetaan berbasis GIS"],
    updated: "2026-12-21",
  },
  {
    id: "emas-binjai",
    region: "12.75",
    service: "spbe-smart-city",
    need: "Pemerintah kota ingin warga bisa menyampaikan keluhan langsung ke dinas yang menanganinya, tanpa harus datang ke kantor.",
    solution: ["Aplikasi warga (super-app) di Android dan web", "Laporan keluhan diteruskan langsung ke dinas terkait", "Dilengkapi peta (GIS)"],
    updated: "2026-12-21",
  },
  {
    id: "absensi-binjai",
    region: "12.75",
    service: "aplikasi-absensi-asn",
    need: "Pemerintah kota membutuhkan absensi pegawai yang memastikan pegawai benar-benar berada di lokasi kerja saat absen.",
    solution: ["Aplikasi absensi pegawai di Android", "Pemeriksaan lokasi berbasis GPS", "Pengenalan wajah (biometrik)"],
    updated: "2026-12-21",
  },
  {
    id: "dprd-eoffice",
    region: "12.07",
    service: "aplikasi-e-office",
    need: "DPRD Deli Serdang membutuhkan alur surat masuk, surat keluar, dan disposisi yang tidak lagi bergantung pada kertas.",
    solution: ["Tata naskah dinas elektronik (Si-Kakakade)", "Disposisi surat masuk dan keluar secara digital", "Dokumen surat dalam format PDF"],
    updated: "2026-12-21",
  },
];

export const CASE_IDS = new Set(CASE_STUDIES.map((c) => c.id));
export const getCaseStudy = (id) => CASE_STUDIES.find((c) => c.id === id);
