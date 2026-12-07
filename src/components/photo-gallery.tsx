import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { GALLERY_POSTS } from "@/data/gallery-photos";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function PhotoGallery() {
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const selected = GALLERY_POSTS.find((post) => post.code === selectedCode);
  const photo = selected?.photos[photoIndex];

  return (
    <section id="galeri" aria-labelledby="gallery-title" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8 lg:py-12">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase text-primary"><Images className="h-4 w-4" aria-hidden="true" /> Galeri foto</p>
            <h1 id="gallery-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">Momen yang layak <span className="italic text-primary">disimpan.</span></h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Potret saya di berbagai tempat dan momen. Ketuk foto untuk melihat lebih dekat.</p>
          </div>
          <a href="https://www.instagram.com/nasutionboy/" target="_blank" rel="noreferrer" aria-label="Buka Instagram Nasution Boy" className="shrink-0 rounded-full border border-border p-3 text-primary transition-colors hover:bg-secondary"><ArrowUpRight className="h-5 w-5" aria-hidden="true" /></a>
        </div>
        <div className="mt-6 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4" role="region" aria-label="Galeri foto">
          {GALLERY_POSTS.map((post) => {
            const cover = post.photos[0];
            if (!cover) return null;
            return (
              <button key={post.code} type="button" aria-label={`Lihat foto: ${post.title}`} onClick={() => { setSelectedCode(post.code); setPhotoIndex(0); }} className="group mb-5 block w-full cursor-pointer break-inside-avoid text-left">
                <div style={{ aspectRatio: `${cover.width} / ${cover.height}` }} className="relative overflow-hidden rounded-2xl bg-secondary">
                  <img src={cover.thumb} srcSet={`${cover.thumb} 400w, ${cover.src} ${cover.width}w`} sizes="(min-width: 1024px) 270px, (min-width: 640px) 31vw, 46vw" width={cover.width} height={cover.height} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]" />
                  {post.photos.length > 1 && <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1.5 text-xs font-medium text-foreground"><Images className="h-3.5 w-3.5" aria-hidden="true" /> Album foto</span>}
                </div>
                <p className="mt-3 line-clamp-2 font-sans text-sm font-semibold leading-5">{post.title}</p>
              </button>
            );
          })}
        </div>
      </div>
      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelectedCode(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-3xl rounded-2xl p-4 sm:p-6">
          <DialogTitle className="pr-8 text-base leading-6">{selected?.title}</DialogTitle>
          <DialogDescription className="sr-only">Foto dari postingan Instagram Nasution Boy. Gunakan tombol sebelumnya dan berikutnya untuk melihat isi album.</DialogDescription>
          {photo && <img src={photo.src} width={photo.width} height={photo.height} alt={selected?.title ?? "Foto Nasution Boy"} decoding="async" className="mx-auto h-auto max-h-[65svh] w-auto max-w-full rounded-xl" />}
          {selected && <div className="flex items-center justify-between gap-3">
            <a href={selected.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-primary">Lihat postingan <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            {selected.photos.length > 1 && <div className="flex items-center gap-3">
              <button type="button" aria-label="Foto sebelumnya" disabled={photoIndex === 0} onClick={() => setPhotoIndex((index) => index - 1)} className="cursor-pointer rounded-full border border-border p-2 disabled:cursor-default disabled:opacity-30"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
              <span className="text-xs text-muted-foreground" aria-live="polite">{photoIndex + 1} / {selected.photos.length}</span>
              <button type="button" aria-label="Foto berikutnya" disabled={photoIndex === selected.photos.length - 1} onClick={() => setPhotoIndex((index) => index + 1)} className="cursor-pointer rounded-full border border-border p-2 disabled:cursor-default disabled:opacity-30"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
            </div>}
          </div>}
        </DialogContent>
      </Dialog>
    </section>
  );
}