import Link from "next/link";
import JsonLd from "@/ui/JsonLd";
import PixelIcon from "@/ui/PixelIcon";
import ContactForm from "./ContactForm";
import { Reveal } from "@/ui/Motion";
import { FAQ, PageHero, Section, SectionHead } from "@/ui/blocks";
import Journey from "@/ui/Journey";
import Image from "next/image";
import { SITE, faqLd, fullAddress, pageMeta, waLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Kontak PT Dania Multi Prima",
  description:
    "Hubungi PT Dania Multi Prima di +62 813-8050-510 (WhatsApp) untuk konsultasi gratis pembuatan website, aplikasi, AI, SIMRS, dan SPBE dari seluruh Indonesia.",
  path: "/contacts",
});

const ld = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE.url}/contacts`,
  name: "Kontak PT Dania Multi Prima",
  mainEntity: { "@id": `${SITE.url}/#organization` },
};

export default function ContactPage() {
  const steps = [
    { t: "Kirim pesan", d: "Ceritakan kebutuhan lewat WhatsApp, telepon, email, atau formulir di halaman ini.", time: "1 menit" },
    { t: "Kami balas", d: "Tim kami menghubungi Anda untuk menjadwalkan sesi konsultasi.", time: "hari kerja" },
    { t: "Konsultasi gratis", d: "Bahas masalah, tujuan, dan perkiraan anggaran lewat video call atau tatap muka.", time: "30–60 menit" },
    { t: "Terima proposal", d: "Ruang lingkup, jadwal, dan biaya tertulis yang bisa Anda bandingkan.", time: "3–7 hari" },
  ];
  const faqs = [
    { q: "Apakah konsultasi pertama dikenakan biaya?", a: "Tidak. Sesi konsultasi pertama gratis dan tanpa kewajiban. Anda bebas memutuskan setelah menerima proposal." },
    { q: "Saya di luar Sumatera Utara, apakah bisa dilayani?", a: "Bisa. Kami melayani klien dari seluruh Indonesia. Konsultasi dan rapat dilakukan online, dan tim kami datang ke lokasi saat implementasi bila diperlukan." },
    { q: "Apa saja yang perlu disiapkan sebelum menghubungi?", a: "Cukup gambaran masalah atau tujuan Anda. Bila ada, sertakan contoh website/aplikasi yang Anda suka, perkiraan jumlah pengguna, dan tenggat waktu." },
    { q: "Apakah instansi bisa meminta penawaran resmi?", a: "Bisa. Kirim permintaan lewat email untuk penawaran resmi bermeterai, atau pesan langsung melalui E-Katalog LKPP." },
    {
      q: "Kapan jam layanan tim DMP?",
      a: `Senin–Sabtu pukul 09.00–17.00 WIB.${SITE.replyTime ? ` Pesan yang masuk pada jam kerja dibalas ${SITE.replyTime}.` : ""} Pesan yang masuk di luar jam kerja akan dibalas pada hari kerja berikutnya.`,
    },
  ];
  const channels = [
    {
      icon: "chat",
      title: "WhatsApp",
      value: SITE.phoneDisplay,
      note: SITE.replyTime ? `Cara tercepat: dibalas ${SITE.replyTime} pada jam kerja` : "Cara tercepat menghubungi kami",
      href: waLink(),
      external: true,
    },
    { icon: "phone", title: "Telepon", value: SITE.phoneDisplay, note: SITE.hours, href: `tel:${SITE.phoneE164}` },
    { icon: "mail", title: "Email", value: SITE.email, note: "Untuk penawaran resmi & kerja sama", href: `mailto:${SITE.email}` },
  ];
  return (
    <>
      <JsonLd data={[ld, faqLd(faqs)]} />
      <PageHero
        crumbs={[{ name: "Kontak", href: "/contacts" }]}
        title="Kontak dan konsultasi gratis"
        lead="Konsultasi pertama gratis. Ngobrol online dari kota mana pun di Indonesia, atau bertemu tatap muka di lokasi Anda dengan janji terlebih dahulu."
      />
      <Section dots>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            {channels.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05}>
                <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="px-box px-drop px-lift group flex items-center gap-5 p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center bg-ink text-white group-hover:bg-brand-600">
                    <PixelIcon name={c.icon} size={24} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-pixel text-[11px] uppercase tracking-wider text-ink-500">{c.title}</span>
                    <span className="block break-words font-bold text-ink">{c.value}</span>
                    <span className="block text-[14px] text-ink-500">{c.note}</span>
                  </span>
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.2} className="px-box">
              <div className="bg-ink px-3 py-2 font-pixel text-[11px] uppercase tracking-wider text-white">alamat kantor pusat</div>
              {SITE.officePhoto && (
                <div className="relative aspect-[16/10] border-b-[3px] border-ink">
                  <Image src={SITE.officePhoto.src} alt={SITE.officePhoto.alt} fill sizes="(min-width:1024px) 420px, 90vw" className="object-cover" />
                </div>
              )}
              <p className="p-4 text-[15px] text-ink-600">
                {fullAddress}
                {SITE.address.landmark && (
                  <>
                    <br />
                    Patokan: {SITE.address.landmark}
                  </>
                )}
                <br />
                {SITE.hours}
              </p>
              {SITE.profiles.googleBusiness && (
                <div className="px-4 pb-4">
                  <a href={SITE.profiles.googleBusiness} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-sm">
                    Buka di Google Maps →
                  </a>
                </div>
              )}
              <p className="border-t-[3px] border-ink p-4 text-[14px] text-ink-500">
                Pertemuan tatap muka diatur dengan janji terlebih dahulu. Untuk klien di Medan dan sekitarnya, tim kami yang datang ke kantor
                Anda. Lihat juga <Link href="/wilayah/sumatera-utara/kota-medan" className="font-bold text-brand-800 hover:underline">proyek kami di Medan</Link>{" "}
                dan <Link href="/about" className="font-bold text-brand-800 hover:underline">profil perusahaan kami</Link>.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </Section>
      <Section tone="blue">
        <SectionHead kicker="Setelah Anda menghubungi" title="Begini alurnya" lead="Tidak ada biaya sampai Anda setuju dengan proposal yang kami kirim." />
        <div className="mt-12">
          <Journey steps={steps} />
        </div>
      </Section>
      <Section narrow dots>
        <SectionHead kicker="Tanya jawab" title="Sebelum menghubungi kami" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
      </Section>
    </>
  );
}
