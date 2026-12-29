// Build statis penuh untuk Cloudflare: npm run build:statis → hasilnya folder out/
// Build biasa (npm run build) tidak berubah dan tetap dipakai Vercel.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = "out";
const LEBAR = [96, 192, 384, 640, 828, 1200, 1920]; // sama dengan imageSizes + deviceSizes di next.config.mjs
const BATAS_BERKAS = 20000; // paket gratis Cloudflare, per versi

const r = spawnSync("npx next build", { stdio: "inherit", shell: true, env: { ...process.env, STATIS: "1" } });
if (r.status !== 0) process.exit(r.status ?? 1);

for (const nama of ["_headers", "_redirects"]) await cp(path.join("cloudflare", nama), path.join(OUT, nama));

const semua = async () => (await readdir(OUT, { recursive: true, withFileTypes: true })).filter((e) => e.isFile()).map((e) => path.join(e.parentPath, e.name));

// Cari gambar yang benar-benar dirujuk halaman, lalu buat versi .webp untuk tiap lebar
const gambar = new Set();
for (const f of await semua()) {
  if (!/\.(html|js|txt)$/.test(f)) continue;
  for (const m of (await readFile(f, "utf8")).matchAll(/\/[\w\-./]+?\.(?:png|jpe?g)/gi)) {
    const src = m[0].replace(/^\/_img/, "");
    if (existsSync(path.join("public", src))) gambar.add(src);
  }
}
let dibuat = 0;
for (const src of gambar) {
  const isi = await readFile(path.join("public", src));
  await mkdir(path.dirname(path.join(OUT, "_img", src)), { recursive: true });
  for (const w of LEBAR) {
    await sharp(isi).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(OUT, "_img", `${src}-${w}.webp`));
    dibuat++;
  }
}

// Setiap gambar di HTML harus ada berkasnya
const hilang = new Set();
for (const f of await semua()) {
  if (!f.endsWith(".html")) continue;
  for (const m of (await readFile(f, "utf8")).matchAll(/\/_img\/[^"'\s,]+?\.webp/g)) if (!existsSync(path.join(OUT, m[0]))) hilang.add(m[0]);
}
const jumlah = (await semua()).length;
console.log(`Build statis selesai: ${jumlah} berkas (batas ${BATAS_BERKAS}), ${gambar.size} gambar menjadi ${dibuat} webp.`);
if (hilang.size) console.error("Gambar hilang:", [...hilang].slice(0, 10));
if (hilang.size || jumlah > BATAS_BERKAS) process.exit(1);
