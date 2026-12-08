import Link from "next/link";
import { POSTS_2 } from "./posts-2";
import { SIMRS } from "@/lib/site";

// Artikel panduan. Tanggal = tanggal terbit/diperbarui; perbarui saat isi diubah.
const POSTS_1 = [
  {
    slug: "biaya-pembuatan-website-medan",
    title: "Biaya Pembuatan Website di Medan 2026: Kisaran Harga dan Faktor Penentunya",
    seoTitle: "Biaya Pembuatan Website di Medan 2026: Kisaran & Faktornya",
    description:
      "Berapa biaya membuat website di Medan? Kisaran harga company profile, toko online, dan website custom, plus biaya tahunan yang sering terlupa.",
    date: "2026-10-30",
    read: 6,
    category: "Website",
    related: "/jasa-pembuatan-website-medan",
    Body: () => (
      <>
        <p>
          Pertanyaan pertama yang hampir selalu muncul saat orang ingin punya website adalah: <strong>berapa biayanya?</strong> Jawabannya
          lebar sekali, dari ratusan ribu sampai puluhan juta rupiah. Artikel ini membantu Anda memahami dari mana perbedaan harga itu datang,
          supaya bisa membandingkan penawaran dengan adil.
        </p>

        <h2>Kisaran harga yang umum di Medan</h2>
        <p>
          Kami melihat paket yang dipublikasikan beberapa penyedia jasa web yang melayani Medan (dicek Oktober 2026). Angkanya berbeda-beda,
          tapi polanya mirip:
        </p>
        <table>
          <thead>
            <tr>
              <th>Jenis website</th>
              <th>Kisaran yang dipublikasikan</th>
              <th>Biasanya mencakup</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Company profile sederhana</td>
              <td>± Rp750 ribu – Rp2,5 juta</td>
              <td>5–10 halaman, template atau desain ringan, domain & hosting tahun pertama</td>
            </tr>
            <tr>
              <td>Company profile menengah</td>
              <td>± Rp2,5 juta – Rp5 juta</td>
              <td>10–40 halaman, beberapa artikel SEO, Google Analytics & Search Console</td>
            </tr>
            <tr>
              <td>Toko online / website custom</td>
              <td>± Rp5 juta – Rp20 juta ke atas</td>
              <td>Fitur khusus, pembayaran online, integrasi dengan sistem lain</td>
            </tr>
          </tbody>
        </table>
        <p>
          Website instansi dengan banyak modul, portal dengan akun pengguna, atau sistem yang terhubung ke database internal biasanya dihitung
          per proyek dan bisa lebih tinggi lagi.
        </p>

        <h2>Lima hal yang paling memengaruhi harga</h2>
        <ol>
          <li>
            <strong>Template atau desain khusus.</strong> Template lebih murah dan cepat, tapi tampilan Anda bisa mirip dengan ratusan website
            lain. Desain khusus butuh waktu lebih lama karena dibuat dari nol sesuai brand.
          </li>
          <li>
            <strong>Jumlah halaman dan fitur.</strong> Katalog produk, booking, multi-bahasa, atau area anggota menambah waktu pengerjaan.
          </li>
          <li>
            <strong>Siapa yang menyiapkan konten.</strong> Banyak proyek molor karena teks dan foto belum siap. Jasa penulisan konten dan foto
            produk biasanya dihitung terpisah.
          </li>
          <li>
            <strong>Integrasi.</strong> Payment gateway, ongkos kirim, WhatsApp, atau sistem internal perusahaan perlu pengembangan tambahan.
          </li>
          <li>
            <strong>Perawatan setelah online.</strong> Update keamanan, backup, dan perubahan isi bisa termasuk dalam paket atau dikenakan biaya
            bulanan.
          </li>
        </ol>

        <h2>Biaya tahunan yang sering terlupa</h2>
        <p>
          Harga paket biasanya hanya untuk tahun pertama. Setelah itu ada biaya perpanjangan <strong>domain</strong> (alamat website) dan{" "}
          <strong>hosting</strong> (tempat website disimpan). Tanyakan sejak awal berapa biaya perpanjangannya, dan pastikan domain terdaftar
          atas nama Anda atau perusahaan Anda, bukan atas nama penyedia jasa.
        </p>

        <h2>Murah belum tentu hemat</h2>
        <p>
          Website yang lambat, tidak aman, atau sulit diubah sering berakhir dibuat ulang. Sebelum memilih, cek beberapa hal ini:
        </p>
        <ul>
          <li>Apakah website contoh mereka cepat dibuka di HP?</li>
          <li>Apakah Anda mendapat akses admin dan bisa mengubah isi sendiri?</li>
          <li>Apakah ada garansi perbaikan setelah website online?</li>
          <li>Apakah domain atas nama Anda?</li>
          <li>Apakah ada kontrak atau penawaran tertulis yang jelas?</li>
        </ul>

        <h2>Cara mendapat penawaran yang akurat</h2>
        <p>
          Siapkan tiga hal: tujuan website (misalnya mendapat pesanan lewat WhatsApp), daftar halaman yang Anda bayangkan, dan dua atau tiga contoh
          website yang Anda suka. Dengan bekal itu, penyedia jasa bisa memberi harga yang jauh lebih tepat.
        </p>
        <p>
          Kalau Anda di Medan atau sekitarnya, tim kami bisa membantu menghitungnya. Lihat detail layanan{" "}
          <Link href="/jasa-pembuatan-website-medan">jasa pembuatan website di Medan</Link> atau langsung kirim kebutuhan Anda lewat WhatsApp.
        </p>
      </>
    ),
  },
  {
    slug: "cara-memilih-software-house",
    title: "Cara Memilih Software House atau Jasa Pembuatan Aplikasi: 9 Hal yang Perlu Dicek",
    seoTitle: "Cara Memilih Software House: 9 Hal yang Perlu Dicek",
    description:
      "Panduan praktis memilih software house: portofolio, kontrak, kepemilikan source code, keamanan, sampai dukungan setelah aplikasi jadi.",
    date: "2026-10-30",
    read: 5,
    category: "Aplikasi",
    related: "/software-house-medan",
    Body: () => (
      <>
        <p>
          Membuat aplikasi adalah investasi yang tidak kecil, dan memilih pihak yang salah bisa berarti waktu dan biaya yang terbuang. Berikut
          sembilan hal yang sebaiknya Anda cek sebelum menandatangani kontrak dengan software house atau jasa pembuatan aplikasi.
        </p>

        <h2>1. Portofolio yang mirip dengan kebutuhan Anda</h2>
        <p>
          Jangan hanya melihat jumlah proyek. Cari yang pernah membuat sistem sejenis. Kalau Anda rumah sakit, tanyakan pengalaman SIMRS dan
          bridging BPJS. Kalau Anda pemerintah daerah, tanyakan pengalaman dengan SPBE dan pengadaan.
        </p>

        <h2>2. Bisa dihubungi dan ditemui</h2>
        <p>
          Alamat kantor yang jelas, badan hukum, dan nomor yang aktif adalah tanda paling dasar. Untuk proyek besar, pertemuan tatap muka di
          awal sangat membantu menyamakan pemahaman.
        </p>

        <h2>3. Mereka bertanya lebih banyak dari yang Anda kira</h2>
        <p>
          Software house yang baik akan bertanya soal proses kerja, siapa penggunanya, dan apa yang sering bermasalah sekarang. Kalau langsung
          memberi harga tanpa bertanya, kemungkinan besar perkiraannya meleset.
        </p>

        <h2>4. Proposal tertulis yang rinci</h2>
        <p>Proposal sebaiknya memuat daftar fitur, jadwal per tahap, biaya per tahap, dan apa saja yang tidak termasuk.</p>

        <h2>5. Pengerjaan bertahap dengan demo rutin</h2>
        <p>
          Hindari proyek yang baru bisa Anda lihat setelah berbulan-bulan. Dengan demo rutin, kesalahan arah bisa diketahui lebih awal dan lebih
          murah diperbaiki.
        </p>

        <h2>6. Kepemilikan source code dan data</h2>
        <p>
          Tanyakan dengan jelas: apakah source code diserahkan? Di mana data disimpan? Bisakah sistem dipindahkan ke vendor lain di masa depan?
          Semua ini sebaiknya tertulis di kontrak.
        </p>

        <h2>7. Keamanan sejak awal</h2>
        <p>
          Aplikasi yang menyimpan data pribadi wajib dijaga keamanannya, apalagi sejak berlakunya UU No. 27 Tahun 2022 tentang Pelindungan Data
          Pribadi. Tanyakan bagaimana mereka mengatur hak akses, enkripsi, backup, dan pengujian keamanan sebelum rilis.
        </p>

        <h2>8. Dukungan setelah rilis</h2>
        <p>
          Aplikasi butuh perawatan: update keamanan, perbaikan bug, dan penyesuaian kecil. Pastikan ada masa garansi dan pilihan kontrak
          perawatan setelahnya.
        </p>

        <h2>9. Legalitas untuk proyek pemerintah</h2>
        <p>
          Untuk instansi, cek apakah penyedia terdaftar di E-Katalog LKPP dan sebagai Penyelenggara Sistem Elektronik (PSE). Ini memudahkan
          proses pengadaan dan administrasi.
        </p>

        <h2>Ringkasnya</h2>
        <p>
          Pilih tim yang paham bidang Anda, transparan soal biaya dan kepemilikan, dan tetap ada setelah aplikasi jadi. Kalau Anda ingin
          berdiskusi, lihat profil <Link href="/software-house-medan">software house kami di Medan</Link> atau{" "}
          <Link href="/jasa-pembuatan-aplikasi-medan">layanan pembuatan aplikasi</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "rekam-medis-elektronik-satusehat",
    title: "Rekam Medis Elektronik dan SATUSEHAT: Yang Perlu Disiapkan Rumah Sakit dan Klinik",
    seoTitle: "Rekam Medis Elektronik & SATUSEHAT: Panduan RS dan Klinik",
    description:
      "Penjelasan singkat kewajiban rekam medis elektronik (RME) menurut Permenkes 24/2022, integrasi SATUSEHAT, dan langkah praktis memilih SIMRS.",
    date: "2026-12-08",
    read: 6,
    category: "Kesehatan",
    related: "/services/simrs",
    Body: () => (
      <>
        <p>
          Sejak terbitnya Peraturan Menteri Kesehatan Nomor 24 Tahun 2022 tentang Rekam Medis, fasilitas pelayanan kesehatan di Indonesia wajib
          menyelenggarakan rekam medis secara elektronik. Batas waktu penerapannya adalah 31 Desember 2023. Artikel ini merangkum apa artinya
          bagi rumah sakit dan klinik, serta apa yang perlu disiapkan.
        </p>

        <h2>Apa itu rekam medis elektronik (RME)?</h2>
        <p>
          RME adalah catatan riwayat pasien, mulai dari identitas, pemeriksaan, diagnosis, pengobatan, sampai tindakan, yang disimpan dalam
          sistem elektronik, bukan di kertas. Dengan RME, dokter bisa melihat riwayat pasien dengan cepat dan data lebih aman dari risiko hilang
          atau rusak.
        </p>

        <h2>Apa hubungannya dengan SATUSEHAT?</h2>
        <p>
          SATUSEHAT adalah platform data kesehatan milik Kementerian Kesehatan. Sistem RME di rumah sakit dan klinik perlu terhubung dengan
          SATUSEHAT agar data layanan kesehatan bisa terkirim dan saling terhubung secara nasional. Karena itu, saat memilih SIMRS atau aplikasi
          RME, pastikan penyedianya sudah terdaftar dan terverifikasi di platform SATUSEHAT.
        </p>

        <h2>Modul yang umumnya dibutuhkan</h2>
        <ul>
          <li>Pendaftaran dan antrean, termasuk pendaftaran online</li>
          <li>Rekam medis rawat jalan, rawat inap, dan IGD</li>
          <li>Farmasi, laboratorium, dan radiologi</li>
          <li>Kasir dan billing</li>
          <li>
            Bridging BPJS Kesehatan (V-Claim) untuk klaim dan rujukan; lihat <a href={`${SIMRS.url}/bridging-bpjs`}>cara kerja bridging BPJS di SIMRS</a>
          </li>
          <li>
            Pengiriman data ke SATUSEHAT; lihat <a href={`${SIMRS.url}/satusehat`}>integrasi SATUSEHAT otomatis</a>
          </li>
          <li>Laporan manajemen untuk direksi</li>
        </ul>

        <h2>Langkah praktis sebelum memilih SIMRS</h2>
        <ol>
          <li>
            <strong>Petakan alur pelayanan</strong> dari pasien datang sampai pulang. Di titik mana yang paling sering terjadi antrean atau
            salah input?
          </li>
          <li>
            <strong>Tentukan prioritas modul.</strong> Banyak fasilitas memulai dari pendaftaran, rekam medis, dan bridging BPJS, lalu menambah
            modul lain bertahap.
          </li>
          <li>
            <strong>Siapkan infrastruktur:</strong> komputer di tiap unit, jaringan yang stabil, dan rencana cadangan saat listrik atau internet
            terganggu.
          </li>
          <li>
            <strong>Rencanakan migrasi data lama</strong> agar riwayat pasien tidak terputus.
          </li>
          <li>
            <strong>Latih petugas</strong> sebelum sistem dipakai penuh. Sistem sebaik apa pun tidak berguna kalau penggunanya kesulitan.
          </li>
        </ol>

        <h2>Keamanan data pasien</h2>
        <p>
          Data kesehatan termasuk data pribadi yang bersifat spesifik menurut UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi. Sistem RME
          harus membatasi akses sesuai peran, mencatat siapa yang membuka data (audit log), mengenkripsi data, dan memiliki backup yang teruji.
        </p>

        <h2>Bagaimana kami membantu</h2>
        <p>
          PT Dania Multi Prima terverifikasi sebagai penyedia sistem RME di platform SATUSEHAT, dan SIMRS kami dipakai di RSUD Drs. H. Amri
          Tambunan lengkap dengan bridging BPJS V-Claim. Lihat detailnya di halaman <Link href="/services/simrs">SIMRS & Rekam Medis Elektronik</Link>.
        </p>
        <p>
          Ingin mencoba langsung? Produk kami, <a href={SIMRS.url}>SIMRS DMP</a>, memiliki situs sendiri berisi daftar{" "}
          <a href={`${SIMRS.url}/fitur`}>224 menu fitur SIMRS</a> dan akun demo gratis. Untuk pemahaman dasar, baca juga{" "}
          <a href={`${SIMRS.url}/artikel/apa-itu-simrs`}>apa itu SIMRS</a> dan{" "}
          <a href={`${SIMRS.url}/artikel/rekam-medis-elektronik-permenkes-24-2022`}>penjelasan lengkap RME menurut Permenkes 24/2022</a>.
        </p>
        <p className="text-[14px] text-ink-400">
          Catatan: artikel ini adalah ringkasan umum, bukan nasihat hukum. Rujuk teks resmi Permenkes 24/2022 dan panduan Kemenkes untuk detail
          ketentuannya.
        </p>
      </>
    ),
  },
  {
    slug: "chatbot-whatsapp-ai-untuk-bisnis",
    title: "Chatbot WhatsApp AI untuk Bisnis dan Instansi: Cara Kerja dan Hal yang Perlu Diperhatikan",
    seoTitle: "Chatbot WhatsApp AI untuk Bisnis: Cara Kerja & Tips",
    description:
      "Bagaimana chatbot WhatsApp berbasis AI bekerja, kapan ia berguna, apa itu RAG, dan hal yang perlu diperhatikan soal akurasi dan keamanan data.",
    date: "2026-10-30",
    read: 5,
    category: "AI",
    related: "/services/konsultan-ai",
    Body: () => (
      <>
        <p>
          Hampir semua pelanggan dan warga di Indonesia memakai WhatsApp. Tidak heran banyak usaha dan instansi kewalahan menjawab pesan yang masuk.
          Chatbot berbasis AI bisa membantu, asal diterapkan dengan benar.
        </p>

        <h2>Apa bedanya dengan chatbot biasa?</h2>
        <p>
          Chatbot lama bekerja dengan menu: ketik 1 untuk ini, ketik 2 untuk itu. Chatbot AI bisa memahami pertanyaan yang ditulis bebas, misalnya
          &ldquo;Sabtu buka nggak untuk urus KTP?&rdquo;, lalu menjawab dengan bahasa yang wajar.
        </p>

        <h2>Kenapa jawabannya harus dari data Anda sendiri</h2>
        <p>
          Model AI umum bisa saja menjawab dengan yakin padahal salah. Untuk layanan pelanggan, ini berbahaya. Solusinya adalah teknik yang disebut{" "}
          <strong>RAG (Retrieval-Augmented Generation)</strong>: sebelum menjawab, sistem mencari dulu informasi di dokumen resmi Anda, seperti
          SOP, daftar harga, atau peraturan, lalu AI menyusun jawaban berdasarkan informasi itu. Kalau informasinya tidak ada, chatbot sebaiknya
          mengaku tidak tahu dan meneruskan ke petugas.
        </p>

        <h2>Kapan chatbot AI paling berguna</h2>
        <ul>
          <li>Pertanyaan yang sering berulang: jam buka, syarat, harga, status pesanan</li>
          <li>Layanan di luar jam kerja</li>
          <li>Menyaring pesan sebelum diteruskan ke admin yang tepat</li>
          <li>Mencatat pesanan atau janji temu</li>
        </ul>

        <h2>Hal yang perlu diperhatikan</h2>
        <h3>Gunakan jalur resmi WhatsApp</h3>
        <p>
          Untuk chatbot bisnis, gunakan WhatsApp Business Platform (API resmi dari Meta), bukan aplikasi tidak resmi yang berisiko nomor Anda
          diblokir.
        </p>
        <h3>Selalu sediakan jalan ke manusia</h3>
        <p>Pengguna harus bisa meminta bicara dengan petugas kapan saja, terutama untuk keluhan.</p>
        <h3>Jaga data pribadi</h3>
        <p>
          Percakapan sering berisi nama, nomor, bahkan data sensitif. Sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, data ini perlu
          dikelola dengan dasar yang jelas, akses terbatas, dan tidak dipakai untuk keperluan lain tanpa izin.
        </p>
        <h3>Pantau dan perbaiki</h3>
        <p>
          Lihat pertanyaan mana yang belum bisa dijawab, lalu lengkapi basis pengetahuannya. Chatbot yang baik makin pintar karena dirawat, bukan
          dibiarkan.
        </p>

        <h2>Contoh penerapan</h2>
        <p>
          Kami membangun Jare-AI, chatbot WhatsApp berbasis Gemini dan RAG untuk layanan publik Kementerian Komunikasi & Digital, yang menjawab
          pertanyaan masyarakat 24 jam memakai data resmi. Pelajari lebih lanjut di halaman <Link href="/services/konsultan-ai">konsultan AI</Link>.
        </p>
      </>
    ),
  },
];

export const POSTS = [...POSTS_1, ...POSTS_2];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

// Artikel yang relevan dengan sebuah halaman layanan
export const postsFor = (href) => POSTS.filter((p) => p.related === href);
