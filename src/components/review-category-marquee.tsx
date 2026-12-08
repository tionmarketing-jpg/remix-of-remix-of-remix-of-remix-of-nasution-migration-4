import { useEffect, useRef } from "react";

export type ReviewCategory = { title: string; description: string; image: string };

// Four copies of the list: the row loops after exactly half its width, so the loop is seamless on wide screens too.
const COPIES = [0, 1, 2, 3];

const SPEED = 42; // px per second
const RESUME_DELAY = 1600; // ms of quiet after the visitor lets go

export function ReviewCategoryMarquee({ categories }: { categories: ReviewCategory[] }) {
  const listRef = useRef<HTMLDivElement>(null);

  // The row is a real scroller moved by script, so a finger, mouse drag or trackpad always wins over the autoplay.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const loop = () => list.scrollWidth / 2;
    const wrap = () => {
      const half = loop();
      if (half <= 0) return;
      if (list.scrollLeft >= half) list.scrollLeft -= half;
      else if (list.scrollLeft <= 0) list.scrollLeft += half;
    };

    const auto = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let held = false;
    let visible = true;
    let resumeAt = 0;
    let velocity = 0;
    let position = list.scrollLeft;
    let last = 0;
    let frame = 0;
    let drag: { x: number; left: number } | null = null;

    const hold = () => {
      held = true;
      velocity = 0;
    };
    const release = () => {
      held = false;
      resumeAt = performance.now() + RESUME_DELAY;
    };
    const touched = () => {
      resumeAt = performance.now() + RESUME_DELAY;
      velocity = 0;
    };
    const onScroll = () => {
      // Scrolling done by the visitor (not by the autoplay) keeps the row parked a little longer.
      if (Math.abs(list.scrollLeft - position) > 2) {
        touched();
        wrap();
        position = list.scrollLeft;
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      hold();
      if (event.pointerType === "mouse" && event.button === 0) drag = { x: event.clientX, left: list.scrollLeft };
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!drag) return;
      const half = loop();
      const next = drag.left - (event.clientX - drag.x);
      list.scrollLeft = half > 0 ? ((next % half) + half) % half : next;
      position = list.scrollLeft;
    };
    const onPointerUp = () => {
      drag = null;
      release();
    };

    const tick = (now: number) => {
      const elapsed = last ? Math.min(now - last, 64) : 0;
      last = now;
      if (auto && visible && !held && now >= resumeAt) {
        // Ease back up to speed so the row never jerks when it starts again.
        velocity += (SPEED - velocity) * Math.min(1, elapsed / 500);
        position += (velocity * elapsed) / 1000;
        const half = loop();
        if (half > 0 && position >= half) position -= half;
        list.scrollLeft = position;
      } else {
        position = list.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            visible = entry?.isIntersecting ?? true;
          })
        : null;
    observer?.observe(list);

    list.addEventListener("scroll", onScroll, { passive: true });
    list.addEventListener("pointerdown", onPointerDown);
    list.addEventListener("touchstart", hold, { passive: true });
    list.addEventListener("touchend", release, { passive: true });
    list.addEventListener("touchcancel", release, { passive: true });
    list.addEventListener("wheel", touched, { passive: true });
    list.addEventListener("mouseenter", hold);
    list.addEventListener("mouseleave", onPointerUp);
    list.addEventListener("focus", hold);
    list.addEventListener("blur", release);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      list.removeEventListener("scroll", onScroll);
      list.removeEventListener("pointerdown", onPointerDown);
      list.removeEventListener("touchstart", hold);
      list.removeEventListener("touchend", release);
      list.removeEventListener("touchcancel", release);
      list.removeEventListener("wheel", touched);
      list.removeEventListener("mouseenter", hold);
      list.removeEventListener("mouseleave", onPointerUp);
      list.removeEventListener("focus", hold);
      list.removeEventListener("blur", release);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <div className="mt-6">
      <div ref={listRef} className="creator-marquee" role="region" aria-label="Kategori yang saya review" tabIndex={0}>
        <ul className="creator-marquee-track">
          {COPIES.map((copy) =>
            categories.map((item) => (
              <li key={`${copy}-${item.title}`} aria-hidden={copy > 0 || undefined} className="creator-marquee-item">
                <img
                  src={item.image}
                  alt=""
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
                />
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-semibold leading-5 sm:text-base">{item.title}</h3>
                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground sm:text-sm">{item.description}</p>
                </div>
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  );
}
