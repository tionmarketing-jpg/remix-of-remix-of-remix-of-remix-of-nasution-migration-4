import { createFileRoute } from "@tanstack/react-router";

import { PhotoGallery } from "@/components/photo-gallery";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/galeri")({
  head: () => ({
    meta: [
      { title: "Galeri Foto — Nasution Boy" },
      { name: "description", content: "Potret Nasution Boy di berbagai tempat dan momen, dikumpulkan dalam satu galeri foto." },
      { property: "og:title", content: "Galeri Foto — Nasution Boy" },
      { property: "og:description", content: "Potret Nasution Boy di berbagai tempat dan momen, dikumpulkan dalam satu galeri foto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GaleriPage,
});

function GaleriPage() {
  return (
    <SiteShell>
      <PhotoGallery />
    </SiteShell>
  );
}
