# Aturan proyek dania.id

Situs PT Dania Multi Prima (Next.js App Router, paket `dmp-website`). Domain utama `https://dania.id`, pindah dari dmp.bio pada 23 Desember 2026.

## Peta kode

- `app/lib/site.js`: identitas, harga "mulai dari", akhiran judul, `pageMeta()`, schema Organization
- `app/lib/content.js`: angka, sertifikat, layanan ringkas, proyek, testimoni, tim, penulis
- `app/lib/service-pages.js`: isi halaman `/services/[slug]`
- `app/lib/medan-pages.js`: isi 5 halaman jasa Medan
- `app/lib/case-studies.js`: isi halaman `/portfolio/[id]`
- `app/lib/kota-khusus.js`: isi khusus halaman kota (kosong = templat umum)
- `app/lib/regions.js` dan `regions-data.json`: 38 provinsi, 514 kabupaten/kota
- `app/lib/wilayah-index.js`: pengaturan indeks halaman kota
- `app/artikel/posts.js` dan `posts-2.js`: artikel
- `app/sitemap.js`: tanggal per halaman
- `app/ui/`: komponen. Pakai yang sudah ada, jangan menambah pustaka tampilan baru

## Tampilan

- Gaya situs tetap pixel art yang terang dan mudah dibaca. Jangan diganti ke gaya lain.

## Fakta

- Sumber fakta hanya kode di repo ini dan `panduan-seo/JAWABAN-PEMILIK.md` (folder panduan tidak di-commit).
- Jangan mengarang angka, klien, testimoni, harga, sertifikat, tanggal, atau janji waktu balas.
- Kolom yang belum ada datanya dibiarkan kosong. Komponen harus menyembunyikan bagian itu.
- Klaim SATUSEHAT: tulis "terdaftar" atau "siap terhubung". Jangan menulis "terverifikasi", "resmi Kemenkes", atau "data terkirim".
- Kantor pusat ada di Diski, Sunggal, Deli Serdang. Tulis "Medan dan sekitarnya", bukan "kantor kami di Medan".

## Gaya tulisan

- Bahasa Indonesia yang wajar, sapaan "Anda". Kalimat pendek, satu gagasan per kalimat.
- Jawab pertanyaan utama di paragraf pertama, baru rinciannya.
- Hindari kata promosi kosong seperti "terbaik", "nomor 1", "solusi inovatif", dan "terpercaya".
- Istilah teknis dijelaskan sekali saat pertama muncul.
- Peraturan dan angka pihak luar harus punya tautan ke sumber resmi yang benar-benar dibuka.

## SEO

- Judul maksimal 60 karakter tanpa akhiran merek. `pageMeta()` membuang akhiran kalau totalnya lebih dari 65.
- Deskripsi maksimal 155 karakter. Satu H1 per halaman, memuat nama jasa yang dicari orang.
- Halaman baru: minimal 2 tautan masuk dari isi halaman lain dan 3 tautan keluar.
- Setiap perubahan isi yang nyata disertai perubahan `updated`. Perubahan kecil atau tampilan tidak.
- Alamat tidak pernah diubah. Kalau terpaksa, tanya pemilik dan siapkan pengalihan 301.
- Jangan menghapus aturan pengalihan dmp.bio di `next.config.mjs`.
- Jangan memasang schema rating, bintang, atau jumlah ulasan.
- Jangan menghapus `public/847ff53c1bc6c9a6c36070048d80a1ff.txt` (kunci IndexNow).

## Build statis (Cloudflare)

- Setiap `opengraph-image.js` baru wajib punya `export const dynamic = "force-static";`, agar gambarnya ikut dibuat sebagai berkas statis oleh `npm run build:statis`.
- Setiap perubahan `headers()` atau `redirects()` di `next.config.mjs` harus disalin ke `cloudflare/_headers` atau `cloudflare/_redirects`. Build statis tidak memakai keduanya dari `next.config.mjs`.

## Git

- Repo ini terbuka untuk umum di GitHub. Jangan commit folder `panduan-seo/`, kunci rahasia, harga internal, atau data klien yang belum diizinkan tayang.
- Jangan push, merge, atau deploy tanpa persetujuan pemilik.
