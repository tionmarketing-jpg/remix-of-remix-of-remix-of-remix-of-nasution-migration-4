import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, Eye } from "lucide-react";

import photoGyoza from "@/assets/local/bukumenu/float-gyoza.webp";
import photoNigiri from "@/assets/local/bukumenu/float-nigiri.webp";
import photoPromoSalmon from "@/assets/local/bukumenu/float-promo-salmon.webp";
import photoRamen from "@/assets/local/bukumenu/float-ramen.webp";
import logoSushiNami from "@/assets/local/bukumenu/logo.webp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Made-up restaurant shown in the menu book example; it is a sample, not a real client. */
export const MENU_BOOK_SAMPLE = { name: "Sushi Nami" } as const;

const MOCK_TABS = ["Promo", "Sushi", "Ramen", "Minuman"];
const MOCK_DISHES = [
  { name: "Salmon lovers", note: "4 nigiri + 6 sashimi", price: "69k", was: "90k", photo: photoPromoSalmon },
  { name: "Salmon nigiri", note: "4 potong", price: "45k", was: undefined, photo: photoNigiri },
  { name: "Chicken ramen", note: "1 mangkuk", price: "48k", was: undefined, photo: photoRamen },
  { name: "Gyoza ayam", note: "5 pcs", price: "28k", was: undefined, photo: photoGyoza },
];

/**
 * Example of the bonus digital menu book, drawn as a phone screen with the same frame and height as the link-bio example. Like the link-bio example it is a picture of a page,
 * not a working one, so nothing in it is focusable; `decorative` hides it from screen readers where nearby text explains it.
 */
export function MenuBookMock({ decorative = false }: { decorative?: boolean }) {
  return (
    <div
      className="mx-auto w-full max-w-[17rem] rounded-[2.25rem] border border-ink-foreground/25 bg-ink p-2 shadow-2xl"
      {...(decorative
        ? { "aria-hidden": true }
        : {
            role: "img",
            "aria-label": `Contoh menu digital untuk ${MENU_BOOK_SAMPLE.name}: logo usaha, pilihan bab menu, dan daftar menu berfoto lengkap dengan keterangan serta harga.`,
          })}
    >
      <div className="creator-menu-grid flex min-h-[39.5rem] flex-col overflow-hidden rounded-[1.75rem] pb-4 text-menu-paper">
        <div className="flex items-center gap-2.5 px-3.5 pt-4">
          <img
            src={logoSushiNami}
            alt=""
            width={320}
            height={320}
            loading="lazy"
            decoding="async"
            className="h-10 w-10 shrink-0 rounded-full border-2 border-menu-red bg-menu-paper object-cover"
          />
          <div className="min-w-0">
            <p className="text-[0.625rem] font-semibold opacity-80">Irasshaimase!</p>
            <p className="font-logo text-xl font-extrabold leading-none">{MENU_BOOK_SAMPLE.name}</p>
          </div>
        </div>
        <ul className="mt-3 flex gap-1.5 overflow-hidden px-3.5">
          {MOCK_TABS.map((tab, i) => (
            <li
              key={tab}
              className={cn(
                "shrink-0 rounded-full border border-menu-paper/40 px-2.5 py-1 font-logo text-[0.6875rem] font-bold",
                i === 0 && "border-menu-red bg-menu-red",
              )}
            >
              {tab}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-l-4 border-menu-red px-3 font-logo text-xl font-extrabold uppercase leading-none">Menu promo</p>
        <ul className="mt-1 divide-y divide-menu-paper/10">
          {MOCK_DISHES.map((dish, i) => (
            <li key={dish.name} className={cn("flex items-center gap-1 py-1", i % 2 === 1 ? "flex-row-reverse pl-3.5 text-right" : "pr-3.5")}>
              <img
                src={dish.photo}
                alt=""
                width={480}
                height={480}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-[52%] shrink-0 object-cover mix-blend-lighten"
              />
              <div className="min-w-0 flex-1">
                <p className="font-logo text-sm font-extrabold uppercase leading-tight">{dish.name}</p>
                <p className="text-[0.625rem] leading-4 opacity-80">{dish.note}</p>
                <p className="mt-0.5 font-logo text-base font-extrabold leading-none text-menu-red">
                  {dish.was && <s className="mr-1.5 text-[0.625rem] font-semibold text-menu-paper opacity-75">{dish.was}</s>}
                  {dish.price}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mx-3.5 mt-auto rounded-full border border-menu-paper/40 py-2 text-center font-logo text-xs font-bold">Lihat semua menu</p>
      </div>
    </div>
  );
}

const MENU_BOOK_POINTS = ["Setiap menu punya foto dan keterangan", "Ada bab promo dan bundling", "Dibuka dari HP, cocok untuk QR meja"];

/**
 * Preview card for the digital menu book bonus. `peek` shows only the top of the phone (home page); otherwise the whole
 * phone shows with a button over it (campaign page), matching how the link-bio example is presented.
 */
export function MenuBookBanner({ className = "", peek = false }: { className?: string; peek?: boolean }) {
  return (
    <section className={className} aria-labelledby="menu-book-banner-title">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="creator-reveal creator-menu-grid relative grid grid-rows-[1fr_auto] overflow-hidden rounded-3xl text-menu-paper md:grid-cols-[minmax(0,1fr)_auto] md:grid-rows-none md:items-center">
          <div className="min-w-0 p-6 sm:p-8 lg:p-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-menu-red px-3 py-1 text-xs font-bold uppercase">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Pilihan bonus
            </p>
            <h2 id="menu-book-banner-title" className="creator-section-heading mt-4 text-3xl leading-tight sm:text-4xl">
              Menu digital,
              <br />
              <span className="italic text-menu-red">menu berfoto yang bikin lapar.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 opacity-80">
              Selain Link Bio, bonus campaign bisa berupa Menu Digital seperti contoh {MENU_BOOK_SAMPLE.name} ini.
            </p>
            <ul className="mt-5 grid gap-2.5 text-sm leading-6">
              {MENU_BOOK_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-menu-red" aria-hidden="true">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="opacity-90">{point}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" variant="secondary" className="mt-6 w-full sm:w-auto">
              <Link to="/contoh-buku-menu">
                Lihat contoh Menu Digital <ArrowRight />
              </Link>
            </Button>
          </div>

          {peek ? (
            <div className="relative mx-auto h-56 w-full max-w-[17rem] self-end overflow-hidden px-2 md:mx-0 md:mr-10 md:h-80 md:w-64 md:self-end md:px-0 lg:mr-14" aria-hidden="true">
              <MenuBookMock decorative />
            </div>
          ) : (
            <div className="relative mx-auto mb-6 w-full max-w-[17rem] px-2 md:mx-0 md:my-8 md:mr-10 md:px-0 lg:mr-14">
              <MenuBookMock />
              {/* The phone is a picture, so the button sits on top of it rather than inside it. */}
              <div className="pointer-events-none absolute inset-x-4 bottom-2 flex justify-center rounded-b-[1.75rem] bg-linear-to-t from-menu-ink via-menu-ink/80 to-transparent px-3 pb-5 pt-16 md:inset-x-2">
                <Button asChild variant="secondary" className="pointer-events-auto rounded-full shadow-lg">
                  <Link to="/contoh-buku-menu">
                    <Eye /> Lihat contohnya
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
