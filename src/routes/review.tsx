import { createFileRoute } from "@tanstack/react-router";

import { ReviewBrowser } from "@/components/review-browser";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/review")({
  head: () => ({
    meta: [
      { title: "Semua Review — Nasution Boy" },
      { name: "description", content: "Kumpulan review kuliner, wisata, penginapan, dan produk lokal dari Nasution Boy. Saring menurut kategori dan wilayah." },
      { property: "og:title", content: "Semua Review — Nasution Boy" },
      { property: "og:description", content: "Kumpulan review kuliner, wisata, penginapan, dan produk lokal dari Nasution Boy. Saring menurut kategori dan wilayah." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/review" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/review" }],
  }),
  component: ReviewPage,
});

function ReviewPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-6 py-8 lg:px-8 lg:py-12" aria-labelledby="review-page-title">
        <p className="text-xs font-semibold uppercase text-primary">Review</p>
        <h1 id="review-page-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
          Semua cerita, <span className="italic text-primary">langsung dari lokasi.</span>
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          Pilih kategori atau wilayah, lalu ketuk sampulnya untuk menonton di Instagram.
        </p>
        <div className="mt-5">
          <ReviewBrowser />
        </div>
      </section>
    </SiteShell>
  );
}
