import Link from "next/link";
import JsonLd from "@/ui/JsonLd";
import { PageHero, Section } from "@/ui/blocks";
import { SITE, HARGA_MULAI_LABEL, fullAddress, pageMeta } from "@/lib/site";

// Syarat & ketentuan standar perusahaan IT. Ketentuan proyek yang spesifik (termin, garansi, jumlah revisi)
// sengaja merujuk ke proposal/perjanjian, karena tiap proyek berbeda.
const UPDATED = "2026-12-21";
const DOMAIN = SITE.url.replace("https://", "");

export const metadata = pageMeta({
  title: "Syarat & Ketentuan",
  description: "Syarat dan ketentuan penggunaan situs serta layanan PT Dania Multi Prima: ruang lingkup, pembayaran, hak cipta, dan penyelesaian sengketa.",
  path: "/syarat-ketentuan",
  defaultImage: true,
});

const fmt = (d) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

const ld = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Syarat & Ketentuan PT Dania Multi Prima",
  url: `${SITE.url}/syarat-ketentuan`,
  dateModified: UPDATED,
  publisher: { "@id": `${SITE.url}/#organization` },
  inLanguage: "id-ID",
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        crumbs={[{ name: "Syarat & Ketentuan", href: "/syarat-ketentuan" }]}
        title="Syarat & ketentuan"
        lead={`Ketentuan penggunaan situs ${DOMAIN} dan ketentuan umum layanan ${SITE.name}.`}
      >
        <p className="mt-6 font-pixel text-[11px] uppercase tracking-wider text-ink-500">
          Terakhir diperbarui <time dateTime={UPDATED}>{fmt(UPDATED)}</time>
        </p>
      </PageHero>
      <Section tone="white" narrow>
        <div className="prose-px">
          <h2>1. Ketentuan umum</h2>
          <p>
            Syarat dan ketentuan ini berlaku bagi setiap orang yang memakai situs {DOMAIN} (&ldquo;Situs&rdquo;) dan bagi setiap pihak yang
            memakai layanan <Link href="/about">{SITE.name}</Link> (&ldquo;DMP&rdquo;, &ldquo;kami&rdquo;). Dengan memakai Situs atau layanan kami, Anda dianggap telah
            membaca dan menyetujui ketentuan ini.
          </p>
          <p>
            Untuk setiap proyek, ketentuan yang tertulis dalam proposal, penawaran resmi, surat pesanan, atau perjanjian yang ditandatangani kedua
            pihak (&ldquo;Perjanjian&rdquo;) didahulukan bila berbeda dengan ketentuan di halaman ini. Untuk pengadaan pemerintah, termasuk melalui
            E-Katalog, ketentuan kontrak pengadaan yang berlaku didahulukan.
          </p>

          <h2>2. Penggunaan situs</h2>
          <p>
            Isi Situs, termasuk deskripsi layanan, artikel, contoh tampilan, dan studi kasus, bersifat informasi umum. Isi tersebut bukan penawaran
            yang mengikat dan bukan nasihat hukum, medis, atau keuangan. Kami berusaha menjaga informasi tetap akurat dan terbaru, tetapi tidak
            menjamin seluruh isi bebas dari kekeliruan.
          </p>
          <p>Saat memakai Situs, Anda tidak diperkenankan:</p>
          <ul>
            <li>mencoba mengakses, menguji, atau mengganggu sistem Situs tanpa izin tertulis;</li>
            <li>menyalin isi Situs secara otomatis dalam jumlah besar untuk diterbitkan ulang;</li>
            <li>mengirim spam, penipuan, atau konten yang melanggar hukum melalui saluran kontak kami;</li>
            <li>mengaku sebagai DMP atau memakai nama dan identitas DMP tanpa izin.</li>
          </ul>

          <h2>3. Penawaran dan harga</h2>
          <p>
            Harga &ldquo;mulai dari&rdquo; yang tercantum di Situs (saat ini mulai dari {HARGA_MULAI_LABEL}) adalah harga awal untuk lingkup
            pekerjaan paling sederhana. Harga final ditentukan oleh ruang lingkup, fitur, jadwal, dan kebutuhan teknis, dan hanya berlaku setelah
            tertulis dalam proposal atau penawaran resmi.
          </p>
          <p>
            Kecuali disebutkan lain dalam penawaran, harga belum mencakup biaya pihak ketiga seperti domain, hosting atau server, lisensi perangkat
            lunak, biaya layanan API (misalnya WhatsApp Business API, layanan AI, atau payment gateway), perangkat keras, dan biaya perjalanan ke
            luar wilayah layanan. Pajak dikenakan sesuai ketentuan perpajakan yang berlaku. Penawaran berlaku selama masa berlaku yang tercantum di
            dalamnya.
          </p>

          <h2>4. Pembayaran</h2>
          <p>
            Pembayaran dilakukan sesuai termin yang disepakati dalam Perjanjian, misalnya uang muka sebelum pekerjaan dimulai, pembayaran per tahap,
            dan pelunasan saat serah terima. Pembayaran yang sah hanya ke rekening yang tercantum di invoice resmi DMP. Bila ragu, konfirmasi
            lebih dulu lewat kontak resmi di halaman ini.
          </p>
          <p>
            Bila pembayaran terlambat dari jadwal yang disepakati, DMP berhak menunda pekerjaan atau penyerahan hasil sampai pembayaran diterima,
            dan jadwal proyek menyesuaikan.
          </p>

          <h2>5. Pelaksanaan proyek</h2>
          <ul>
            <li>
              <strong>Kewajiban klien.</strong> Klien menyediakan materi, data, akses sistem, dan keputusan yang dibutuhkan tepat waktu. Keterlambatan
              dari pihak klien dapat menggeser jadwal.
            </li>
            <li>
              <strong>Revisi.</strong> Jumlah dan cakupan revisi mengikuti yang tertulis dalam proposal.
            </li>
            <li>
              <strong>Perubahan ruang lingkup.</strong> Permintaan di luar ruang lingkup yang disepakati diperlakukan sebagai pekerjaan tambahan,
              dengan dampak biaya dan waktu yang dijelaskan dan disetujui tertulis lebih dulu.
            </li>
            <li>
              <strong>Uji coba dan serah terima.</strong> Hasil pekerjaan diuji bersama klien sebelum serah terima. Pekerjaan dianggap diterima
              setelah berita acara serah terima ditandatangani, atau bila tidak ada keberatan tertulis dalam jangka waktu yang disepakati.
            </li>
          </ul>

          <h2>6. Garansi dan dukungan</h2>
          <p>
            Setelah serah terima, DMP memberikan garansi perbaikan atas kesalahan (bug) pada pekerjaan yang kami buat, dengan lama dan cakupan
            sesuai yang tercantum dalam proposal. Garansi tidak mencakup kerusakan akibat perubahan oleh pihak lain, penyalahgunaan, gangguan
            layanan pihak ketiga, serangan siber di luar lingkup pekerjaan kami, atau permintaan fitur baru. Dukungan setelah masa garansi tersedia
            melalui kontrak perawatan terpisah.
          </p>

          <h2>7. Hak kekayaan intelektual</h2>
          <p>
            Untuk proyek pengembangan custom, kode sumber dan hasil pekerjaan diserahkan kepada klien sesuai kesepakatan dalam Perjanjian, setelah
            seluruh pembayaran dilunasi. Komponen umum, pustaka, dan alat bantu yang sudah dimiliki atau dikembangkan DMP sebelumnya, serta produk
            DMP seperti SIMRS DMP, tetap menjadi milik DMP; klien mendapat hak pakai sesuai Perjanjian. Perangkat lunak sumber terbuka dan
            perangkat lunak pihak ketiga tunduk pada lisensinya masing-masing.
          </p>
          <p>
            Teks, desain, ilustrasi, dan kode Situs ini milik DMP. Anda boleh mengutip sebagian isinya untuk keperluan nonkomersial dengan
            menyebut sumber dan menautkan ke halaman aslinya. Nama, merek, dan logo klien yang ditampilkan di portofolio adalah milik pemiliknya
            masing-masing.
          </p>

          <h2>8. Kerahasiaan dan data</h2>
          <p>
            Kedua pihak wajib menjaga kerahasiaan informasi yang diterima selama kerja sama, termasuk data, dokumen, dan akses sistem, dan hanya
            memakainya untuk keperluan proyek. Kewajiban ini tetap berlaku setelah kerja sama berakhir. Pemrosesan data pribadi mengikuti{" "}
            <Link href="/kebijakan-privasi">Kebijakan Privasi</Link> dan Perjanjian.
          </p>

          <h2>9. Portofolio</h2>
          <p>
            DMP dapat mencantumkan nama, logo, dan gambaran umum proyek sebagai portofolio, tanpa membuka informasi rahasia. Klien yang tidak
            menghendakinya dapat menyampaikan keberatan tertulis, dan kami akan menghapusnya.
          </p>

          <h2>10. Batasan tanggung jawab</h2>
          <p>
            Sepanjang diizinkan oleh hukum, DMP tidak bertanggung jawab atas kerugian tidak langsung, kehilangan keuntungan, atau kehilangan data
            yang timbul dari pemakaian Situs atau layanan, termasuk akibat gangguan layanan pihak ketiga. Kecuali diatur lain dalam Perjanjian,
            tanggung jawab DMP dalam suatu proyek paling banyak sebesar nilai pekerjaan yang telah dibayar untuk proyek tersebut.
          </p>

          <h2>11. Keadaan kahar</h2>
          <p>
            Para pihak tidak bertanggung jawab atas keterlambatan atau kegagalan yang disebabkan keadaan di luar kendali yang wajar, seperti
            bencana alam, wabah, kerusuhan, kebijakan pemerintah, atau gangguan listrik dan jaringan berskala luas. Pihak yang terdampak wajib
            memberi tahu pihak lainnya sesegera mungkin, dan jadwal disesuaikan bersama.
          </p>

          <h2>12. Pengakhiran</h2>
          <p>
            Kerja sama dapat diakhiri sesuai ketentuan dalam Perjanjian. Bila diakhiri sebelum selesai, klien membayar pekerjaan yang sudah
            dikerjakan sampai tanggal pengakhiran, dan DMP menyerahkan hasil pekerjaan yang sudah dibayar.
          </p>

          <h2>13. Hukum yang berlaku dan sengketa</h2>
          <p>
            Ketentuan ini tunduk pada hukum Republik Indonesia. Perselisihan diselesaikan lebih dulu secara musyawarah. Bila dalam 30 hari tidak
            tercapai kesepakatan, perselisihan diselesaikan melalui pengadilan negeri yang wilayah hukumnya meliputi kantor pusat DMP, kecuali
            Perjanjian menentukan lain.
          </p>

          <h2>14. Perubahan ketentuan</h2>
          <p>
            Kami dapat mengubah ketentuan ini sewaktu-waktu. Versi yang berlaku adalah yang tercantum di halaman ini. Perubahan tidak mengubah
            Perjanjian yang sudah ditandatangani.
          </p>

          <h2>15. Kontak</h2>
          <p>
            {SITE.name}
            <br />
            {fullAddress}
            <br />
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            Telepon/WhatsApp: {SITE.phoneDisplay}
          </p>
        </div>
      </Section>
    </>
  );
}
