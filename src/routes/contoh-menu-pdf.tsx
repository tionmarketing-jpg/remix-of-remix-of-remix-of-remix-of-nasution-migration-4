import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { MENU_PDF_SAMPLE } from "@/data/menu-pdf-preview";

const TITLE = "Contoh Menu PDF Dapur Ambu — Nasution Boy";
const DESCRIPTION = "Contoh empat halaman menu masakan Sunda Dapur Ambu, bonus Menu PDF dari paket Cerita Nasution Boy.";

export const Route = createFileRoute("/contoh-menu-pdf")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contoh-menu-pdf" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contoh-menu-pdf" }],
  }),
  component: MenuPdfPage,
});

function MenuPdfPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-ink text-ink-foreground">
      <a href="#konten-utama" className="creator-skip-link">Lompat ke konten utama</a>
      <header className="border-b border-ink-foreground/15">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-2.5 text-xs">
          <Button asChild variant="heroOutline" size="sm"><Link to="/"><ArrowLeft /> Kembali</Link></Button>
          <p className="text-bronze-soft">Contoh Menu PDF · 4 halaman</p>
        </div>
      </header>
      <main id="konten-utama" tabIndex={-1} className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6 text-center">
          <h1 className="font-display text-4xl">{MENU_PDF_SAMPLE.name}</h1>
          <p className="mt-2 text-sm opacity-75">Menu PDF · Contoh bonus paket Cerita</p>
        </div>
        <div className="grid gap-6">
          {MENU_PDF_SAMPLE.pages.map((page, i) => (
            <figure key={page.title}>
              <img src={page.image} alt={`Halaman ${i + 1}: ${page.title}`} width={962} height={1360} loading={i === 0 ? "eager" : "lazy"} decoding="async" draggable={false} className="h-auto w-full select-none" />
              <figcaption className="mt-2 text-center text-xs text-bronze-soft">{i + 1} / {MENU_PDF_SAMPLE.pages.length} · {page.title}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 border-t border-ink-foreground/15 pt-8 text-center">
          <h2 className="font-display text-2xl">Menu yang mengikuti karakter usahamu.</h2>
          <p className="mt-2 text-sm opacity-80">Nama usaha, menu, dan harga di atas hanya contoh.</p>
          <Button asChild variant="secondary" size="lg" className="mt-5"><Link to="/kerja-sama" hash="formulir">Pilih paket Cerita <ArrowRight /></Link></Button>
          <p className="mt-6 text-xs opacity-80">Menu PDF ini dibuat oleh <Link to="/" className="font-semibold underline underline-offset-4">Nasution Boy</Link></p>
        </div>
      </main>
    </div>
  );
}