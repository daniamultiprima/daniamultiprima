import { profile } from "@/lib/regions";

// Teks halaman wilayah. Sesuai audit SEO 21 Des 2026:
// - Tanpa data trivia (jumlah penduduk, luas, peringkat, jarak ke ibu kota, ketinggian, zona waktu),
//   karena memancing pencarian seperti "jumlah kabupaten di …" atau "… wib atau wita".
// - Tanpa nama sistem instansi (SIMRS/RSUD, absensi ASN, e-office) di samping nama daerah,
//   karena memancing orang yang mencari halaman login aplikasi daerahnya sendiri.
// Karakter daerah (kota besar, kabupaten padat, wilayah luas) tetap dipakai untuk memilih teks & rekomendasi.

const pick = (k, arr) => arr[parseInt(k.kode.replace(".", ""), 10) % arr.length];

export function kabIntro(k) {
  const { size, urban, remote } = profile(k);
  let open;
  if (k.tipe === "Kota" && size === "besar") {
    open = pick(k, [
      `${k.label} termasuk kota besar di Indonesia. Persaingan usaha di sini ketat, sehingga website yang cepat, muncul di Google, dan nyaman dibuka di HP sudah jadi kebutuhan dasar.`,
      `${k.label} adalah salah satu pusat ekonomi besar. Pelanggan di kota seperti ini terbiasa mencari layanan lewat Google dan WhatsApp, jadi kehadiran digital yang rapi sangat menentukan.`,
    ]);
  } else if (k.tipe === "Kota") {
    open = pick(k, [
      `Di kota seperti ${k.label}, layanan publik online dan usaha lokal yang menjangkau pelanggan lewat website dan WhatsApp cepat terasa manfaatnya.`,
      `${k.label} punya ruang besar untuk layanan digital, dari pendaftaran online di sekolah sampai toko lokal yang berjualan lewat website.`,
      `Jarak yang relatif dekat di dalam kota membuat layanan online di ${k.label} cepat dipakai warga, dan usaha lokal mudah tumbuh lewat pemasaran digital.`,
    ]);
  } else if (remote) {
    open = pick(k, [
      `${k.label} punya wilayah yang luas dengan penduduk yang tersebar. Jarak antarkecamatan menjadi tantangan, sehingga layanan online dan aplikasi yang tetap jalan saat sinyal lemah sangat membantu.`,
      `Warga di daerah yang luas seperti ${k.label} sering harus menempuh perjalanan jauh untuk urusan administrasi. Layanan online dan aplikasi dengan mode offline memangkas jarak itu.`,
    ]);
  } else if (urban) {
    open = pick(k, [
      `${k.label} termasuk kabupaten yang padat. Kebutuhan digitalnya mirip kota besar: layanan publik yang cepat, data yang terhubung antardinas, dan usaha lokal yang aktif berjualan online.`,
      `Di kabupaten seramai ${k.label}, antrean layanan dan data yang tersebar antardinas biasanya jadi masalah pertama yang perlu diselesaikan.`,
    ]);
  } else {
    open = pick(k, [
      `Di daerah seperti ${k.label}, sistem yang sederhana dan mudah dipelajari jauh lebih berguna daripada fitur yang rumit.`,
      `${k.label} butuh sistem yang praktis: mudah dipakai petugas, murah dirawat, dan bisa berkembang bertahap sesuai anggaran.`,
      `Banyak instansi di daerah seperti ${k.label} memulai dari langkah kecil, misalnya layanan pengaduan online, lalu berkembang dari sana.`,
    ]);
  }
  const role =
    k.tipe === "Kota"
      ? "Untuk instansi pemerintah, kami membangun aplikasi layanan publik dan dashboard pimpinan sesuai arsitektur SPBE. Untuk sekolah, klinik, dan pelaku usaha, kami membuat website, aplikasi kasir, sampai chatbot WhatsApp yang menjawab 24 jam."
      : "Untuk instansi pemerintah daerah, kami membangun aplikasi layanan publik dan dashboard anggaran untuk pimpinan. Untuk sekolah, fasilitas kesehatan, dan pelaku usaha, kami membuat website dan aplikasi yang mudah dipakai dan murah dirawat.";
  return [open, role];
}

const SOL = {
  website: { icon: "web", t: "Website & toko online", d: "Agar usaha dan instansi mudah ditemukan di Google.", href: "/services/pembuatan-website" },
  ai: { icon: "bot", t: "Chatbot WhatsApp AI", d: "Menjawab pelanggan atau warga 24 jam.", href: "/services/chatbot-whatsapp-ai" },
  app: { icon: "mobile", t: "Aplikasi bisnis & kasir", d: "Stok, penjualan, dan laporan dalam satu aplikasi.", href: "/services/pembuatan-aplikasi" },
  spbe: { icon: "gov", t: "Layanan publik online", d: "Pengaduan warga dan layanan dinas sesuai arsitektur SPBE.", href: "/services/spbe-smart-city" },
  dashboard: { icon: "chart", t: "Dashboard pimpinan", d: "Angka penting dari berbagai unit dalam satu layar.", href: "/services/dashboard-analitik" },
  security: { icon: "shield", t: "Keamanan siber", d: "Uji keamanan dan kepatuhan UU PDP.", href: "/services/keamanan-siber" },
};

export function kabSolutions(k) {
  const { size, urban, remote } = profile(k);
  if (k.tipe === "Kota" && size === "besar") return [SOL.website, SOL.ai, SOL.security];
  if (k.tipe === "Kota") return [SOL.website, SOL.spbe, SOL.ai];
  if (remote) return [SOL.spbe, SOL.app, SOL.website];
  if (urban) return [SOL.spbe, SOL.website, SOL.ai];
  return [SOL.spbe, SOL.dashboard, SOL.app];
}

export const ISLAND_INTRO = {
  Sumatera: "Kami sering bekerja dengan pemerintah daerah, rumah sakit, dan kampus di Sumatera. Rapat bisa online, dan kunjungan ke lokasi biasanya bisa diatur dalam hitungan hari.",
  Jawa: "Banyak klien di Jawa bekerja dengan kami sepenuhnya online: rapat video, demo progres mingguan, dan dokumen bersama. Untuk implementasi dan pelatihan, tim kami datang ke lokasi.",
  Kalimantan: "Untuk klien di Kalimantan, kami menggabungkan kerja jarak jauh dengan kunjungan saat pemasangan dan pelatihan. Sistem bisa dipasang di server instansi atau di cloud.",
  Sulawesi: "Klien di Sulawesi kami layani dengan pola kerja jarak jauh yang terjadwal. Perbedaan zona waktu sudah kami perhitungkan dalam jadwal rapat dan dukungan teknis.",
  "Bali & Nusa Tenggara": "Untuk usaha pariwisata, sekolah, maupun pemerintah daerah di Bali dan Nusa Tenggara, kami bekerja jarak jauh dan datang ke lokasi saat implementasi bila dibutuhkan.",
  "Maluku & Papua": "Untuk Maluku dan Papua, kami merancang sistem yang tetap bisa dipakai saat koneksi internet tidak stabil, misalnya dengan mode offline dan sinkronisasi otomatis.",
};
