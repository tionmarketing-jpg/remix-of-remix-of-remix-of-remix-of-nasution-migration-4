import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  BookOpen,
  Link2,
  CircleHelp,
  Check,
  Clock,
  Eye,
  Gift,
  Images,
  MessageCircle,
  PlayCircle,
  TicketPercent,
  UtensilsCrossed,
  X,
} from "lucide-react";
import type { CSSProperties } from "react";

import { CAMPAIGN } from "@/components/campaign-banner";
import { LinkBioMock } from "@/components/link-bio-mock";
import { MenuBookBanner } from "@/components/menu-book-mock";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { LINK_BIO_FREE_YEARS, LINK_BIO_REVISIONS_PER_MONTH, LINK_BIO_TERMS } from "@/lib/link-bio-terms";

const TITLE = "Campaign Review bareng Tion — Nasution Boy";
const DESCRIPTION =
  "Ikut campaign Review bareng Tion: usahamu direview dan dapat bonus link bio keren. Lihat contoh link bio-nya di sini.";

export const Route = createFileRoute("/campaign")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/campaign" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/campaign" }],
  }),
  component: CampaignPage,
});

const LINK_BIO_FEATURES = [
  {
    icon: UtensilsCrossed,
    title: "Menu berfoto dan harga",
    description: "Pelanggan melihat menu lengkap dengan foto, harga, dan tanda menu terlaris.",
  },
  {
    icon: MessageCircle,
    title: "Pesan dan reservasi",
    description: "Tombol WhatsApp, reservasi meja, dan pesan antar tinggal diketuk.",
  },
  {
    icon: TicketPercent,
    title: "Promo dan kode voucher",
    description: "Promo minggu ini tampil paling atas, kodenya bisa disalin sekali ketuk.",
  },
  {
    icon: Clock,
    title: "Jam buka otomatis",
    description: "Tanda buka atau tutup berubah sendiri, plus petunjuk arah ke lokasi.",
  },
  {
    icon: PlayCircle,
    title: "Video review ikut tampil",
    description: "Hasil review bareng Tion terpasang, jadi pengunjung langsung percaya.",
  },
  {
    icon: Images,
    title: "Galeri dan ulasan",
    description: "Foto tempat, foto menu, dan kata pelanggan dalam satu halaman.",
  },
  {
    icon: CircleHelp,
    title: "Tanya jawab",
    description: "Pertanyaan yang sering ditanya sudah terjawab tanpa perlu chat.",
  },
  {
    icon: BellRing,
    title: "Kumpulkan nomor pelanggan",
    description: "Pengunjung bisa minta dikabari promo, jadi mereka datang lagi.",
  },
];

const HIGHLIGHTS = [
  { value: `${LINK_BIO_FREE_YEARS} tahun`, label: "gratis" },
  { value: `${LINK_BIO_REVISIONS_PER_MONTH}x`, label: "revisi per bulan" },
  { value: `${LINK_BIO_FEATURES.length}`, label: "fitur lengkap" },
];

const COMPARISON = {
  before: ["Cuma deretan tombol tautan", "Menu dikirim lewat chat satu per satu", "Promo tenggelam di unggahan lama", "Pelanggan tanya jam buka terus"],
  after: ["Etalase usaha dengan foto dan video", "Menu berfoto dan harga sekali buka", "Promo dan kode voucher paling atas", "Jam buka, lokasi, dan tanya jawab siap"],
};

const BONUS_CHOICES = [
  {
    icon: Link2,
    title: "Link Bio",
    description: "Satu halaman untuk profil Instagram dan TikTok: menu, promo, jam buka, lokasi, dan tombol pesan.",
    to: "/contoh-link-bio",
    className: "bg-ink text-ink-foreground",
    iconClassName: "bg-bronze-soft text-ink",
    buttonVariant: "bronze",
  },
  {
    icon: BookOpen,
    title: "Menu Digital",
    description: "Menu bergaya poster yang dibalik per halaman dari HP. Cocok dipasang di QR meja.",
    to: "/contoh-buku-menu",
    className: "creator-menu-grid text-menu-paper",
    iconClassName: "bg-menu-red text-menu-paper",
    buttonVariant: "secondary",
  },
] as const;

const JOIN_STEPS = [
  { title: "Daftar", description: "Isi formulir kerja sama, lalu kirim lewat DM Instagram." },
  { title: "Review", description: "Tion datang, mencoba, dan menceritakan usahamu dalam video." },
  { title: "Terima bonus", description: "Link bio usahamu dibuatkan dan siap dipasang di profil." },
];

function CampaignPage() {
  return (
    <SiteShell>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground" aria-labelledby="campaign-page-title">
        <div
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-bronze/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-primary/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12 lg:px-8 lg:py-16">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-bronze-soft px-3 py-1 text-xs font-bold uppercase text-ink">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" /> Campaign
            </p>
            <h1 id="campaign-page-title" className="creator-section-heading mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
              {CAMPAIGN.name},
              <br />
              <span className="italic text-bronze-soft">{CAMPAIGN.bonus}.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 opacity-80 sm:text-base">
              Usahamu saya datangi, saya coba, lalu saya ceritakan dalam video. Sebagai bonus, kamu dapat link bio
              seperti contoh ini untuk dipasang di profil Instagram dan TikTok usahamu.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                <Link to="/kerja-sama" hash="formulir">
                  Daftar campaign <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-ink-foreground/40 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground sm:w-auto"
              >
                <Link to="/contoh-link-bio">
                  <Eye /> Lihat contoh link bio
                </Link>
              </Button>
            </div>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-2 sm:gap-3">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-3 text-center">
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="font-display text-2xl leading-none text-bronze-soft sm:text-3xl">{item.value}</dd>
                  <dd className="mt-1 text-[0.7rem] leading-4 opacity-80 sm:text-xs">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="creator-reveal relative mx-auto w-full max-w-[17rem] md:mx-0">
            <LinkBioMock />
            {/* The phone is a picture, so the button sits on top of it rather than inside it. */}
            <div className="pointer-events-none absolute inset-x-2 bottom-2 flex justify-center rounded-b-[1.75rem] bg-linear-to-t from-ink via-ink/80 to-transparent px-3 pb-5 pt-16">
              <Button asChild variant="bronze" className="pointer-events-auto rounded-full shadow-lg">
                <Link to="/contoh-link-bio">
                  <Eye /> Lihat contohnya
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <MenuBookBanner className="pt-10 lg:pt-14" />

      <section className="mx-auto w-full max-w-6xl px-6 pt-10 lg:px-8 lg:pt-14" aria-labelledby="choice-title">
        <p className="text-xs font-semibold uppercase text-primary">Pilih bonusmu</p>
        <h2 id="choice-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
          Satu bonus, <span className="italic text-primary">kamu yang pilih.</span>
        </h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4">
          {BONUS_CHOICES.map((choice, i) => (
            <li
              key={choice.title}
              style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
              className={`creator-reveal flex flex-col rounded-2xl p-6 ${choice.className}`}
            >
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${choice.iconClassName}`} aria-hidden="true">
                <choice.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-logo text-xl font-bold">{choice.title}</h3>
              <p className="mt-1 flex-1 text-sm leading-6 opacity-85">{choice.description}</p>
              <Button asChild variant={choice.buttonVariant} className="mt-5 w-full rounded-full sm:w-auto sm:self-start">
                <Link to={choice.to}>
                  <Eye /> Lihat contohnya
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-10 lg:px-8 lg:py-14" aria-labelledby="linkbio-title">
        <p className="text-xs font-semibold uppercase text-primary">Bonus link bio</p>
        <h2 id="linkbio-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
          Bukan sekadar daftar tautan, <span className="italic text-primary">tapi etalase usahamu.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          Fitur lengkap yang biasanya berbayar di layanan link bio, di sini jadi bonus campaign.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {LINK_BIO_FEATURES.map((item, i) => (
            <li
              key={item.title}
              style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
              className="creator-reveal rounded-2xl border border-border bg-card p-5 transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary" aria-hidden="true">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-sans text-base font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-10 lg:px-8 lg:pb-14" aria-labelledby="compare-title">
        <h2 id="compare-title" className="creator-section-heading text-2xl leading-tight sm:text-3xl">
          Link bio biasa <span className="italic text-primary">vs bonus dari Tion.</span>
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4">
          <div className="creator-reveal rounded-2xl border border-border bg-card p-6">
            <h3 className="font-sans text-base font-semibold text-muted-foreground">Link bio biasa</h3>
            <ul className="mt-4 space-y-3">
              {COMPARISON.before.map((text) => (
                <li key={text} className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-muted" aria-hidden="true">
                    <X className="h-3 w-3" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div
            style={{ "--creator-delay": "80ms" } as CSSProperties}
            className="creator-reveal relative overflow-hidden rounded-2xl bg-ink p-6 text-ink-foreground"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-bronze/30 blur-3xl" aria-hidden="true" />
            <h3 className="relative font-sans text-base font-semibold text-bronze-soft">Bonus link bio campaign</h3>
            <ul className="relative mt-4 space-y-3">
              {COMPARISON.after.map((text) => (
                <li key={text} className="flex items-start gap-3 text-sm leading-6">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bronze-soft text-ink" aria-hidden="true">
                    <Check className="h-3 w-3" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-10 lg:px-8 lg:pb-14" aria-labelledby="terms-title">
        <div className="creator-reveal rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase text-primary">Ketentuan link bio</p>
          <h2 id="terms-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
            Yang kamu dapat, <span className="italic text-primary">jelas dari awal.</span>
          </h2>
          <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {LINK_BIO_TERMS.map((term) => (
              <li key={term.title} className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary" aria-hidden="true">
                  <term.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-semibold">{term.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{term.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary/60" aria-labelledby="join-title">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
          <p className="text-xs font-semibold uppercase text-primary">Cara ikut</p>
          <h2 id="join-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
            Tiga langkah, <span className="italic text-primary">langsung jalan.</span>
          </h2>
          <ol className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
            {JOIN_STEPS.map((step, i) => (
              <li
                key={step.title}
                style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
                className="creator-reveal flex items-start gap-4 rounded-2xl bg-card p-5"
              >
                <span className="font-display text-4xl leading-none text-primary" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="creator-reveal relative mt-8 overflow-hidden rounded-3xl bg-ink p-6 text-ink-foreground sm:p-8 md:flex md:items-center md:justify-between md:gap-8">
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
            <div className="relative min-w-0">
              <p className="font-display text-2xl leading-tight sm:text-3xl">
                Siap usahamu direview <span className="italic text-bronze-soft">dan punya link bio keren?</span>
              </p>
              <p className="mt-2 text-sm leading-6 opacity-80">
                Gratis {LINK_BIO_FREE_YEARS} tahun, tinggal daftar lewat formulir kerja sama.
              </p>
            </div>
            <Button asChild size="lg" variant="bronze" className="relative mt-5 w-full shrink-0 rounded-full md:mt-0 md:w-auto">
              <Link to="/kerja-sama" hash="formulir">
                Daftar campaign <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
