import Link from "next/link";
import JsonLd from "@/ui/JsonLd";
import { PageHero, Section } from "@/ui/blocks";
import { LEGAL } from "@/lib/content";
import { SITE, fullAddress, pageMeta } from "@/lib/site";

// Kebijakan privasi standar perusahaan IT, disesuaikan dengan cara kerja situs yang sebenarnya
// (lihat layout.js, ContactForm.js, next.config.mjs). Bila cara kerja berubah, perbarui halaman ini dan tanggalnya.
const UPDATED = "2026-12-21";
const GA_ON = Boolean(process.env.NEXT_PUBLIC_GA_ID);
const DOMAIN = SITE.url.replace("https://", "");

export const metadata = pageMeta({
  title: "Kebijakan Privasi",
  description: "Kebijakan privasi PT Dania Multi Prima: data apa yang kami proses, untuk apa, berapa lama disimpan, dan hak Anda sebagai subjek data menurut UU PDP.",
  path: "/kebijakan-privasi",
  defaultImage: true,
});

const fmt = (d) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

const ld = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Kebijakan Privasi PT Dania Multi Prima",
  url: `${SITE.url}/kebijakan-privasi`,
  dateModified: UPDATED,
  publisher: { "@id": `${SITE.url}/#organization` },
  inLanguage: "id-ID",
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        crumbs={[{ name: "Kebijakan Privasi", href: "/kebijakan-privasi" }]}
        title="Kebijakan privasi"
        lead={`Cara ${SITE.name} mengumpulkan, memakai, menyimpan, dan melindungi data pribadi Anda.`}
      >
        <p className="mt-6 font-pixel text-[11px] uppercase tracking-wider text-ink-500">
          Terakhir diperbarui <time dateTime={UPDATED}>{fmt(UPDATED)}</time>
        </p>
      </PageHero>
      <Section tone="white" narrow>
        <div className="prose-px">
          <h2>1. Tentang kebijakan ini</h2>
          <p>
            Kebijakan ini menjelaskan cara <Link href="/about">{SITE.name}</Link> (&ldquo;DMP&rdquo;, &ldquo;kami&rdquo;) memproses data pribadi pengunjung situs {DOMAIN},
            calon klien yang menghubungi kami, serta klien dan mitra kami. Kebijakan ini disusun dengan mengacu pada Undang-Undang Nomor 27 Tahun
            2022 tentang Pelindungan Data Pribadi (&ldquo;UU PDP&rdquo;) dan peraturan pelaksananya.
          </p>
          <p>
            DMP terdaftar sebagai Penyelenggara Sistem Elektronik (PSE) lingkup privat di Kementerian Komunikasi dan Digital dengan nomor{" "}
            {LEGAL.pse}
            {LEGAL.nib ? `, dengan Nomor Induk Berusaha (NIB) ${LEGAL.nib}` : ""}. Untuk data yang dijelaskan di sini, DMP bertindak sebagai
            pengendali data pribadi.
          </p>

          <h2>2. Data yang kami kumpulkan</h2>
          <p>
            <strong>a. Data yang Anda berikan.</strong> Saat Anda menghubungi kami lewat WhatsApp, telepon, email, media sosial, atau formulir
            kontak, kami menerima data yang Anda sampaikan, seperti nama, jabatan, nama instansi atau perusahaan, nomor telepon, alamat email, dan
            isi pesan beserta lampirannya.
          </p>
          <p>
            <strong>b. Data kerja sama.</strong> Bila Anda menjadi klien atau mitra, kami juga memproses data yang dibutuhkan untuk perjanjian,
            penagihan, dan perpajakan, seperti nama penanggung jawab, alamat penagihan, NPWP, serta data rekening untuk pembayaran.
          </p>
          <p>
            <strong>c. Data teknis.</strong> Saat Anda membuka situs, server mencatat data teknis seperti alamat IP, jenis perambut dan perangkat,
            halaman yang dibuka, rujukan, dan waktu akses. Situs ini di-hosting di Vercel dan dilayani melalui jaringan Cloudflare; keduanya
            memproses data teknis tersebut untuk mengirimkan halaman dan melindungi situs dari serangan.
          </p>
          <p>
            <strong>d. Formulir kontak.</strong> Formulir di halaman <Link href="/contacts">Kontak</Link> tidak mengirim data ke server kami. Isinya
            disusun di perambut Anda lalu dibuka di aplikasi WhatsApp atau email Anda, dan baru sampai ke kami setelah Anda menekan kirim di
            aplikasi tersebut.
          </p>

          <h2>3. Cookie dan analitik</h2>
          {GA_ON ? (
            <p>
              Kami memakai Google Analytics 4 untuk memahami cara situs dipakai, misalnya halaman yang paling sering dibuka dan jumlah klik pada
              tombol WhatsApp, telepon, atau email. Google Analytics memakai cookie dan menyajikan data dalam bentuk statistik. Kami tidak memakai
              cookie iklan. Anda dapat menolak atau menghapus cookie lewat pengaturan perambut, atau memasang pengaya penolakan Google Analytics.
            </p>
          ) : (
            <p>
              Saat ini situs tidak memakai cookie analitik maupun cookie iklan. Bila kelak kami memakai layanan analitik, kebijakan ini akan
              diperbarui lebih dulu.
            </p>
          )}

          <h2>4. Tujuan dan dasar pemrosesan</h2>
          <ul>
            <li>
              <strong>Menanggapi permintaan Anda</strong>, seperti menjawab pertanyaan, menjadwalkan konsultasi, dan menyusun proposal atau
              penawaran. Dasar: persetujuan Anda dan langkah sebelum perjanjian.
            </li>
            <li>
              <strong>Menjalankan perjanjian</strong>, termasuk koordinasi proyek, serah terima, dukungan teknis, penagihan, dan garansi. Dasar:
              pemenuhan perjanjian.
            </li>
            <li>
              <strong>Memenuhi kewajiban hukum</strong>, seperti pencatatan keuangan, perpajakan, dan permintaan resmi instansi berwenang. Dasar:
              kewajiban hukum.
            </li>
            <li>
              <strong>Menjaga keamanan dan memperbaiki layanan</strong>, termasuk mencegah penyalahgunaan situs{GA_ON ? " dan menganalisis statistik pemakaian" : ""}.
              Dasar: kepentingan yang sah.
            </li>
          </ul>
          <p>
            Kami tidak menjual data pribadi dan tidak memakainya untuk iklan pihak ketiga. Kami tidak mengirim penawaran atau informasi promosi
            tanpa persetujuan Anda, dan Anda dapat meminta berhenti kapan saja.
          </p>

          <h2>5. Pembagian data</h2>
          <p>Data hanya dibagikan sejauh diperlukan kepada:</p>
          <ul>
            <li>
              penyedia layanan yang membantu kami bekerja, seperti hosting, jaringan pengiriman konten, email, WhatsApp, penyimpanan awan,
              {GA_ON ? " Google Analytics," : ""} dan layanan pembayaran;
            </li>
            <li>konsultan profesional kami, seperti akuntan, auditor, dan penasihat hukum, yang terikat kewajiban kerahasiaan;</li>
            <li>instansi pemerintah atau aparat penegak hukum, bila diwajibkan oleh peraturan perundang-undangan.</li>
          </ul>
          <p>
            Sebagian penyedia layanan tersebut dapat menyimpan atau memproses data di luar wilayah Indonesia. Dalam hal itu, kami memilih penyedia
            yang menerapkan pelindungan data yang memadai sesuai ketentuan UU PDP.
          </p>

          <h2>6. Data dalam proyek klien</h2>
          <p>
            Saat membangun, memasang, atau merawat sistem milik klien, kami dapat mengakses data yang dikelola klien, misalnya data pasien, pegawai,
            siswa, atau warga. Untuk data tersebut, klien adalah pengendali data dan DMP bertindak sebagai prosesor data. Kami hanya memproses data
            itu sesuai perjanjian dan instruksi klien, menjaga kerahasiaannya, membatasi akses pada anggota tim yang bertugas, dan mengembalikan atau
            menghapusnya setelah pekerjaan selesai, kecuali perjanjian atau peraturan menentukan lain.
          </p>

          <h2>7. Penyimpanan data</h2>
          <p>
            Data komunikasi dan data calon klien disimpan selama diperlukan untuk menindaklanjuti permintaan Anda. Data kerja sama disimpan selama
            perjanjian berjalan dan sesudahnya selama diwajibkan peraturan, termasuk kewajiban menyimpan dokumen pembukuan dan perpajakan. Setelah
            tidak diperlukan, data dihapus atau dianonimkan.
          </p>

          <h2>8. Keamanan</h2>
          <p>
            Kami menerapkan langkah teknis dan organisasi yang wajar untuk melindungi data, antara lain koneksi terenkripsi (HTTPS), pembatasan
            akses berdasarkan kebutuhan kerja, autentikasi akun, dan kewajiban kerahasiaan bagi tim kami. Tidak ada sistem yang sepenuhnya bebas
            risiko. Bila terjadi kegagalan pelindungan data pribadi, kami akan memberi tahu pihak yang terdampak dan instansi berwenang dalam waktu
            paling lambat 3 x 24 jam sesuai UU PDP.
          </p>

          <h2>9. Hak Anda</h2>
          <p>Sesuai UU PDP, Anda berhak antara lain untuk:</p>
          <ul>
            <li>mendapatkan informasi tentang tujuan dan cara pemrosesan data pribadi Anda;</li>
            <li>mengakses dan memperoleh salinan data pribadi Anda;</li>
            <li>memperbaiki data yang tidak akurat atau tidak lengkap;</li>
            <li>meminta penghapusan atau pemusnahan data, serta mengakhiri pemrosesan;</li>
            <li>menarik kembali persetujuan yang pernah Anda berikan;</li>
            <li>mengajukan keberatan atas pemrosesan tertentu;</li>
            <li>menunda atau membatasi pemrosesan sesuai ketentuan yang berlaku.</li>
          </ul>
          <p>
            Ajukan permintaan ke <a href={`mailto:${SITE.email}`}>{SITE.email}</a> atau WhatsApp {SITE.phoneDisplay}. Kami dapat meminta informasi
            tambahan untuk memastikan permintaan berasal dari Anda, dan akan menanggapinya dalam jangka waktu yang ditetapkan UU PDP. Sebagian hak
            dapat dibatasi bila data masih wajib kami simpan menurut hukum.
          </p>

          <h2>10. Anak di bawah umur</h2>
          <p>
            Situs dan layanan kami ditujukan untuk instansi dan pelaku usaha, bukan untuk anak. Kami tidak dengan sengaja mengumpulkan data pribadi
            anak. Bila Anda mengetahui ada data anak yang terkirim kepada kami, hubungi kami agar data tersebut dihapus.
          </p>

          <h2>11. Tautan ke situs lain</h2>
          <p>
            Situs ini memuat tautan ke situs pihak lain, seperti situs produk SIMRS DMP, E-Katalog, dan media sosial. Kebijakan privasi situs
            tersebut diatur oleh pengelolanya masing-masing.
          </p>

          <h2>12. Perubahan kebijakan</h2>
          <p>
            Kebijakan ini dapat diperbarui bila cara kerja kami atau peraturan berubah. Versi terbaru selalu tersedia di halaman ini, dengan tanggal
            pembaruan di bagian atas. Lihat juga <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>.
          </p>

          <h2>13. Kontak</h2>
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
