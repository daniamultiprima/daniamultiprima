"use client";

import { useEffect } from "react";

// Pelacakan konversi GA4: klik WhatsApp, telepon, email, dan kirim formulir kontak.
// Hanya dimuat bila NEXT_PUBLIC_GA_ID diisi (lihat layout.js). Di GA4, tandai keempat
// nama event ini sebagai "Peristiwa utama" (Admin › Peristiwa) agar terhitung sebagai konversi.
const RULES = [
  { test: (href) => /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href), event: "klik_whatsapp" },
  { test: (href) => href.startsWith("tel:"), event: "klik_telepon" },
  { test: (href) => href.startsWith("mailto:"), event: "klik_email" },
];

export function track(event, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, { page_path: window.location.pathname, ...params });
}

export default function Conversions() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const rule = RULES.find((r) => r.test(href));
      // Teks tombol ikut dikirim agar terlihat tombol mana (hero, CTA, tombol melayang) yang paling sering dipakai
      if (rule) track(rule.event, { link_text: (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 60) });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
