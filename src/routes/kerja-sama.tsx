import { createFileRoute } from "@tanstack/react-router";

import { CollabSections } from "@/components/collab-sections";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/kerja-sama")({
  head: () => ({
    meta: [
      { title: "Kerja Sama Brand — Nasution Boy" },
      { name: "description", content: "Ajak Nasution Boy bekerja sama: video review TikTok, Reels, Story, dan kunjungan langsung ke lokasi usahamu di Jawa Barat." },
      { property: "og:title", content: "Kerja Sama Brand — Nasution Boy" },
      { property: "og:description", content: "Ajak Nasution Boy bekerja sama: video review TikTok, Reels, Story, dan kunjungan langsung ke lokasi usahamu di Jawa Barat." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/kerja-sama" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/kerja-sama" }],
  }),
  component: KerjaSamaPage,
});

function KerjaSamaPage() {
  return (
    <SiteShell>
      <CollabSections />
    </SiteShell>
  );
}
