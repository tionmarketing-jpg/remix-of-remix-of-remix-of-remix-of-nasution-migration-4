import { useEffect, useRef, useState } from "react";

import { CampaignBanner } from "@/components/campaign-banner";
import { MenuBookBanner } from "@/components/menu-book-mock";
import { MenuPdfBanner } from "@/components/menu-pdf-mock";
import { Button } from "@/components/ui/button";
import { glideScrollTo } from "@/lib/glide-scroll";
import { cn } from "@/lib/utils";

const SLIDES = ["Link Bio", "Menu Digital", "Menu PDF"] as const;
const INTERVAL = 5500; // ms each card stays before the next one slides in
const RESUME_DELAY = 8000; // ms of quiet after the visitor touches the slider
const SLIDE_CLASS = "flex w-full shrink-0 snap-center [&>div]:flex [&>div>div]:w-full";

/**
 * The link-bio and menu-book preview cards as one slider that takes turns. It is a native scroller moved by script,
 * so a swipe always wins; choosing a card with the buttons below stops the turns for good, and nothing moves on its
 * own under reduced motion.
 */
export function BonusPreviewSlider({ className = "" }: { className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stoppedRef = useRef(false);
  const [active, setActive] = useState(0);

  const show = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) track.scrollTo({ left: index * track.clientWidth, behavior: "instant" });
    else glideScrollTo(track, index * track.clientWidth, 700);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const current = () => Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
    const onScroll = () => setActive(current());
    track.addEventListener("scroll", onScroll, { passive: true });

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
        ? new IntersectionObserver(([entry]) => (visible = entry?.isIntersecting ?? false), { threshold: 0.4 })
        : null;
    observer?.observe(track);

    if (observer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = window.setInterval(() => {
        if (stoppedRef.current || !visible || Date.now() < resumeAt) return;
        glideScrollTo(track, ((current() + 1) % SLIDES.length) * track.clientWidth, 1000);
      }, INTERVAL);
    }
    return () => {
      window.clearInterval(timer);
      observer?.disconnect();
      track.removeEventListener("scroll", onScroll);
      for (const name of events) track.removeEventListener(name, park);
    };
  }, []);

  return (
    <div className={className}>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory items-stretch overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
      >
        <CampaignBanner className={SLIDE_CLASS} />
        <MenuBookBanner peek className={SLIDE_CLASS} />
        <MenuPdfBanner className={SLIDE_CLASS} />
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2 px-4">
        {SLIDES.map((label, i) => (
          <Button
            variant="ghost"
            key={label}
            type="button"
            aria-current={active === i ? "true" : undefined}
            onClick={() => {
              stoppedRef.current = true;
              show(i);
            }}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition",
              active === i ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card text-foreground hover:bg-secondary",
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", active === i ? "bg-bronze-soft" : "bg-primary")} aria-hidden="true" />
            <span className="sr-only">Tampilkan contoh </span>
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
