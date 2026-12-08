import { createFileRoute } from "@tanstack/react-router";

import { CollabSections } from "@/components/collab-sections";
import { SiteShell } from "@/components/site-shell";
import { findReviewPackage, reviewPackageChoice } from "@/lib/review-packages";

export const Route = createFileRoute("/kerja-sama")({
  // "Pilih paket ini" buttons arrive with ?paket=<id> so the form opens with that package chosen.
  validateSearch: (search: Record<string, unknown>): { paket?: string } => {
    const paket = search["paket"];
    return typeof paket === "string" && findReviewPackage(paket) ? { paket } : {};
  },
  head: () => ({
    meta: [
      { title: "Nasution Boy — Kerja Sama" },
      { name: "description", content: "Ajak Nasution Boy bekerja sama: pilih paket review Sorot, Cerita, Etalase, atau Puncak, lengkap dengan bonus Menu PDF, Link Bio, dan Menu Digital untuk usahamu di Jawa Barat." },
      { property: "og:title", content: "Nasution Boy — Kerja Sama" },
      { property: "og:description", content: "Ajak Nasution Boy bekerja sama: pilih paket review Sorot, Cerita, Etalase, atau Puncak, lengkap dengan bonus Menu PDF, Link Bio, dan Menu Digital untuk usahamu di Jawa Barat." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/kerja-sama" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/kerja-sama" }],
  }),
  component: KerjaSamaPage,
});

function KerjaSamaPage() {
  const { paket } = Route.useSearch();
  const pack = findReviewPackage(paket);
  return (
    <SiteShell>
      <CollabSections initialPackage={pack ? reviewPackageChoice(pack) : ""} />
    </SiteShell>
  );
}
