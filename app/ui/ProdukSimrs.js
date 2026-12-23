import PixelIcon from "./PixelIcon";
import { SIMRS } from "@/lib/site";

// Kotak produk SIMRS DMP: menautkan ke situs produknya (simrs.dania.id) dengan teks tautan yang deskriptif
export default function ProdukSimrs({ className = "" }) {
  return (
    <div className={`px-box px-drop grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center ${className}`} style={{ "--bg": "#DCE8FF" }}>
      <div className="lg:col-span-7">
        <p className="flex items-center gap-2 font-pixel text-[11px] uppercase tracking-wider text-brand-700">
          <PixelIcon name="hospital" size={18} /> Produk kami
        </p>
        <h2 className="t-h2 mt-3">
          {SIMRS.name}: {SIMRS.tagline.charAt(0).toLowerCase() + SIMRS.tagline.slice(1)}
        </h2>
        <p className="mt-4 text-[16px] leading-relaxed text-ink-600">{SIMRS.desc}</p>
        <a href={SIMRS.url} className="btn btn-primary mt-6">
          Lihat SIMRS DMP &amp; akun demo
        </a>
      </div>
      <nav aria-label="Halaman SIMRS DMP" className="lg:col-span-5">
        <ul className="grid gap-2">
          {SIMRS.links.map((l) => (
            <li key={l.path}>
              <a href={`${SIMRS.url}${l.path}`} className="flex items-center justify-between gap-3 border-[3px] border-ink bg-white px-4 py-3 text-[15px] font-bold text-ink hover:bg-brand-100">
                {l.name}
                <span aria-hidden>→</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
