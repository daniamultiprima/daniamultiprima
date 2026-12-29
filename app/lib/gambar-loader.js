"use client";
// Dipakai next/image di build statis. Berkas .webp-nya dibuat scripts/build-statis.mjs untuk setiap lebar.
export default function gambarLoader({ src, width }) {
  return /^\/(?!\/).+\.(png|jpe?g)$/i.test(src) ? `/_img${src}-${width}.webp` : src;
}
