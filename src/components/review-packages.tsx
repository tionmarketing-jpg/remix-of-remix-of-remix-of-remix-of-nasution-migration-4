import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Film, Mic, Plus } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { CAMPAIGN } from "@/components/campaign-banner";
import { Button } from "@/components/ui/button";
import { glideScrollTo } from "@/lib/glide-scroll";
import { REVIEW_ADDITIONAL, REVIEW_TEAM_ADDITIONAL, REVIEW_BONUSES, REVIEW_PACKAGES, bonusFreeTerms, formatReviewPrice, type ReviewBonusId } from "@/lib/review-packages";
import { cn } from "@/lib/utils";

/** What every package includes, before its bonus. */
const INCLUDED = [CAMPAIGN.steps[0], CAMPAIGN.steps[1]];
const INTERVAL = 4500; // ms each package stays in front on phones
const RESUME_DELAY = 6000; // ms of quiet after the visitor touches the row
const COUNT = REVIEW_PACKAGES.length;
/** The row holds three sets of the cards (copy, real, copy) so it can loop without a visible jump back. */
const SETS = [-1, 0, 1] as const;

/** The bonus name itself opens its example page, so a card needs no separate "lihat contoh" link. */
function BonusLink({ id }: { id: ReviewBonusId }) {
  const bonus = REVIEW_BONUSES[id];
  return (
    <Link
      to={bonus.example}
      className="creator-pack-accent underline decoration-1 underline-offset-4 transition-opacity hover:opacity-75"
    >
      {bonus.label}
    </Link>
  );
}

/** The free-period badge of a bonus. Cards that offer a choice print it once, not once per bonus. */
function BonusFreeBadge({ id }: { id: ReviewBonusId }) {
  const free = bonusFreeTerms(id);
  if (!free) return null;
  return (
    <span className="creator-pack-free rounded-full px-2 py-0.5 uppercase tracking-wide">
      Gratis {free.years} tahun
    </span>
  );
}

/** The link to a bonus's own rules page; `label` names the bonus so a choice stays unambiguous. */
function BonusFreeLink({ id, label = false }: { id: ReviewBonusId; label?: boolean }) {
  const free = bonusFreeTerms(id);
  if (!free) return null;
  return (
    <Link
      to={free.terms}
      className="creator-pack-accent underline decoration-1 underline-offset-4 transition-opacity hover:opacity-75"
    >
      {label ? `Lihat aturan ${REVIEW_BONUSES[id].label}` : "Lihat aturannya"}
    </Link>
  );
}

/** One free-period badge for a card that offers a choice between several bonuses. */
function BonusFreeBadgeOnce({ ids }: { ids: readonly ReviewBonusId[] }) {
  const first = ids.find((id) => bonusFreeTerms(id));
  return first ? <BonusFreeBadge id={first} /> : null;
}

/**
 * Home section with review packages as pricing-style boxes: a swipeable row on phones, two columns from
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
        // Only a row that actually scrolls (phones) takes turns; the wider grid stays put.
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
            Ceritakan usahamu, <span className="italic text-primary">pilih paket yang pas.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Mulai dari {formatReviewPrice(REVIEW_PACKAGES[0].price)} untuk video cinematic tanpa voice over.
            Ingin review dengan narasi suara dan bonus untuk usahamu? Pilih Cerita, Etalase, atau Puncak.
          </p>
        </div>

        <ol
          ref={trackRef}
          className="-mx-6 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-6 pb-3 pt-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 xl:grid-cols-4"
          tabIndex={0}
          aria-label="Paket review"
        >
          {SETS.flatMap((set) => REVIEW_PACKAGES.map((pack, i) => {
            const copy = set !== 0;
            const top = i === REVIEW_PACKAGES.length - 1;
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
                    <p className="mt-4 flex items-baseline gap-1 whitespace-nowrap font-semibold tabular-nums">
                      <span className="text-sm">Rp</span>
                      <span className="text-3xl">{new Intl.NumberFormat("id-ID").format(pack.price)}</span>
                    </p>
                    <p className="mt-1 text-xs opacity-80">per paket</p>
                    <p className="creator-pack-accent mt-1 text-sm font-semibold italic">
                      {pack.tagline}
                    </p>
                    <p className="mt-3 min-h-12 text-sm leading-6 opacity-85">{pack.summary}</p>

                    <Button asChild className="creator-pack-button mt-5 w-full shadow-none">
                      <Link to="/kerja-sama" search={{ paket: pack.id }} hash="formulir" aria-label={`Pilih ${pack.name}`}>
                        Pilih paket ini <ArrowRight />
                      </Link>
                    </Button>

                    <div className="creator-pack-rule mt-6 border-t pt-5">
                      <p className="creator-pack-accent text-[0.6875rem] font-bold uppercase">
                        Yang kamu dapat
                      </p>
                      <ul className="mt-3 grid gap-2.5 text-sm leading-6">
                        <li className="flex items-start gap-2.5 font-semibold">
                          {pack.voiceOver ? <Mic className="creator-pack-accent mt-1 h-4 w-4 shrink-0" aria-hidden="true" /> : <Film className="creator-pack-accent mt-1 h-4 w-4 shrink-0" aria-hidden="true" />}
                          <span>{pack.voiceOver ? "Video review dengan voice over" : "Video cinematic tanpa voice over"}</span>
                        </li>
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
                        {pack.pick === "one" ? (
                          <li className="flex items-start gap-2.5 font-bold">
                            <Check
                              className="creator-pack-accent mt-1 h-4 w-4 shrink-0"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                            <span>
                              Bonus:{" "}
                              {pack.bonuses.map((id, n) => (
                                <span key={id}>
                                  {n > 0 && " atau "}
                                  <BonusLink id={id} />
                                </span>
                              ))}
                              <span className="block text-xs font-medium opacity-80">
                                Pilih salah satu
                              </span>
                              <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
                                <BonusFreeBadgeOnce ids={pack.bonuses} />
                                {pack.bonuses.map((id) => (
                                  <BonusFreeLink key={id} id={id} label />
                                ))}
                              </span>
                            </span>
                          </li>
                        ) : (
                          pack.bonuses.map((id) => (
                            <li key={id} className="flex items-start gap-2.5 font-bold">
                              <Check
                                className="creator-pack-accent mt-1 h-4 w-4 shrink-0"
                                strokeWidth={3}
                                aria-hidden="true"
                              />
                              <span>
                                Bonus: <BonusLink id={id} />
                                <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
                                  <BonusFreeBadge id={id} />
                                  <BonusFreeLink id={id} />
                                </span>
                              </span>
                            </li>
                          ))
                        )}
                        {pack.mediaCollab > 0 && (
                          <li className="flex items-start gap-2.5 font-bold">
                            <Check className="creator-pack-accent mt-1 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden="true" />
                            <span>Bonus: {REVIEW_ADDITIONAL.label}<span className="block text-xs font-medium opacity-80">Sudah termasuk dalam paket</span></span>
                          </li>
                        )}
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
            <Button
              key={pack.id}
              type="button"
              aria-label={`Tampilkan ${pack.name}`}
              aria-current={active === i ? "true" : undefined}
              onClick={() => show(i)}
              variant="ghost"
              className="grid h-8 min-w-8 place-items-center px-1 hover:bg-transparent"
            >
              <span
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  active === i ? "w-7 bg-primary" : "w-2 bg-primary/35",
                )}
                aria-hidden="true"
              />
            </Button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border py-5">
          <div className="flex items-start gap-3">
            <Plus className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold">Tambahan · {REVIEW_ADDITIONAL.label}</h3>
              <p className="mt-1 max-w-lg text-xs leading-6 text-muted-foreground">Bisa ditambahkan ke paket pilihanmu. Puncak sudah termasuk collab 1 media.</p>
            </div>
          </div>
          <p className="text-xl font-bold tabular-nums">+ {formatReviewPrice(REVIEW_ADDITIONAL.price)}<span className="mt-1 block text-xs font-normal text-muted-foreground">per tambahan 1 media</span></p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border py-5">
          <div className="flex items-start gap-3">
            <Plus className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold">Tambahan · {REVIEW_TEAM_ADDITIONAL.label}</h3>
              <p className="mt-1 max-w-lg text-xs leading-6 text-muted-foreground">{REVIEW_TEAM_ADDITIONAL.note}</p>
            </div>
          </div>
          <p className="text-xl font-bold tabular-nums">+ {formatReviewPrice(REVIEW_TEAM_ADDITIONAL.price)}<span className="mt-1 block text-xs font-normal text-muted-foreground">per orang</span></p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 py-6">
          <div className="max-w-xl">
            <h3 className="font-display text-xl">Punya penawaran lain?</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Ajukan kerja sama sesuai kebutuhanmu. Isi formulir, lalu tempel teksnya dan tambahkan detail penawaranmu di DM Instagram @nasutionboy sebelum dikirim.
            </p>
          </div>
          <Button asChild variant="bronze" size="hero">
            <Link to="/kerja-sama" hash="formulir">
              Ajukan penawaran <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
