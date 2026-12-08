import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Download } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import menuPdfSample from "@/assets/local/contoh-buku-menu-sunda.pdf";
import { CAMPAIGN } from "@/components/campaign-banner";
import { Button } from "@/components/ui/button";
import { glideScrollTo } from "@/lib/glide-scroll";
import { REVIEW_BONUSES, REVIEW_PACKAGES } from "@/lib/review-packages";
import { cn } from "@/lib/utils";

/** What every package includes, before its bonus. */
const INCLUDED = [CAMPAIGN.steps[0], CAMPAIGN.steps[1]];
const INTERVAL = 4500; // ms each package stays in front on phones
const RESUME_DELAY = 6000; // ms of quiet after the visitor touches the row
const COUNT = REVIEW_PACKAGES.length;
/** The row holds three sets of the cards (copy, real, copy) so it can loop without a visible jump back. */
const SETS = [-1, 0, 1] as const;

/**
 * Home section with the three review packages as pricing-style boxes: a swipeable row on phones, three columns from
 * tablet up. On phones the row takes turns by itself and never runs out: copies of the cards sit on both sides and
 * the row hops back to the real set once it rests on a copy, which looks identical. It is a native scroller moved by
 * script, so a swipe always wins; touching it only pauses the turns, and nothing moves on its own under reduced motion.
 */
export function ReviewPackages({ className = "" }: { className?: string }) {
  const trackRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  /** Scroll position that puts card `index` in the middle of the row. */
  const leftFor = (track: HTMLElement, index: number) => {
    const card = track.children[index];
    if (!card) return 0;
    const box = card.getBoundingClientRect();
    return (
      track.scrollLeft +
      box.left -
      track.getBoundingClientRect().left -
      (track.clientWidth - box.width) / 2
    );
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const current = () => {
      const middle = track.getBoundingClientRect().left + track.clientWidth / 2;
      let best = 0;
      let bestGap = Infinity;
      Array.from(track.children).forEach((card, i) => {
        const box = card.getBoundingClientRect();
        const gap = Math.abs(box.left + box.width / 2 - middle);
        if (gap < bestGap) {
          bestGap = gap;
          best = i;
        }
      });
      return best;
    };
    const scrolls = () => track.scrollWidth > track.clientWidth + 1;
    /** Resting on a copy: hop to the same card in the real set, keeping the exact offset. */
    const normalize = () => {
      if (!scrolls()) return;
      const i = current();
      if (i >= COUNT && i < COUNT * 2) return;
      const left = track.scrollLeft + leftFor(track, COUNT + (i % COUNT)) - leftFor(track, i);
      track.scrollTo({ left, behavior: "instant" });
    };
    let settle = 0;
    const onScroll = () => {
      setActive(current() % COUNT);
      window.clearTimeout(settle);
      settle = window.setTimeout(normalize, 140);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", normalize);
    if (scrolls()) track.scrollTo({ left: leftFor(track, COUNT), behavior: "instant" });

    let timer = 0;
    let visible = false;
    let resumeAt = 0;
    const park = () => {
      resumeAt = Date.now() + RESUME_DELAY;
    };
    const events = ["pointerdown", "touchstart", "wheel", "keydown", "focusin"] as const;
    for (const name of events) track.addEventListener(name, park, { passive: true });

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => (visible = entry?.isIntersecting ?? false), {
            threshold: 0.4,
          })
        : null;
    observer?.observe(track);

    if (observer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = window.setInterval(() => {
        // Only a row that actually scrolls (phones) takes turns; the three-column grid stays put.
        if (!visible || Date.now() < resumeAt || !scrolls()) return;
        normalize();
        glideScrollTo(track, leftFor(track, Math.min(current() + 1, track.children.length - 1)));
      }, INTERVAL);
    }
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(settle);
      observer?.disconnect();
      window.removeEventListener("resize", normalize);
      track.removeEventListener("scroll", onScroll);
      for (const name of events) track.removeEventListener(name, park);
    };
  }, []);

  const show = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) track.scrollTo({ left: leftFor(track, COUNT + index), behavior: "instant" });
    else glideScrollTo(track, leftFor(track, COUNT + index), 600);
  };

  return (
    <section className={className} aria-labelledby="packages-title">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase text-primary">Paket review</p>
          <h2
            id="packages-title"
            className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl"
          >
            Satu review, <span className="italic text-primary">bonusnya kamu yang pilih.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Setiap usaha yang direview Tion tidak pulang dengan video saja. Ada tiga paket,
            masing-masing membawa bonus yang berbeda. Tinggal pilih yang paling pas untuk usahamu.
          </p>
        </div>

        <ol
          ref={trackRef}
          className="-mx-6 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-6 pb-3 pt-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0"
          tabIndex={0}
          aria-label="Paket review"
        >
          {SETS.flatMap((set) => REVIEW_PACKAGES.map((pack, i) => {
            const copy = set !== 0;
            const top = i === REVIEW_PACKAGES.length - 1;
            const bonusLines =
              pack.pick === "one"
                ? [pack.bonuses.map((id) => REVIEW_BONUSES[id].label).join(" atau ")]
                : pack.bonuses.map((id) => REVIEW_BONUSES[id].label);
            return (
              <li
                key={`${set}-${pack.id}`}
                inert={copy}
                aria-hidden={copy ? "true" : undefined}
                className={cn(
                  "creator-reveal w-[84%] max-w-sm shrink-0 snap-center md:w-auto md:max-w-none",
                  copy ? "flex md:hidden" : "flex",
                )}
                style={
                  {
                    "--creator-delay": `${i * 90}ms`,
                    "--pack-delay": `${i * -1.6}s`,
                  } as CSSProperties
                }
              >
                <div
                  data-tone={pack.id}
                  className={cn(
                    "creator-pack flex w-full transition-transform duration-700 ease-out will-change-transform",
                    active !== i && "max-md:scale-[0.93]",
                  )}
                >
                  <span className="creator-pack-ring" aria-hidden="true" />
                  <div className="creator-pack-body relative flex w-full flex-col p-6">
                    {top && (
                      <span className="creator-pack-chip absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[0.6875rem] font-bold uppercase shadow-md">
                        Paling lengkap
                      </span>
                    )}
                    <h3 className="font-display text-3xl leading-tight">{pack.name}</h3>
                    <p className="creator-pack-accent mt-1 text-sm font-semibold italic">
                      {pack.tagline}
                    </p>
                    <p className="mt-3 min-h-12 text-sm leading-6 opacity-85">{pack.summary}</p>

                    <Button asChild className="creator-pack-button mt-5 w-full shadow-none">
                      <Link to="/kerja-sama" hash="formulir" aria-label={`Pilih ${pack.name}`}>
                        Pilih paket ini <ArrowRight />
                      </Link>
                    </Button>

                    <div className="creator-pack-rule mt-6 border-t pt-5">
                      <p className="creator-pack-accent text-[0.6875rem] font-bold uppercase">
                        Yang kamu dapat
                      </p>
                      <ul className="mt-3 grid gap-2.5 text-sm leading-6">
                        {INCLUDED.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <Check
                              className="creator-pack-accent mt-1 h-4 w-4 shrink-0"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                        {bonusLines.map((line) => (
                          <li key={line} className="flex items-start gap-2.5 font-bold">
                            <Check
                              className="creator-pack-accent mt-1 h-4 w-4 shrink-0"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                            <span>
                              Bonus: {line}
                              {pack.pick === "all" && line === REVIEW_BONUSES.menuPdf.label && (
                                <span className="mt-1 grid gap-1.5">
                                  <a
                                    href={menuPdfSample}
                                    target="_blank"
                                    rel="noopener"
                                    className="creator-pack-accent text-xs font-semibold underline underline-offset-4"
                                  >
                                    Lihat contoh buku menu PDF
                                  </a>
                                  <a
                                    href={menuPdfSample}
                                    download="Buku-Menu-Sunda-Dapur-Ambu.pdf"
                                    className="creator-pack-accent inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4"
                                  >
                                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                                    Unduh PDF · 4 halaman
                                  </a>
                                </span>
                              )}
                              {pack.pick === "one" && (
                                <span className="block text-xs font-medium opacity-80">
                                  Pilih salah satu
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          }))}
        </ol>
        <div className="mt-1 flex justify-center md:hidden">
          {REVIEW_PACKAGES.map((pack, i) => (
            <button
              key={pack.id}
              type="button"
              aria-label={`Tampilkan ${pack.name}`}
              aria-current={active === i ? "true" : undefined}
              onClick={() => show(i)}
              className="grid h-8 min-w-8 place-items-center px-1"
            >
              <span
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  active === i ? "w-7 bg-primary" : "w-2 bg-primary/35",
                )}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
