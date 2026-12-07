import { Link, createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Handshake,
  ImageDown,
  Instagram,
  LoaderCircle,
  Play,
  Printer,
} from "lucide-react";

import logo from "@/assets/local/logo-nb.webp";
import reelCover from "@/assets/local/reel-callum-cover.webp";
import reelCoverThumb from "@/assets/local/thumbs/reel-callum-cover.webp";
import { Button } from "@/components/ui/button";
import { downloadInvoice } from "@/lib/invoice-export";

const REEL_URL = "https://www.instagram.com/reel/DgU1MpTvmaH/";
const ACCOUNT = "4461298197";

export const Route = createFileRoute("/invoice-3second")({
  head: () => ({
    meta: [
      { title: "Invoice 3Second — Nasution Boy" },
      { name: "description", content: "Invoice kerja sama Nasution Boy untuk Biensi Fesyenindo (3Second)." },
      { property: "og:title", content: "Invoice 3Second — Nasution Boy" },
      { property: "og:description", content: "Dokumen tagihan kerja sama Nasution Boy dan 3Second." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: InvoicePage,
});

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-bronze">{children}</p>;
}

function InvoicePage() {
  const [copied, setCopied] = useState(false);
  const articleRef = useRef<HTMLElement>(null);
  const [exporting, setExporting] = useState<"pdf" | "png" | null>(null);
  const [exportError, setExportError] = useState("");

  const exportFile = async (format: "pdf" | "png") => {
    const article = articleRef.current;
    if (!article || exporting) return;
    setExporting(format);
    setExportError("");
    try {
      await downloadInvoice(article, format);
    } catch {
      setExportError("Unduhan belum berhasil. Coba lagi setelah gambar selesai dimuat.");
    } finally {
      setExporting(null);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(ACCOUNT);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-ink text-ink-foreground print:bg-background">
      <style>{`
        @media print {
          .invoice-section { break-inside: avoid; page-break-inside: avoid; }
          .invoice-hero { padding-top: 1.5rem !important; padding-bottom: 3rem !important; }
          .invoice-title { font-size: 3.5rem !important; }
          .invoice-body { padding-top: 2rem !important; padding-bottom: 2rem !important; }
          .invoice-body > * + * { margin-top: 1.5rem !important; }
        }
      `}</style>
      <header className="sticky top-0 z-10 border-b border-ink-foreground/10 bg-ink/90 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3">
          <Button asChild variant="ghost" size="sm">
            <Link to="/">
              <ArrowLeft /> Kembali
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => window.print()} className="hidden sm:inline-flex">
              <Printer /> Cetak
            </Button>
            <Button variant="heroOutline" size="sm" disabled={exporting !== null} onClick={() => exportFile("png")}>
              {exporting === "png" ? <LoaderCircle className="animate-spin" /> : <ImageDown />} PNG
            </Button>
            <Button variant="bronze" size="sm" disabled={exporting !== null} onClick={() => exportFile("pdf")}>
              {exporting === "pdf" ? <LoaderCircle className="animate-spin" /> : <Download />} Unduh PDF
            </Button>
          </div>
        </div>
      </header>
      {exportError && (
        <p role="alert" className="mx-auto max-w-3xl px-4 pt-4 text-sm">
          {exportError}
        </p>
      )}

      <main className="relative mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <article ref={articleRef} className="relative overflow-hidden rounded-3xl bg-background text-foreground">
          <div className="invoice-hero relative bg-ink px-6 pb-16 pt-8 text-ink-foreground sm:px-10">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="size-14 shrink-0 rounded-2xl border-2 border-bronze/60 p-1 sm:size-16">
                  <img src={logo} alt="Logo Nasution Boy" width={64} height={64} decoding="async" className="h-full w-full object-contain" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-logo text-2xl font-bold sm:text-3xl">Nasution Boy</p>
                  <p className="text-sm text-ink-foreground/60">Kreator konten • Jawa Barat</p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-bronze/50 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-[oklch(74%_0.075_68)]">
                <Handshake className="size-3" /> Kolaborasi
              </span>
            </div>
            <h1 className="invoice-title mt-8 font-display text-6xl italic leading-none sm:text-8xl">
              Invoice<span className="text-bronze">.</span>
            </h1>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-ink-foreground/50">Tagihan kerja sama</p>
          </div>

          <div className="relative -mt-10 px-6 sm:px-10">
            <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-3">
              <div>
                <Label>Nomor</Label>
                <p className="mt-1 font-mono text-sm">NB/20261130/01</p>
              </div>
              <div>
                <Label>Tanggal</Label>
                <p className="mt-1 text-sm">30 November 2026</p>
              </div>
              <div className="sm:text-right">
                <Label>Total tagihan</Label>
                <p className="mt-1 font-logo text-2xl font-bold">Rp500.000</p>
              </div>
            </div>
          </div>

          <div className="invoice-body space-y-10 px-6 py-10 sm:px-10">
            <section className="invoice-section">
              <Label>Ditagihkan kepada</Label>
              <p className="mt-2 font-display text-3xl">
                Biensi Fesyenindo <span className="text-muted-foreground">(3Second)</span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Jl Cimincrang No 8, Kec Gedebage, Kota Bandung, Jawa Barat
              </p>
            </section>

            <section className="invoice-section">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <Label>Rincian layanan</Label>
                <Label>Jumlah</Label>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <div className="min-w-0">
                  <p className="font-semibold">Kerja sama konten 3Second</p>
                  <p className="text-sm text-muted-foreground">Produksi &amp; publikasi konten kolaborasi</p>
                </div>
                <p className="shrink-0 font-semibold">Rp500.000</p>
              </div>
              <div className="flex justify-between border-t border-dashed border-border pt-4 text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span>Rp500.000</span>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 text-ink-foreground">
                <span className="text-xs font-bold uppercase tracking-[0.25em]">Total</span>
                <span className="font-logo text-3xl font-bold text-bronze">Rp500.000</span>
              </div>
            </section>

            <section className="invoice-section">
              <Label>Bukti tayang konten</Label>
              <a
                href={REEL_URL}
                target="_blank"
                rel="noreferrer"
                className="group mt-4 grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-5 rounded-2xl border border-border bg-card p-3 transition hover:border-bronze sm:grid-cols-[9rem_minmax(0,1fr)]"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-ink">
                  <img
                    src={reelCoverThumb}
                    srcSet={`${reelCoverThumb} 320w, ${reelCover} 360w`}
                    sizes="(min-width: 640px) 144px, 112px"
                    alt="Cover Reel Instagram Sandal Callum 3Second oleh Nasution Boy"
                    width={360}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                  <span data-invoice-image-overlay className="absolute inset-0 grid place-items-center">
                    <span className="grid size-10 place-items-center rounded-full bg-ink/70 text-ink-foreground">
                      <Play className="size-4 fill-current" />
                    </span>
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1 text-xs font-semibold text-bronze">
                    <Instagram className="size-3.5" /> Reel • 29 November 2026
                  </p>
                  <p className="mt-1 font-display text-2xl leading-tight">Sandal Callum dari 3Second</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    Callum Slip On Sandal — fits every foot. @its3second @weare3second
                  </p>
                  <p className="mt-3 text-sm font-semibold underline-offset-4 group-hover:underline">
                    Tonton di Instagram →
                  </p>
                </div>
              </a>
            </section>

            <section className="invoice-section relative rounded-2xl border-2 border-dashed border-bronze/50 bg-muted/40 p-6">
              <span aria-hidden className="absolute -left-3 top-1/2 size-6 -translate-y-1/2 rounded-full bg-background" />
              <span aria-hidden className="absolute -right-3 top-1/2 size-6 -translate-y-1/2 rounded-full bg-background" />
              <Label>Pembayaran via transfer bank</Label>
              <div className="mt-4 grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-end sm:gap-10">
                <p className="font-logo text-5xl font-extrabold tracking-tight">BCA</p>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Nomor rekening</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-mono text-2xl font-bold tracking-wider sm:text-3xl">{ACCOUNT}</p>
                    <Button size="sm" variant="outline" onClick={copy} data-export-exclude="true" className="shadow-none print:hidden">
                      {copied ? (
                        <>
                          <Check /> Tersalin
                        </>
                      ) : (
                        <>
                          <Copy /> Salin
                        </>
                      )}
                    </Button>
                  </div>
                  <p className="mt-2 text-sm">
                    a.n. <span className="font-semibold">Syahrul Ramadhani</span>
                  </p>
                </div>
              </div>
            </section>
          </div>

          <footer className="flex flex-col gap-2 border-t border-border bg-muted/50 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <p className="font-display text-2xl italic">Terima kasih sudah bekerja sama!</p>
            <p className="text-xs text-muted-foreground">IG @nasutionboy • TikTok @nasution.boy</p>
          </footer>
        </article>
      </main>
    </div>
  );
}