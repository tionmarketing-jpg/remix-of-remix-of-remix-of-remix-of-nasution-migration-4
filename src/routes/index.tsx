import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Handshake, Images } from "lucide-react";

import heroVideo from "@/assets/local/hero-review-animasi.mp4";
import heroVideoSmall from "@/assets/local/hero-review-animasi-480.mp4";
import heroPoster from "@/assets/local/hero-review-animasi-poster.webp";
import kulinerIllustration from "@/assets/local/illustration-kuliner.webp";
import penginapanIllustration from "@/assets/local/illustration-penginapan.webp";
import umkmIllustration from "@/assets/local/illustration-umkm.webp";
import wisataIllustration from "@/assets/local/illustration-wisata.webp";
import { AboutSection } from "@/components/about-section";
import { BonusPreviewSlider } from "@/components/bonus-preview-slider";
import { CampaignHeroTeaser } from "@/components/campaign-banner";
import { ReelCard } from "@/components/review-browser";
import { ReviewPackages } from "@/components/review-packages";
import { ReviewCategoryMarquee } from "@/components/review-category-marquee";
import { SiteHeader, SiteShell } from "@/components/site-shell";
import { InstagramIcon, ThreadsIcon, TikTokIcon } from "@/components/social-icons";
import { Button } from "@/components/ui/button";
import { REVIEW_REELS } from "@/data/review-reels";
import { IG_CHANNEL_URL, IG_DM_URL, IG_PROFILE_URL, THREADS_URL, TIKTOK_URL } from "@/lib/site-links";

const REVIEW_CATEGORIES = [
  {
    title: "Kuliner & Kafe",
    description: "Rasa lokal & tempat ngopi.",
    image: kulinerIllustration,
  },
  {
    title: "Tempat Wisata",
    description: "Alam & destinasi liburan.",
    image: wisataIllustration,
  },
  {
    title: "Hotel & Penginapan",
    description: "Hotel, villa & glamping.",
    image: penginapanIllustration,
  },
  {
    title: "Produk & UMKM",
    description: "Produk lokal & usaha pilihan.",
    image: umkmIllustration,
  },
];

// The home page only previews the newest reviews; the full list lives on /review.
const LATEST_REELS = REVIEW_REELS.slice(0, 8);

const SHORTCUTS = [
  {
    to: "/galeri",
    icon: Images,
    title: "Galeri foto",
    description: "Potret saya di berbagai tempat dan momen.",
  },
  {
    to: "/kerja-sama",
    icon: Handshake,
    title: "Kerja sama brand",
    description: "Format konten, keunggulan, dan formulir pengajuan.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      {
        name: "description",
        content:
          "Nasution Boy adalah kreator review kuliner, wisata, penginapan, dan UMKM di Jawa Barat. Jalan, cobain, terus ceritain apa adanya.",
      },
      { property: "og:title", content: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      {
        property: "og:description",
        content:
          "Nasution Boy adalah kreator review kuliner, wisata, penginapan, dan UMKM di Jawa Barat. Jalan, cobain, terus ceritain apa adanya.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      // The banner poster is the first thing painted, so it is fetched ahead of everything else.
      { rel: "preload", as: "image", href: heroPoster, fetchPriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Nasution Boy",
          alternateName: "Tion",
          description: "Kreator review kuliner, wisata, penginapan, dan UMKM di Jawa Barat.",
          sameAs: [IG_PROFILE_URL, TIKTOK_URL, THREADS_URL],
          knowsAbout: ["Kuliner Jawa Barat", "Tempat wisata Jawa Barat", "Hotel dan penginapan", "Produk UMKM"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    // Autoplay is skipped for visitors who ask for reduced motion; the poster stays.
    const video = heroVideoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    if (!("IntersectionObserver" in window)) return;
    // Stop decoding the banner video once it is scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <SiteShell overlayHeader>
      <section className="creator-hero relative isolate overflow-hidden bg-ink text-ink-foreground">
        <video
          ref={heroVideoRef}
          poster={heroPoster}
          width={1280}
          height={720}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Animasi kartun lucu Nasution Boy berambut keriting sedang mencicipi ayam dan nasi di restoran"
          className="creator-hero-image absolute inset-0 -z-20 h-full w-full object-cover"
        >
          {/* Phones get a lighter 480p copy so the page opens faster on mobile data. */}
          <source media="(max-width: 767px)" src={heroVideoSmall} type="video/mp4" />
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="creator-hero-overlay absolute inset-0 -z-10" />
        <div className="creator-hero-light pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

        <SiteHeader overlay />

        <div
          id="konten-utama"
          tabIndex={-1}
          className="creator-hero-content mx-auto max-w-6xl px-6 pb-8 pt-8 min-[400px]:pb-16 min-[400px]:pt-14 sm:pb-24 sm:pt-24 lg:px-8"
        >
          <CampaignHeroTeaser className="mb-4 min-[400px]:mb-6 sm:mb-8" />
          <h1 className="whitespace-nowrap font-logo text-5xl font-bold leading-none min-[400px]:text-6xl sm:text-8xl">
            <span className="creator-wordmark">Nasution Boy</span><span className="text-bronze">.</span>
          </h1>
          <p className="mt-6 max-w-lg font-display text-3xl leading-tight sm:text-4xl">
            Jalan, cobain, terus ceritain
            <br className="hidden sm:block" /> apa adanya.
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed opacity-85">
            Review kuliner, wisata, penginapan &amp; UMKM se-Jawa Barat.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="bronze" size="hero">
              <Link to="/kerja-sama">
                Ajak kerja sama <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="hero">
              <Link to="/review">
                Jelajahi review <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>

        <div className="border-t border-ink-foreground/20 bg-ink/75">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-8">
            <p className="text-xs opacity-75">Kuliner. Wisata. Penginapan. Produk lokal.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline">
                <TikTokIcon className="h-4 w-4" /> TikTok <ArrowUpRight className="h-3 w-3 max-[399px]:hidden" aria-hidden="true" />
              </a>
              <a href={IG_PROFILE_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline">
                <InstagramIcon className="h-4 w-4" /> Instagram <ArrowUpRight className="h-3 w-3 max-[399px]:hidden" aria-hidden="true" />
              </a>
              <a href={THREADS_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline">
                <ThreadsIcon className="h-4 w-4" /> Threads <ArrowUpRight className="h-3 w-3 max-[399px]:hidden" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <BonusPreviewSlider className="pt-10 lg:pt-14" />
      <ReviewPackages className="pt-10 lg:pt-14" />

      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14" aria-labelledby="review-title">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="review-title" className="creator-section-heading text-2xl leading-tight sm:text-3xl">
            Yang saya <span className="italic text-primary">review.</span>
          </h2>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Pilihan tempat dan produk di Jawa Barat, dicoba langsung dan diceritakan apa adanya.
          </p>
        </div>

        <ReviewCategoryMarquee categories={REVIEW_CATEGORIES} />

        <div className="mt-8 flex items-end justify-between gap-4 border-t border-border pt-6">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">Review terbaru</p>
            <h3 className="creator-section-heading mt-2 text-xl leading-tight sm:text-2xl">
              Cerita terbaru, <span className="italic text-primary">langsung dari lokasi.</span>
            </h3>
          </div>
          <Link to="/review" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Lihat semua <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="creator-slider creator-review-slider mt-4"
          role="region"
          aria-label="Review terbaru, geser untuk melihat lebih banyak"
          tabIndex={0}
        >
          {LATEST_REELS.map((reel) => (
            <ReelCard
              key={reel.url}
              reel={reel}
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 32vw, 44vw"
              className="creator-slide basis-[44%] sm:basis-[32%] lg:basis-[23%]"
            />
          ))}
        </div>
      </section>

      <AboutSection contactUrl={IG_DM_URL} />

      <section className="mx-auto max-w-6xl px-6 pt-10 lg:px-8 lg:pt-14" aria-labelledby="channel-title">
        <div className="creator-reveal flex flex-col gap-5 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex min-w-0 items-start gap-4">
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary-foreground/15"
              aria-hidden="true"
            >
              <InstagramIcon className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase opacity-80">Saluran Instagram</p>
              <h2 id="channel-title" className="creator-section-heading mt-1 text-2xl leading-tight sm:text-3xl">
                Gabung <span className="italic">Tion Daily.</span>
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 opacity-90">
                Kabar dan cerita harian dari saya, langsung masuk ke Instagram kamu.
              </p>
            </div>
          </div>
          <Button asChild size="lg" variant="secondary" className="w-full shrink-0 md:w-auto">
            <a href={IG_CHANNEL_URL} target="_blank" rel="noreferrer">
              Gabung sekarang <ArrowUpRight />
            </a>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14" aria-labelledby="shortcut-title">
        <h2 id="shortcut-title" className="creator-section-heading text-2xl leading-tight sm:text-3xl">
          Jelajahi <span className="italic text-primary">lebih jauh.</span>
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {SHORTCUTS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="creator-shortcut flex items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-sans text-base font-semibold">{item.title}</span>
                  <span className="mt-0.5 block text-sm leading-5 text-muted-foreground">{item.description}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
