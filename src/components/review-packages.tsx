import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, FileText, Link2 } from "lucide-react";
import { Fragment } from "react";

import { Button } from "@/components/ui/button";
import { REVIEW_BONUSES, REVIEW_PACKAGES, type ReviewBonusId } from "@/lib/review-packages";
import { cn } from "@/lib/utils";

const BONUS_ICONS: Record<ReviewBonusId, typeof FileText> = { menuPdf: FileText, linkBio: Link2, menuBook: BookOpen };

/** Home section explaining the three review packages and the bonus each one brings. */
export function ReviewPackages({ className = "" }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="packages-title">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase text-primary">Paket review</p>
        <h2 id="packages-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
          Satu review, <span className="italic text-primary">bonusnya kamu yang pilih.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          Setiap usaha yang direview Tion tidak pulang dengan video saja. Ada tiga paket, masing-masing membawa bonus
          yang berbeda. Tinggal pilih yang paling pas untuk usahamu.
        </p>

        <ol className="mt-6 grid gap-4 lg:grid-cols-3">
          {REVIEW_PACKAGES.map((pack, i) => {
            const top = i === REVIEW_PACKAGES.length - 1;
            return (
              <li
                key={pack.id}
                className={cn(
                  "creator-reveal relative isolate flex flex-col overflow-hidden rounded-3xl border p-6 sm:p-7",
                  top ? "border-ink bg-ink text-ink-foreground shadow-xl" : "border-border bg-card",
                )}
                style={{ "--creator-delay": `${i * 90}ms` } as React.CSSProperties}
              >
                {top && (
                  <div
                    className="pointer-events-none absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full bg-bronze/35 blur-3xl"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn("font-display text-4xl leading-none", top ? "text-bronze-soft" : "text-primary")}
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-[0.6875rem] font-bold uppercase",
                      top ? "bg-bronze-soft text-ink" : "bg-secondary text-secondary-foreground",
                    )}
                  >
                    {pack.pick === "one" ? "Pilih salah satu" : pack.bonuses.length > 1 ? "Paling lengkap" : "Satu bonus"}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl leading-tight sm:text-3xl">{pack.name}</h3>
                <p className={cn("mt-1 text-sm font-semibold italic", top ? "text-bronze-soft" : "text-primary")}>{pack.tagline}</p>
                <p className={cn("mt-3 text-sm leading-6", top ? "opacity-85" : "text-muted-foreground")}>{pack.summary}</p>

                <p className={cn("mt-5 text-[0.6875rem] font-bold uppercase", top ? "text-bronze-soft" : "text-primary")}>Bonusnya</p>
                <ul className="mt-2 grid gap-2">
                  {pack.bonuses.map((id, j) => {
                    const Icon = BONUS_ICONS[id];
                    const bonus = REVIEW_BONUSES[id];
                    return (
                      <Fragment key={id}>
                        {j > 0 && (
                          <li className="flex items-center gap-3 text-xs font-bold uppercase" aria-hidden={pack.pick === "all"}>
                            <span className={cn("h-px flex-1", top ? "bg-ink-foreground/20" : "bg-border")} />
                            {pack.pick === "one" ? "atau" : "ditambah"}
                            <span className={cn("h-px flex-1", top ? "bg-ink-foreground/20" : "bg-border")} />
                          </li>
                        )}
                        <li
                          className={cn(
                            "flex items-start gap-3 rounded-2xl border p-3",
                            top ? "border-ink-foreground/15 bg-ink-foreground/5" : "border-border bg-background",
                          )}
                        >
                          <span
                            className={cn(
                              "grid h-9 w-9 shrink-0 place-items-center rounded-xl",
                              top ? "bg-bronze-soft text-ink" : "bg-primary text-primary-foreground",
                            )}
                            aria-hidden="true"
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-bold leading-tight">{bonus.label}</span>
                            <span className={cn("mt-1 block text-xs leading-5", top ? "opacity-80" : "text-muted-foreground")}>{bonus.note}</span>
                          </span>
                        </li>
                      </Fragment>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link to="/kerja-sama" hash="formulir">
              Daftar review <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <Link to="/contoh-link-bio">
              <Link2 /> Contoh link bio
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <Link to="/contoh-buku-menu">
              <BookOpen /> Contoh buku menu
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
