import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye, FileText } from "lucide-react";
import { Fragment, type CSSProperties, type ReactNode } from "react";

import logoSushiNami from "@/assets/local/bukumenu/logo.webp";
import { LinkBioMock } from "@/components/link-bio-mock";
import { MENU_BOOK_SAMPLE, MenuBookMock } from "@/components/menu-book-mock";
import { Button } from "@/components/ui/button";
import { REVIEW_BONUSES, REVIEW_PACKAGES, type ReviewBonusId } from "@/lib/review-packages";
import { cn } from "@/lib/utils";

const PDF_ROWS = [
  ["Salmon nigiri", "45k"],
  ["Tuna nigiri", "42k"],
  ["Dragon roll", "55k"],
  ["California roll", "38k"],
  ["Chicken ramen", "48k"],
  ["Gyoza ayam", "28k"],
  ["Iced matcha latte", "28k"],
  ["Ocha", "12k"],
] as const;

/** Picture of a one-page PDF menu open on a phone, in the same phone frame as the other examples; decorative. */
function MenuPdfMock() {
  return (
    <div className="mx-auto w-full max-w-[17rem] rounded-[2.25rem] border border-ink-foreground/25 bg-ink p-2 shadow-2xl" aria-hidden="true">
      <div className="flex min-h-[39.5rem] flex-col overflow-hidden rounded-[1.75rem] bg-muted">
        <div className="flex items-center gap-2 bg-ink px-4 py-3 text-ink-foreground">
          <FileText className="h-4 w-4 shrink-0 text-bronze-soft" />
          <span className="min-w-0 flex-1 truncate text-xs font-semibold">menu-sushi-nami.pdf</span>
          <span className="rounded bg-menu-red px-1.5 py-0.5 text-[0.625rem] font-bold text-menu-paper">PDF</span>
        </div>
        <div className="m-3 flex flex-1 flex-col rounded-sm bg-menu-paper p-4 text-menu-ink shadow-md">
          <img src={logoSushiNami} alt="" width={320} height={320} loading="lazy" decoding="async" className="mx-auto h-14 w-14 rounded-full object-cover" />
          <p className="mt-2 text-center font-logo text-2xl font-extrabold leading-none">{MENU_BOOK_SAMPLE.name}</p>
          <p className="mt-1 border-b-2 border-menu-red pb-2 text-center text-[0.6875rem] font-bold uppercase">Daftar menu</p>
          <ul className="mt-4 grid gap-3.5 text-sm font-semibold">
            {PDF_ROWS.map(([name, price]) => (
              <li key={name} className="flex items-baseline gap-1.5">
                <span>{name}</span>
                <span className="flex-1 border-b border-dotted border-menu-ink/50" />
                <span className="text-menu-red">{price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto border-t border-menu-ink/20 pt-2 text-center text-[0.625rem] font-semibold">Halaman 1 dari 1</p>
        </div>
      </div>
    </div>
  );
}

const BONUS_PREVIEWS: Record<ReviewBonusId, { mock: ReactNode; to?: "/contoh-link-bio" | "/contoh-buku-menu" }> = {
  menuPdf: { mock: <MenuPdfMock /> },
  linkBio: { mock: <LinkBioMock decorative />, to: "/contoh-link-bio" },
  menuBook: { mock: <MenuBookMock decorative />, to: "/contoh-buku-menu" },
};

/** One bonus drawn small: every example shares one phone frame and height, scaled down whole. */
function BonusPreview({ id, dark }: { id: ReviewBonusId; dark: boolean }) {
  const { mock, to } = BONUS_PREVIEWS[id];
  const body = (
    <>
      <span className="block w-[17rem]" style={{ zoom: 0.5 }}>
        {mock}
      </span>
      <span className="mt-2 block text-center text-sm font-bold leading-tight">{REVIEW_BONUSES[id].label}</span>
      {to && (
        <span className={cn("mt-1 flex items-center justify-center gap-1 text-xs font-semibold", dark ? "text-bronze-soft" : "text-primary")}>
          <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Lihat contoh
        </span>
      )}
    </>
  );
  return to ? (
    <Link to={to} className="block w-[8.5rem] shrink-0 rounded-2xl transition hover:-translate-y-1">
      {body}
    </Link>
  ) : (
    <div className="w-[8.5rem] shrink-0">{body}</div>
  );
}

/** Home section explaining the three review packages, each showing a picture of the bonus it brings. */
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
                  "creator-reveal relative isolate flex flex-col overflow-hidden rounded-3xl border p-5 sm:p-6",
                  top ? "border-ink bg-ink text-ink-foreground shadow-xl" : "border-border bg-card",
                )}
                style={{ "--creator-delay": `${i * 90}ms` } as CSSProperties}
              >
                {top && (
                  <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full bg-bronze/35 blur-3xl" aria-hidden="true" />
                )}
                <div className="flex items-center justify-between gap-3">
                  <span className={cn("font-display text-4xl leading-none", top ? "text-bronze-soft" : "text-primary")} aria-hidden="true">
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

                <ul className="mt-5 flex items-start justify-center">
                  {pack.bonuses.map((id, j) => (
                    <Fragment key={id}>
                      {j > 0 && (
                        <li
                          className={cn(
                            "z-10 -mx-1.5 mt-36 grid h-9 min-w-9 shrink-0 place-items-center rounded-full px-1.5 text-[0.6875rem] font-bold uppercase shadow-md",
                            top ? "bg-bronze-soft text-ink" : "bg-primary text-primary-foreground",
                          )}
                        >
                          {pack.pick === "one" ? "atau" : <><span aria-hidden="true">+</span><span className="sr-only">ditambah</span></>}
                        </li>
                      )}
                      <li>
                        <BonusPreview id={id} dark={top} />
                      </li>
                    </Fragment>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <Button asChild size="lg" className="mt-6 w-full sm:w-auto">
          <Link to="/kerja-sama" hash="formulir">
            Daftar review <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
