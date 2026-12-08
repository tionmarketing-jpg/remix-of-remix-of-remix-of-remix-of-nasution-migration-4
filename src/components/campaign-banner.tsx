import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Gift } from "lucide-react";

import { LinkBioMock } from "@/components/link-bio-mock";
import { Button } from "@/components/ui/button";

/** Campaign name and bonus as worded by the owner; keep both in one place so every page says the same thing. */
export const CAMPAIGN = {
  name: "Review bareng Tion",
  bonus: "bonus link bio keren untuk usaha kamu",
  steps: [
    "Usahamu direview langsung oleh Tion",
    "Videonya tayang di TikTok dan Instagram",
    "Bonus: link bio keren untuk usahamu",
  ],
} as const;

/** "Review bareng Tion" campaign card; `className` sets the band around it so it blends with the page it sits on. */
export function CampaignBanner({ className = "" }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="campaign-title">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="creator-reveal relative isolate grid grid-rows-[1fr_auto] overflow-hidden rounded-3xl bg-ink text-ink-foreground md:grid-cols-[minmax(0,1fr)_auto] md:grid-rows-none md:items-center">
          <div
            className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-bronze/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-72 w-72 rounded-full bg-primary/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="min-w-0 p-6 sm:p-8 lg:p-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-bronze-soft px-3 py-1 text-xs font-bold uppercase text-ink">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" /> Link Bio
            </p>
            <h2 id="campaign-title" className="creator-section-heading mt-4 text-3xl leading-tight sm:text-4xl">
              {CAMPAIGN.name},
              <br />
              <span className="italic text-bronze-soft">{CAMPAIGN.bonus}.</span>
            </h2>
            <ul className="mt-5 grid gap-2.5 text-sm leading-6">
              {CAMPAIGN.steps.map((step) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bronze-soft text-ink" aria-hidden="true">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="opacity-90">{step}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" variant="secondary" className="mt-6 w-full sm:w-auto">
              <Link to="/campaign">
                Ikut campaign <ArrowRight />
              </Link>
            </Button>
          </div>

          {/* The example peeks out of the card's bottom edge, so only its top half shows here. */}
          <div className="relative mx-auto h-56 w-full max-w-[17rem] self-end overflow-hidden px-2 md:mx-0 md:mr-10 md:h-80 md:w-64 md:self-end md:px-0 lg:mr-14" aria-hidden="true">
            <LinkBioMock decorative />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Compact campaign teaser for the top of the home banner, so the programme is the first thing a visitor sees. */
export function CampaignHeroTeaser({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/campaign"
      className={`group inline-flex max-w-full items-center gap-3 rounded-2xl border border-bronze-soft/60 bg-ink/70 py-2 pl-2 pr-4 text-left text-ink-foreground shadow-lg backdrop-blur-md transition hover:border-bronze-soft hover:bg-ink/85 ${className}`}
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-bronze-soft text-ink">
        <Gift className="h-5 w-5" aria-hidden="true" />
        <span className="absolute -right-1 -top-1 flex h-3 w-3" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-bronze-soft opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-ink bg-bronze-soft" />
        </span>
      </span>
      <span className="min-w-0">
        <span className="block text-[0.6875rem] font-bold uppercase text-bronze-soft"><span className="max-[399px]:hidden">Program baru · </span>{CAMPAIGN.name}</span>
        <span className="block text-sm font-semibold leading-snug sm:text-base">{CAMPAIGN.bonus.charAt(0).toUpperCase() + CAMPAIGN.bonus.slice(1)}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}
