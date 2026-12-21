// Membaca ekspor CSV "Halaman" dari Google Search Console dan menyimpan daftar halaman /wilayah/
// yang pernah mendapat klik ke app/lib/wilayah-diklik.json. Halaman di daftar itu tidak akan di-noindex.
//
// Cara ekspor: Search Console › Performa › Hasil penelusuran › rentang 12 bulan › tambah filter
// "Halaman: URL berisi /wilayah/" › tab Halaman › Ekspor › Unduh CSV. File ZIP-nya berisi "Halaman.csv"
// (atau "Pages.csv" bila Search Console berbahasa Inggris). Lalu jalankan:
//     npm run wilayah:diklik -- "C:/Users/.../Halaman.csv"
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const file = process.argv[2];
if (!file) {
  console.error('Pakai: npm run wilayah:diklik -- "path/ke/Halaman.csv"');
  process.exit(1);
}

// Parser CSV sederhana yang memahami tanda kutip dan koma di dalam kutipan
function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (cell += '"'), i++;
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push(cell), (cell = "");
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell), rows.push(row), (row = []), (cell = "");
    } else cell += c;
  }
  if (cell || row.length) row.push(cell), rows.push(row);
  return rows.filter((r) => r.some((x) => x.trim()));
}

const rows = parseCsv((await readFile(file, "utf8")).replace(/^\uFEFF/, ""));
const head = rows[0].map((h) => h.trim().toLowerCase());
const iUrl = head.findIndex((h) => /halaman|page|url/.test(h));
const iClick = head.findIndex((h) => /^klik$|^clicks$/.test(h));
if (iUrl < 0 || iClick < 0) {
  console.error(`Kolom tidak dikenali: ${rows[0].join(", ")}. Pastikan ini ekspor tab "Halaman" dari Search Console.`);
  process.exit(1);
}

const paths = new Set();
let total = 0;
for (const r of rows.slice(1)) {
  const clicks = Number(String(r[iClick]).replace(/[^\d]/g, "")) || 0;
  let p;
  try {
    p = decodeURI(new URL(r[iUrl].trim()).pathname).replace(/\/$/, "");
  } catch {
    continue;
  }
  if (!p.startsWith("/wilayah/")) continue;
  total++;
  if (clicks > 0) paths.add(p);
}

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "app", "lib", "wilayah-diklik.json");
const data = {
  keterangan:
    "Halaman /wilayah yang pernah mendapat klik di Google Search Console (12 bulan). Diisi lewat: npm run wilayah:diklik -- <file CSV ekspor Search Console>. Halaman di sini tidak akan pernah di-noindex.",
  dibuat: new Date().toISOString().slice(0, 10),
  paths: [...paths].sort(),
};
await writeFile(out, JSON.stringify(data, null, 2) + "\n");
console.log(`${total} URL /wilayah/ dibaca, ${paths.size} pernah diklik → disimpan ke app/lib/wilayah-diklik.json`);
if (total >= 1000) console.warn("Peringatan: ekspor Search Console dibatasi 1.000 baris. Pastikan filter /wilayah/ sudah dipasang sebelum ekspor.");
