import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Link2 } from "lucide-react";
import type { CSSProperties } from "react";

import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { LINK_BIO_FREE_YEARS, LINK_BIO_REVISIONS_PER_MONTH, LINK_BIO_TERMS } from "@/lib/link-bio-terms";

const TITLE = "Aturan Link Bio — Nasution Boy";
const DESCRIPTION = `Aturan Link Bio dari Nasution Boy: gratis ${LINK_BIO_FREE_YEARS} tahun, ${LINK_BIO_REVISIONS_PER_MONTH} kali revisi per bulan, dan cara memperpanjang setelahnya.`;

export const Route = createFileRoute("/aturan-link-bio")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/aturan-link-bio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/aturan-link-bio" }],
  }),
  component: AturanLinkBioPage,
});

function AturanLinkBioPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-6xl px-6 pt-10 lg:px-8 lg:pt-14">
        <div className="creator-reveal max-w-3xl">
          <p className="text-xs font-semibold uppercase text-primary">Aturan bonus</p>
          <h1 className="creator-section-heading mt-2 text-3xl leading-tight sm:text-4xl">
            Aturan <span className="italic text-primary">Link Bio</span>
          </h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            Semua yang berlaku untuk Link Bio kamu, ditulis jelas dari awal supaya tidak ada yang mengejutkan nanti.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-primary">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Gratis {LINK_BIO_FREE_YEARS} tahun
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-10 lg:px-8 lg:py-14" aria-labelledby="link-bio-terms-title">
        <h2 id="link-bio-terms-title" className="sr-only">
          Daftar aturan Link Bio
        </h2>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {LINK_BIO_TERMS.map((term, i) => (
            <li
              key={term.title}
              style={{ "--creator-delay": `${i * 70}ms` } as CSSProperties}
              className="creator-reveal flex items-start gap-4"
            >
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
      </section>

      <section className="bg-secondary/60" aria-labelledby="link-bio-join-title">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
          <div className="creator-reveal relative overflow-hidden rounded-3xl bg-ink p-6 text-ink-foreground sm:p-8 md:flex md:items-center md:justify-between md:gap-8">
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
            <div className="relative min-w-0">
              <h2 id="link-bio-join-title" className="font-display text-2xl leading-tight sm:text-3xl">
                Mau usahamu punya <span className="italic text-bronze-soft">Link Bio?</span>
              </h2>
              <p className="mt-2 text-sm leading-6 opacity-80">
                Gratis {LINK_BIO_FREE_YEARS} tahun, tinggal daftar lewat formulir kerja sama.
              </p>
            </div>
            <div className="relative mt-5 flex shrink-0 flex-col gap-3 md:mt-0 md:flex-row">
              <Button asChild size="lg" variant="bronze" className="rounded-full">
                <Link to="/kerja-sama" hash="formulir">
                  Pilih paket review <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="heroOutline" className="rounded-full">
                <Link to="/contoh-link-bio">
                  <Link2 /> Lihat contohnya
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
