import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import type { CSSProperties } from "react";

import { CAMPAIGN } from "@/components/campaign-banner";
import { Button } from "@/components/ui/button";
import { REVIEW_BONUSES, REVIEW_PACKAGES } from "@/lib/review-packages";
import { cn } from "@/lib/utils";

/** What every package includes, before its bonus. */
const INCLUDED = [CAMPAIGN.steps[0], CAMPAIGN.steps[1]];

/**
 * Home section with the three review packages as pricing-style boxes: a swipeable row on phones, three columns from
 * tablet up. It never moves on its own.
 */
export function ReviewPackages({ className = "" }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="packages-title">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase text-primary">Paket review</p>
          <h2 id="packages-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
            Satu review, <span className="italic text-primary">bonusnya kamu yang pilih.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Setiap usaha yang direview Tion tidak pulang dengan video saja. Ada tiga paket, masing-masing membawa bonus
            yang berbeda. Tinggal pilih yang paling pas untuk usahamu.
          </p>
        </div>

        <ol
          className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 pb-3 pt-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0"
          tabIndex={0}
          aria-label="Paket review"
        >
          {REVIEW_PACKAGES.map((pack, i) => {
            const top = i === REVIEW_PACKAGES.length - 1;
            const bonusLines =
              pack.pick === "one"
                ? [pack.bonuses.map((id) => REVIEW_BONUSES[id].label).join(" atau ")]
                : pack.bonuses.map((id) => REVIEW_BONUSES[id].label);
            return (
              <li
                key={pack.id}
                className={cn(
                  "creator-reveal relative flex w-[82%] max-w-sm shrink-0 snap-start flex-col rounded-3xl border p-6 md:w-auto md:max-w-none",
                  top ? "border-ink bg-ink text-ink-foreground shadow-xl" : "border-border bg-card",
                )}
                style={{ "--creator-delay": `${i * 90}ms` } as CSSProperties}
              >
                {top && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-bronze-soft px-3 py-1 text-[0.6875rem] font-bold uppercase text-ink shadow-md">
                    Paling lengkap
                  </span>
                )}
                <h3 className="font-display text-3xl leading-tight">{pack.name}</h3>
                <p className={cn("mt-1 text-sm font-semibold italic", top ? "text-bronze-soft" : "text-primary")}>{pack.tagline}</p>
                <p className={cn("mt-3 min-h-12 text-sm leading-6", top ? "opacity-85" : "text-muted-foreground")}>{pack.summary}</p>

                <Button asChild variant={top ? "bronze" : "default"} className="mt-5 w-full">
                  <Link to="/kerja-sama" hash="formulir" aria-label={`Pilih ${pack.name}`}>
                    Pilih paket ini <ArrowRight />
                  </Link>
                </Button>

                <div className={cn("mt-6 border-t pt-5", top ? "border-ink-foreground/15" : "border-border")}>
                  <p className={cn("text-[0.6875rem] font-bold uppercase", top ? "text-bronze-soft" : "text-primary")}>Yang kamu dapat</p>
                  <ul className="mt-3 grid gap-2.5 text-sm leading-6">
                    {INCLUDED.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className={cn("mt-1 h-4 w-4 shrink-0", top ? "text-bronze-soft" : "text-primary")} strokeWidth={3} aria-hidden="true" />
                        <span className={top ? "opacity-90" : ""}>{line}</span>
                      </li>
                    ))}
                    {bonusLines.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 font-bold">
                        <Check className={cn("mt-1 h-4 w-4 shrink-0", top ? "text-bronze-soft" : "text-primary")} strokeWidth={3} aria-hidden="true" />
                        <span>
                          Bonus: {line}
                          {pack.pick === "one" && <span className="block text-xs font-medium opacity-75">Pilih salah satu</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-1 text-center text-xs text-muted-foreground md:hidden">Geser ke samping untuk melihat paket lain</p>
      </div>
    </section>
  );
}
