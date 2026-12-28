import Link from "next/link";

// Artikel pilar tambahan (topical authority untuk kata kunci teknologi umum)
export const POSTS_2 = [
  {
    slug: "apa-itu-software-house",
    title: "Apa Itu Software House? Bedanya dengan Freelancer dan Konsultan IT",
    seoTitle: "Apa Itu Software House? Arti, Tugas & Contohnya",
    description: "Penjelasan sederhana tentang software house, apa yang dikerjakan, bedanya dengan freelancer dan konsultan IT, serta kapan Anda membutuhkannya.",
    date: "2026-10-30",
    read: 5,
    category: "Dasar",
    related: "/services/pembuatan-aplikasi",
    Body: () => (
      <>
        <p>
          Istilah <strong>software house</strong> sering muncul saat perusahaan atau instansi ingin membuat aplikasi. Tapi apa bedanya dengan menyewa
          programmer lepas atau memakai jasa konsultan IT? Berikut penjelasan singkatnya.
        </p>
        <h2>Pengertian software house</h2>
        <p>
          Software house adalah perusahaan yang merancang, membangun, dan merawat perangkat lunak sesuai pesanan klien. Hasilnya bisa berupa website,
          aplikasi Android dan iOS, sistem internal kantor, sampai integrasi antar sistem. Berbeda dengan membeli aplikasi jadi, software house membuat
          sistem yang mengikuti proses kerja klien.
        </p>
        <h2>Apa saja yang dikerjakan software house?</h2>
        <ul>
          <li>Analisis kebutuhan dan perancangan alur sistem</li>
          <li>Desain tampilan (UI/UX) dan prototipe</li>
          <li>Pemrograman aplikasi web, mobile, dan backend</li>
          <li>
            Pengujian, termasuk <Link href="/services/jasa-pentest">pengujian keamanan</Link>
          </li>
          <li>Pemasangan di server, pelatihan pengguna, dan perawatan</li>
        </ul>
        <h2>Software house, freelancer, atau konsultan IT?</h2>
        <table>
          <thead>
            <tr>
              <th>Pilihan</th>
              <th>Cocok untuk</th>
              <th>Yang perlu diperhatikan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Freelancer</td>
              <td>Pekerjaan kecil dengan ruang lingkup jelas</td>
              <td>Bergantung pada satu orang; dukungan jangka panjang tidak selalu terjamin</td>
            </tr>
            <tr>
              <td>Software house</td>
              <td>Aplikasi atau sistem yang perlu dirawat dan dikembangkan</td>
              <td>Pastikan ada kontrak, dokumentasi, dan masa garansi</td>
            </tr>
            <tr>
              <td>Konsultan IT</td>
              <td>Saat Anda belum yakin solusi apa yang dibutuhkan</td>
              <td>Fokus pada perencanaan; eksekusi bisa oleh pihak lain atau tim yang sama</td>
            </tr>
          </tbody>
        </table>
        <h2>Kapan Anda butuh software house?</h2>
        <p>
          Biasanya saat aplikasi jadi di pasaran tidak cocok dengan proses kerja Anda, saat data tersebar di banyak tempat, atau saat sistem harus
          terhubung dengan pihak lain seperti BPJS, SATUSEHAT, bank, atau WhatsApp. Untuk proyek instansi, pilih penyedia yang memiliki legalitas jelas
          dan bisa melalui jalur pengadaan resmi.
        </p>
        <p>
          Ingin tahu lebih lanjut? Baca <Link href="/artikel/cara-memilih-software-house">cara memilih software house</Link>, lihat{" "}
          <Link href="/">profil software house kami</Link>, atau{" "}
          <Link href="/services/pembuatan-aplikasi">layanan pembuatan aplikasi</Link> kami.
        </p>
      </>
    ),
  },
  {
    slug: "website-atau-aplikasi",
    title: "Website atau Aplikasi: Mana yang Sebenarnya Dibutuhkan Bisnis Anda?",
    seoTitle: "Website atau Aplikasi? Cara Memilih yang Tepat",
    description: "Perbandingan sederhana website dan aplikasi mobile: kegunaan, biaya perawatan, dan contoh kasus, supaya Anda tidak membangun yang belum perlu.",
    date: "2026-10-30",
    read: 5,
    category: "Website",
    related: "/services/pembuatan-website",
    Body: () => (
      <>
        <p>
          Banyak usaha langsung ingin membuat aplikasi Android, padahal yang dibutuhkan sebenarnya website. Sebaliknya, ada juga instansi yang memaksakan
          semuanya lewat website padahal petugas lapangannya butuh aplikasi yang bisa dipakai tanpa sinyal. Berikut cara menimbangnya.
        </p>
        <h2>Pilih website bila...</h2>
        <ul>
          <li>Tujuan utamanya ditemukan orang baru lewat Google</li>
          <li>Pengunjung hanya datang sesekali, misalnya mencari informasi atau kontak</li>
          <li>Anda ingin satu alamat yang bisa dibuka di HP maupun laptop tanpa instalasi</li>
          <li>Anggaran awal terbatas dan ingin mulai cepat</li>
        </ul>
        <h2>Pilih aplikasi bila...</h2>
        <ul>
          <li>Pengguna memakainya setiap hari, misalnya absensi, kasir, atau pencatatan lapangan</li>
          <li>Butuh fitur perangkat seperti kamera, GPS, notifikasi, atau pemindai</li>
          <li>Harus tetap bisa dipakai saat internet tidak stabil (mode offline)</li>
        </ul>
        <h2>Bagaimana kalau butuh keduanya?</h2>
        <p>
          Sering kali jawabannya adalah gabungan: website untuk publik dan pencarian Google, ditambah aplikasi web (dashboard) untuk tim internal. Aplikasi
          mobile baru dibuat bila memang ada kebutuhan yang tidak bisa dipenuhi lewat browser. Pendekatan bertahap seperti ini biasanya lebih hemat.
        </p>
        <h2>Jangan lupa biaya setelah jadi</h2>
        <p>
          Website membutuhkan domain, hosting, dan pembaruan keamanan. Aplikasi mobile menambah biaya publikasi di toko aplikasi dan pembaruan mengikuti
          versi Android dan iOS terbaru. Hitung biaya ini sejak awal agar sistem{" "}
          <Link href="/services/maintenance-website-aplikasi">tetap terawat</Link>.
        </p>
        <p>
          Masih bingung? Lihat <Link href="/services/pembuatan-website">jasa pembuatan website</Link>,{" "}
          <Link href="/services/pembuatan-aplikasi">jasa pembuatan aplikasi</Link>, atau konsultasikan gratis dengan tim kami.
        </p>
      </>
    ),
  },
  {
    slug: "apa-itu-spbe",
    title: "Apa Itu SPBE dan Apa Bedanya dengan Pemerintah Digital (Pemdi)?",
    seoTitle: "Apa Itu SPBE dan Bedanya dengan Pemerintah Digital",
    description:
      "Penjelasan singkat SPBE, dasar hukumnya, dan perubahannya menjadi Pemerintah Digital sejak 2026, untuk OPD dan pemerintah daerah.",
    date: "2026-10-30",
    updated: "2026-12-28",
    read: 7,
    category: "Pemerintahan",
    related: "/services/spbe-smart-city",
    Body: () => (
      <>
        <p>
          <strong>SPBE (Sistem Pemerintahan Berbasis Elektronik)</strong> adalah penyelenggaraan pemerintahan yang memanfaatkan teknologi informasi
          untuk memberikan layanan kepada masyarakat, pelaku usaha, dan instansi lain. Dasar hukumnya Peraturan Presiden Nomor 95 Tahun 2018. Mulai
          2026, cara menilainya berganti: indeks SPBE digantikan <strong>Indeks Pemerintah Digital (Pemdi)</strong>.
        </p>
        <h2>Kenapa SPBE berganti menjadi Pemerintah Digital?</h2>
        <p>
          Penggantian ini diamanatkan Peraturan Presiden Nomor 12 Tahun 2025 tentang RPJMN 2025–2029, lalu diatur lebih rinci dalam{" "}
          <a href="https://menpan.go.id/site/berita-terkini/tingkatkan-dampak-dan-kualitas-layanan-publik-kementerian-panrb-laksanakan-evaluasi-kinerja-pemerintah-digital" target="_blank" rel="noopener noreferrer">
            Peraturan Menteri PANRB Nomor 8 Tahun 2026
          </a>{" "}
          tentang Evaluasi Kinerja Pemerintah Digital. Aturan itu menggantikan Peraturan Menteri PANRB Nomor 59 Tahun 2020 yang selama ini menjadi
          pedoman evaluasi SPBE.
        </p>
        <p>
          Perubahan terbesarnya ada pada sudut pandang. SPBE banyak menilai apakah kebijakan, aplikasi, dan infrastrukturnya sudah ada. Pemdi lebih
          banyak menanyakan apakah layanan digital itu dipakai dan memuaskan penggunanya.
        </p>
        <h2>Beda SPBE dan Pemerintah Digital</h2>
        <table>
          <thead>
            <tr>
              <th>Hal</th>
              <th>SPBE</th>
              <th>Pemerintah Digital</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Yang ditekankan</td>
              <td>Kesiapan teknologi dan kematangan layanan</td>
              <td>Dampak layanan dan kepuasan pengguna</td>
            </tr>
            <tr>
              <td>Waktu penilaian</td>
              <td>Serentak dalam satu periode</td>
              <td>Lebih fleksibel, hasil bisa diperbarui</td>
            </tr>
            <tr>
              <td>Hubungan dengan indeks lain</td>
              <td>Dinilai sendiri</td>
              <td>Memakai nilai dari instansi lain, misalnya Indeks Satu Data Indonesia</td>
            </tr>
            <tr>
              <td>Pedoman evaluasi</td>
              <td>Permenpan RB 59/2020</td>
              <td>Permenpan RB 8/2026</td>
            </tr>
          </tbody>
        </table>
        <h2>Apa saja yang dinilai dalam Indeks Pemdi?</h2>
        <p>
          Menurut{" "}
          <a href="https://layananegov.rejanglebongkab.go.id/wp-content/uploads/2026/07/Paparan-Asdep-Strategi-Kebijakan-Evaluasi-Kinerja-Pemdi_compressed.pdf" target="_blank" rel="noopener noreferrer">
            paparan Kementerian PANRB, Juni 2026
          </a>
          , ada tujuh aspek dengan total 20 indikator:
        </p>
        <table>
          <thead>
            <tr>
              <th>Aspek</th>
              <th>Bobot</th>
              <th>Indikator</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Kepuasan pengguna</td>
              <td>25%</td>
              <td>2</td>
            </tr>
            <tr>
              <td>Data</td>
              <td>15%</td>
              <td>4</td>
            </tr>
            <tr>
              <td>Keamanan</td>
              <td>15%</td>
              <td>4</td>
            </tr>
            <tr>
              <td>Keterpaduan layanan</td>
              <td>15%</td>
              <td>4</td>
            </tr>
            <tr>
              <td>Tata kelola dan manajemen</td>
              <td>10%</td>
              <td>2</td>
            </tr>
            <tr>
              <td>Penyelenggara</td>
              <td>10%</td>
              <td>2</td>
            </tr>
            <tr>
              <td>Teknologi</td>
              <td>10%</td>
              <td>2</td>
            </tr>
          </tbody>
        </table>
        <p>Satu aspek saja, yaitu kepuasan pengguna, sudah menyumbang seperempat nilai. Aplikasi yang jarang dipakai warga akan sulit mendongkrak indeks.</p>
        <h2>Tahapan evaluasinya</h2>
        <ol>
          <li>
            <strong>Penilaian mandiri</strong> oleh tim asesor internal instansi.
          </li>
          <li>
            <strong>Penilaian dokumen</strong> oleh asesor eksternal.
          </li>
          <li>
            <strong>Interviu</strong> untuk memperjelas hasil penilaian dokumen.
          </li>
          <li>
            <strong>Visitasi</strong> bila masih perlu pembuktian di lapangan.
          </li>
        </ol>
        <p>Pada 2026, penilaian mandiri berlangsung 29 Juni sampai 7 Agustus. Jadwal tahun berikutnya perlu dicek di situs Kementerian PANRB.</p>
        <h2>Langkah yang bisa disiapkan pemda dari sekarang</h2>
        <ol>
          <li>
            <strong>Data semua aplikasi</strong> di setiap OPD: siapa pemiliknya, di mana servernya, data apa yang disimpan, dan berapa pemakainya.
          </li>
          <li>
            <strong>Ukur kepuasan pengguna</strong> di dalam aplikasi, misalnya lewat survei singkat setelah layanan selesai, dan sediakan kanal bantuan.
          </li>
          <li>
            <strong>Hubungkan data antar-OPD</strong> lewat API supaya warga tidak mengisi data yang sama berulang kali.
          </li>
          <li>
            <strong>Rapikan keamanan</strong>: hak akses, cadangan data, <Link href="/services/jasa-pentest">uji keamanan</Link>, dan tim tanggap insiden. Baca juga{" "}
            <Link href="/artikel/uu-pdp-untuk-perusahaan">hal yang perlu disiapkan untuk UU PDP</Link>.
          </li>
          <li>
            <strong>Simpan bukti dukung</strong> sejak awal tahun, bukan menjelang penilaian: kebijakan, laporan, tangkapan layar, dan hasil survei.
          </li>
          <li>
            <strong>Latih ASN</strong> sebagai pengguna dan admin agar sistemnya benar-benar dipakai.
          </li>
        </ol>
        <h2>Pertanyaan yang sering muncul</h2>
        <h3>Apakah istilah SPBE sudah tidak berlaku?</h3>
        <p>
          Istilahnya masih dipakai sehari-hari dan di banyak dokumen. Yang berganti adalah instrumen penilaiannya. Arsitektur, peta rencana, dan aplikasi
          yang sudah dibangun untuk SPBE tetap berguna sebagai bukti dukung.
        </p>
        <h3>Apakah pemda harus membuat aplikasi baru?</h3>
        <p>
          Belum tentu. Sering kali yang dibutuhkan adalah menggabungkan aplikasi yang tumpang-tindih dan menghubungkan datanya, bukan menambah aplikasi.
        </p>
        <h3>Bagaimana cara pengadaannya?</h3>
        <p>
          Pengembangan aplikasi dan pendampingan bisa dibeli lewat E-Katalog INAPROC bila penyedianya terdaftar. Pastikan KAK menjelaskan ruang lingkup,
          integrasi, dan dukungan setelah aplikasi berjalan.
        </p>
        <p>
          Kami membantu pemerintah daerah membangun <Link href="/services/dashboard-analitik">dashboard pimpinan</Link>,{" "}
          <Link href="/services/aplikasi-e-office">e-office</Link>, dan layanan publik online. Lihat{" "}
          <Link href="/services/spbe-smart-city">layanan SPBE dan Pemerintah Digital</Link>.
        </p>
        <p className="text-[14px] text-ink-400">Catatan: ringkasan umum, bukan nasihat hukum. Rujuk teks resmi peraturan untuk ketentuan lengkap.</p>
      </>
    ),
  },
  {
    slug: "uu-pdp-untuk-perusahaan",
    title: "UU PDP untuk Perusahaan: Hal yang Perlu Disiapkan pada Sistem Anda",
    seoTitle: "UU PDP untuk Perusahaan: Hal yang Perlu Disiapkan",
    description: "Ringkasan kewajiban pengendali data menurut UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi dan langkah teknis yang bisa diterapkan pada sistem Anda.",
    date: "2026-10-30",
    read: 6,
    category: "Keamanan",
    related: "/services/keamanan-siber",
    Body: () => (
      <>
        <p>
          Undang-Undang Nomor 27 Tahun 2022 tentang <strong>Pelindungan Data Pribadi (UU PDP)</strong> mengatur bagaimana data pribadi dikumpulkan,
          diproses, disimpan, dan dihapus. Undang-undang ini berlaku bagi perusahaan maupun instansi yang mengelola data pribadi, dengan masa
          penyesuaian dua tahun sejak diundangkan pada Oktober 2022.
        </p>
        <h2>Siapa yang terkena?</h2>
        <p>
          Hampir semua organisasi yang memiliki sistem digital: toko online yang menyimpan alamat pelanggan, rumah sakit dengan rekam medis, sekolah dengan
          data siswa, hingga perusahaan yang mengelola data karyawan. Dalam UU PDP, pihak yang menentukan tujuan pemrosesan disebut pengendali data
          pribadi.
        </p>
        <h2>Hal yang perlu disiapkan</h2>
        <ol>
          <li>
            <strong>Dasar pemrosesan yang jelas</strong>, misalnya persetujuan atau pelaksanaan perjanjian, untuk setiap data yang dikumpulkan.
          </li>
          <li>
            <strong>Kumpulkan seperlunya</strong>. Jangan meminta data yang tidak dipakai.
          </li>
          <li>
            <strong>Hak subjek data</strong>: sediakan cara bagi pengguna untuk mengakses, memperbaiki, atau meminta penghapusan datanya.
          </li>
          <li>
            <strong>Keamanan teknis</strong>: hak akses berdasarkan peran, enkripsi, catatan akses (audit log), dan backup yang teruji.
          </li>
          <li>
            <strong>Prosedur kebocoran data</strong>: UU PDP mewajibkan pemberitahuan tertulis kepada subjek data dan lembaga terkait paling lambat 3 x 24 jam
            bila terjadi kegagalan pelindungan data pribadi.
          </li>
          <li>
            <strong>Penilaian dampak</strong> untuk pemrosesan yang berisiko tinggi, seperti data kesehatan atau pemantauan berskala besar.
          </li>
          <li>
            <strong>Pejabat pelindungan data</strong> pada kondisi tertentu, misalnya pemrosesan data berskala besar atau data yang bersifat spesifik.
          </li>
        </ol>
        <h2>Mulai dari mana?</h2>
        <p>
          Langkah pertama yang paling praktis adalah memetakan data: data apa saja yang disimpan, di sistem mana, siapa yang bisa mengakses, dan berapa lama
          disimpan. Dari peta itu, celah keamanan dan kebijakan yang belum ada biasanya langsung terlihat.
        </p>
        <p>
          Kami membantu <Link href="/services/jasa-pentest">pengujian keamanan</Link> dan pendampingan kepatuhan pada sisi teknis. Lihat <Link href="/services/keamanan-siber">layanan keamanan siber</Link>.
        </p>
        <p className="text-[14px] text-ink-400">Catatan: ringkasan umum, bukan nasihat hukum. Untuk kepastian, rujuk teks resmi UU No. 27 Tahun 2022 dan konsultan hukum.</p>
      </>
    ),
  },
];
