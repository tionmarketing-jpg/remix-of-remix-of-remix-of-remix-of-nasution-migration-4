import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";

import { REVIEW_REELS } from "@/data/review-reels";

type Reel = (typeof REVIEW_REELS)[number];

const REVIEW_REGIONS = ["Semua", ...Array.from(new Set(REVIEW_REELS.map((reel) => reel.wilayah)))];
const REVIEW_REEL_CATEGORIES = ["Semua", ...Array.from(new Set(REVIEW_REELS.map((reel) => reel.category)))];
const REEL_BATCH = 12;

export function ReelCard({ reel, sizes, className = "" }: { reel: Reel; sizes: string; className?: string }) {
  return (
    <a href={reel.url} target="_blank" rel="noreferrer" className={`creator-reel-card group row-span-4 grid min-w-0 grid-rows-subgrid gap-y-0 ${className}`}>
      <div className="creator-reel-media relative aspect-[9/16] overflow-hidden rounded-xl bg-ink">
        {reel.coverLandscape && (
          <img
            src={reel.coverThumb}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-xl"
          />
        )}
        <img
          src={reel.coverThumb}
          srcSet={`${reel.coverThumb} 320w, ${reel.cover} ${reel.coverWidth}w`}
          sizes={sizes}
          alt={`Sampul review ${reel.title}`}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="relative h-full w-full object-contain object-center"
        />
      </div>
      <h3 className="mt-3 flex items-start justify-between gap-2 font-sans text-sm font-semibold leading-5 text-foreground">
        <span className="line-clamp-2">{reel.title}</span>{" "}
        <ArrowUpRight className="creator-reel-arrow h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      </h3>
      <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold uppercase text-primary">
        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {reel.wilayah} · {reel.category}
      </p>
      <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">{reel.description}</p>
    </a>
  );
}

/** Full review list: category dropdown, region chips and a grid that adds cards as the page is scrolled. */
export function ReviewBrowser() {
  const [activeRegion, setActiveRegion] = useState("Semua");
  const [activeCategory, setActiveCategory] = useState("Semua");
  // Only a first batch of cards is rendered; rendering every reel at once made the page far heavier.
  const [reelCount, setReelCount] = useState(REEL_BATCH);
  const visibleReels = REVIEW_REELS.filter(
    (reel) =>
      (activeRegion === "Semua" || reel.wilayah === activeRegion) &&
      (activeCategory === "Semua" || reel.category === activeCategory),
  );
  const shownReels = visibleReels.slice(0, reelCount);
  const hasMore = reelCount < visibleReels.length;

  const sentinelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setReelCount((count) => count + REEL_BATCH);
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, reelCount]);

  return (
    <div>
      <div className="flex flex-wrap items-start gap-2">
        <select
          aria-label="Saring review berdasarkan kategori"
          value={activeCategory}
          onChange={(event) => {
            setActiveCategory(event.target.value);
            setReelCount(REEL_BATCH);
          }}
          className="creator-chip-select h-9 rounded-full border border-border bg-muted/60 px-3.5 text-xs font-medium text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {REVIEW_REEL_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <div
          role="group"
          aria-label="Saring review berdasarkan wilayah"
          className="creator-chip-row flex min-w-0 flex-1 basis-36 flex-nowrap gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible"
        >
          {REVIEW_REGIONS.map((region) => (
            <button
              key={region}
              type="button"
              aria-pressed={activeRegion === region}
              onClick={() => {
                setActiveRegion(region);
                setReelCount(REEL_BATCH);
              }}
              className="creator-region-pill inline-flex h-9 shrink-0 cursor-pointer items-center rounded-full px-3.5 text-xs font-medium"
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      <h2 className="sr-only">Daftar review</h2>
      <ul
        key={`${activeCategory}-${activeRegion}`}
        aria-label="Daftar review"
        className="creator-filter-group mt-5 grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-5"
      >
        {shownReels.map((reel) => (
          <li key={reel.url} className="row-span-4 grid min-w-0 grid-rows-subgrid gap-y-0">
            <ReelCard reel={reel} sizes="(min-width: 1024px) 270px, (min-width: 640px) 31vw, 46vw" />
          </li>
        ))}
      </ul>
      {hasMore && <div ref={sentinelRef} className="h-px" aria-hidden="true" />}
      {visibleReels.length === 0 && (
        <p className="mt-6 py-6 text-sm text-muted-foreground">Belum ada review untuk filter ini, coba pilih yang lain.</p>
      )}
    </div>
  );
}
