import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";

import pdfAsset from "@/assets/local/arahan-shooting-callum.pdf";
import page1 from "@/assets/local/callum-page-1.webp";
import page2 from "@/assets/local/callum-page-2.webp";
import page3 from "@/assets/local/callum-page-3.webp";
import page4 from "@/assets/local/callum-page-4.webp";
import page5 from "@/assets/local/callum-page-5.webp";

const STORYLINE_PAGES = [page1, page2, page3, page4, page5];
const PDF_FILENAME = "Arahan_Shooting_Callum_Nasution_Boy.pdf";

export const Route = createFileRoute("/storyline-callum")({
  head: () => ({
    meta: [
      { title: "Storyline Callum x 3Second — Nasution Boy" },
      {
        name: "description",
        content:
          'Proposal konten "Nyari Sandal Mister Aloy" — arahan shooting per scene kolaborasi Callum × 3Second oleh Nasution Boy.',
      },
      { property: "og:title", content: "Storyline Callum x 3Second — Nasution Boy" },
      {
        property: "og:description",
        content:
          'Proposal konten "Nyari Sandal Mister Aloy" — arahan shooting per scene kolaborasi Callum × 3Second oleh Nasution Boy.',
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: StorylineCallumPage,
});

function StorylineCallumPage() {
  return (
    <div className="min-h-screen bg-ink text-ink-foreground">
      <header className="sticky top-0 z-10 border-b border-ink-foreground/10 bg-ink/90 backdrop-blur">
        <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-sm opacity-75 hover:opacity-100">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" /> Kembali
          </Link>
          <a
            href={pdfAsset}
            download={PDF_FILENAME}
            className="flex items-center gap-2 rounded-sm bg-bronze px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-bronze-foreground hover:bg-bronze/90"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" /> Unduh PDF
          </a>
        </div>

        <nav aria-label="Pilih halaman" className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 pb-3">
          {STORYLINE_PAGES.map((_, idx) => (
            <a
              key={idx + 1}
              href={`#halaman-${idx + 1}`}
              className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full border border-ink-foreground/20 text-xs font-semibold opacity-80 hover:border-bronze hover:text-bronze hover:opacity-100"
            >
              {idx + 1}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16">
        <div className="py-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(74%_0.075_68)]">
            Proposal Konten
          </p>
          <h1 className="mt-3 font-logo text-4xl font-bold leading-tight sm:text-5xl">
            Storyline Callum x 3Second
          </h1>
          <p className="mt-2 text-sm opacity-70">
            &ldquo;Nyari Sandal Mister Aloy&rdquo; · Arahan shooting per scene ·{" "}
            {STORYLINE_PAGES.length} halaman
          </p>
          <p className="mt-1 text-xs opacity-50">Ketuk halaman untuk memperbesar</p>
        </div>

        <div className="space-y-8">
          {STORYLINE_PAGES.map((pageUrl, idx) => (
            <section key={pageUrl} id={`halaman-${idx + 1}`} className="scroll-mt-32">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">
                Bagian {idx + 1}
              </p>
              <a
                href={pageUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Buka halaman ${idx + 1} ukuran penuh`}
              >
                <img
                  src={pageUrl}
                  alt={`Storyline Callum x 3Second, halaman ${idx + 1}`}
                  width={1191}
                  height={1684}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={idx === 0 ? "high" : "low"}
                  className="w-full rounded-sm bg-background shadow-2xl ring-1 ring-ink-foreground/10"
                />
              </a>
            </section>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={pdfAsset}
            download={PDF_FILENAME}
            className="inline-flex items-center gap-2 rounded-sm bg-bronze px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-bronze-foreground hover:bg-bronze/90"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" /> Unduh PDF lengkap
          </a>
        </div>
      </main>
    </div>
  );
}