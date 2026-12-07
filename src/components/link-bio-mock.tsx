import { Clock, MapPin, MessageCircle, Play, UtensilsCrossed } from "lucide-react";

import cupPoster from "@/assets/local/linkbio/cup-poster.webp";
import logoKopiKarsa from "@/assets/local/linkbio/logo-kopi-karsa.webp";
import { InstagramIcon, TikTokIcon } from "@/components/social-icons";
import { REVIEW_REELS } from "@/data/review-reels";

/** Made-up business shown in the example; it is a sample, not a real client. */
export const LINK_BIO_SAMPLE = {
  name: "Kopi Karsa",
  handle: "@kopikarsa",
  tagline: "Kopi susu, roti bakar, dan tempat nongkrong di Garut.",
  hours: "Buka setiap hari · 09.00 – 22.00",
  links: [
    { label: "Pesan lewat WhatsApp", icon: MessageCircle, featured: true },
    { label: "Lihat menu & harga", icon: UtensilsCrossed, featured: false },
    { label: "Petunjuk arah ke lokasi", icon: MapPin, featured: false },
  ],
} as const;

const SAMPLE_COVER = REVIEW_REELS.find((reel) => reel.category === "Kuliner & Kafe")?.coverThumb;

/**
 * Example of the bonus link-in-bio page, drawn as a phone screen. It is a picture of a page, not a working one,
 * so nothing in it is focusable; `decorative` hides it from screen readers where nearby text already explains it.
 */
export function LinkBioMock({ decorative = false }: { decorative?: boolean }) {
  return (
    <div
      className="creator-linkbio mx-auto w-full max-w-[17rem] rounded-[2.25rem] border border-ink-foreground/25 bg-ink p-2 shadow-2xl"
      {...(decorative
        ? { "aria-hidden": true }
        : {
            role: "img",
            "aria-label": `Contoh link bio untuk ${LINK_BIO_SAMPLE.name}: logo usaha, jam buka, tombol pesan lewat WhatsApp, menu, petunjuk arah, video review dari Tion, serta tautan Instagram dan TikTok.`,
          })}
    >
      <div className="creator-bean-pattern overflow-hidden rounded-[1.75rem] bg-latte-soft text-foreground">
        <img src={cupPoster} alt="" width={960} height={540} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
        <div className="-mt-7 px-4 pb-5 text-center">
          <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full border-4 border-latte-soft bg-ink shadow-md">
            <img src={logoKopiKarsa} alt="" width={320} height={320} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
          <p className="mt-2 font-logo text-lg font-bold leading-tight">{LINK_BIO_SAMPLE.name}</p>
          <p className="text-[0.6875rem] font-semibold text-primary">{LINK_BIO_SAMPLE.handle}</p>
          <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{LINK_BIO_SAMPLE.tagline}</p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[0.6875rem] font-medium">
            <Clock className="h-3 w-3 text-primary" /> {LINK_BIO_SAMPLE.hours}
          </p>

          <ul className="mt-4 grid gap-2">
            {LINK_BIO_SAMPLE.links.map((link) => (
              <li
                key={link.label}
                className={`flex h-10 items-center gap-2.5 rounded-full px-3.5 text-xs font-semibold ${
                  link.featured ? "bg-primary text-primary-foreground shadow-md" : "border border-border bg-card"
                }`}
              >
                <link.icon className="h-4 w-4 shrink-0" />
                <span className="min-w-0 flex-1 truncate text-left">{link.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-ink p-2 text-left text-ink-foreground">
            <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-primary">
              {SAMPLE_COVER && <img src={SAMPLE_COVER} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />}
              <span className="absolute inset-0 grid place-items-center bg-ink/30">
                <Play className="h-4 w-4 fill-current" />
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[0.625rem] font-bold uppercase text-bronze-soft">Review bareng Tion</p>
              <p className="mt-0.5 text-xs font-semibold leading-4">Tonton videonya</p>
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-3 text-primary">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-secondary">
              <InstagramIcon className="h-4 w-4" />
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-secondary">
              <TikTokIcon className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
