import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MENU_PDF_SAMPLE } from "@/data/menu-pdf-preview";

export function MenuPdfMock() {
  return (
    <div className="mx-auto w-full max-w-[17rem] rounded-[2.25rem] border border-ink-foreground/25 bg-ink p-2 shadow-2xl" aria-hidden="true">
      <div className="min-h-[39.5rem] overflow-hidden rounded-[1.75rem] bg-ink text-ink-foreground">
        <div className="flex items-center justify-between gap-2 px-4 py-3 text-[0.625rem]">
          <span className="flex items-center gap-1.5"><FileText className="h-3.5 w-3.5" /> Menu PDF</span>
          <span className="text-bronze-soft">1 / 4</span>
        </div>
        <img src={MENU_PDF_SAMPLE.cover} alt="" width={400} height={565} loading="lazy" decoding="async" className="w-full" />
        <p className="px-4 py-4 text-center text-xs text-bronze-soft">{MENU_PDF_SAMPLE.name} · Masakan Sunda</p>
      </div>
    </div>
  );
}

const POINTS = ["Desain menu dengan foto, deskripsi, dan harga", "Empat halaman masakan Sunda", "Tampilan rapi untuk menu cetak usaha"];

export function MenuPdfBanner({ className = "" }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="menu-pdf-banner-title">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="creator-reveal relative grid grid-rows-[1fr_auto] overflow-hidden rounded-3xl bg-ink text-ink-foreground md:grid-cols-[minmax(0,1fr)_auto] md:grid-rows-none md:items-center">
          <div className="min-w-0 p-6 sm:p-8 lg:p-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-bronze-soft/15 px-3 py-1 text-xs font-bold uppercase text-bronze-soft">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" /> Bonus paket Cerita
            </p>
            <h2 id="menu-pdf-banner-title" className="creator-section-heading mt-4 text-3xl leading-tight sm:text-4xl">
              Menu PDF,
              <br />
              <span className="italic text-bronze-soft">rasa Sunda dalam setiap halaman.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 opacity-80">
              Menu usaha yang ditata seperti buku, dengan foto hidangan dan sentuhan warna hangat. Ini contoh {MENU_PDF_SAMPLE.name} untuk bonus paket Cerita.
            </p>
            <ul className="mt-5 grid gap-2.5 text-sm leading-6">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bronze-soft text-ink" aria-hidden="true"><Check className="h-3 w-3" strokeWidth={3} /></span>
                  <span className="opacity-90">{point}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" variant="secondary" className="mt-6 w-full sm:w-auto">
              <Link to="/contoh-menu-pdf">Lihat contoh Menu PDF <ArrowRight /></Link>
            </Button>
          </div>
          <div className="relative mx-auto h-56 w-full max-w-[17rem] self-end overflow-hidden px-2 md:mx-0 md:mr-10 md:h-80 md:w-64 md:self-end md:px-0 lg:mr-14" aria-hidden="true">
            <MenuPdfMock />
          </div>
        </div>
      </div>
    </section>
  );
}