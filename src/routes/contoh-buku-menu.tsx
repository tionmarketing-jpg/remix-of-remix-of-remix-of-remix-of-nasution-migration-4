import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import photoBoat from "@/assets/local/bukumenu/float-boat.webp";
import logoSushiNami from "@/assets/local/bukumenu/logo.webp";
import photoMatcha from "@/assets/local/bukumenu/float-matcha.webp";
import photoNigiri from "@/assets/local/bukumenu/float-nigiri.webp";
import photoRamen from "@/assets/local/bukumenu/float-ramen.webp";
import photoRoll from "@/assets/local/bukumenu/float-roll.webp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Made-up sample restaurant, so the menu book example differs from the link-bio sample. */
const SAMPLE_NAME = "Sushi Nami";
const TITLE = `Contoh buku menu digital ${SAMPLE_NAME} — Nasution Boy`;
const DESCRIPTION =
  "Contoh buku menu digital bonus campaign Review bareng Tion: menu berfoto bergaya poster yang bisa dibalik per halaman langsung dari HP.";

export const Route = createFileRoute("/contoh-buku-menu")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MenuBookPage,
});

/** Made-up sample business: every name and price below is illustration only. */
type Dish = { name: string; note: string; price: string; photo?: string; hot?: true };
type MenuPage = { id: string; tab: string; title: string; subtitle: string; dishes: Dish[]; extras?: { name: string; price: string }[] };

/** Every dish shown as one price row; the first photo floats beside the list. */
const rowsOf = (page: MenuPage) => [...page.dishes.map((d) => ({ name: d.name, note: d.note, price: d.price, hot: d.hot })), ...(page.extras ?? []).map((e) => ({ ...e, note: undefined, hot: undefined }))];

const MENU_PAGES: MenuPage[] = [
  {
    id: "sushi",
    tab: "Sushi",
    title: "Sushi favorit",
    subtitle: "Ikan segar, dibuat saat dipesan",
    dishes: [
      { name: "Salmon nigiri", note: "4 potong", price: "45k", photo: photoNigiri, hot: true },
      { name: "Dragon roll", note: "Alpukat, tobiko, 8 potong", price: "55k", photo: photoRoll },
    ],
    extras: [
      { name: "Tuna nigiri", price: "42k" },
      { name: "California roll", price: "38k" },
      { name: "Salmon mentai roll", price: "49k" },
      { name: "Ebi tempura roll", price: "45k" },
    ],
  },
  {
    id: "ramen",
    tab: "Ramen",
    title: "Ramen hangat",
    subtitle: "Kuah gurih dimasak 12 jam",
    dishes: [{ name: "Chicken ramen", note: "Telur ajitama, nori, daun bawang", price: "48k", photo: photoRamen, hot: true }],
    extras: [
      { name: "Spicy miso ramen", price: "50k" },
      { name: "Chicken katsu don", price: "42k" },
      { name: "Gyoza ayam (5 pcs)", price: "28k" },
    ],
  },
  {
    id: "minuman",
    tab: "Minuman",
    title: "Minuman segar",
    subtitle: "Teman makan sushi",
    dishes: [{ name: "Iced matcha latte", note: "Matcha asli, susu segar", price: "28k", photo: photoMatcha }],
    extras: [
      { name: "Ocha (free refill)", price: "12k" },
      { name: "Yuzu soda", price: "25k" },
      { name: "Lychee tea", price: "22k" },
      { name: "Air mineral", price: "8k" },
    ],
  },
  {
    id: "paket",
    tab: "Paket",
    title: "Sushi boat",
    subtitle: "Buat rame-rame, 3–4 orang",
    dishes: [{ name: "Sushi boat Nami", note: "Nigiri, maki, dan sashimi campur", price: "185k", photo: photoBoat, hot: true }],
    extras: [
      { name: "Paket berdua: 2 roll + 2 ocha", price: "99k" },
      { name: "Paket makan siang: ramen + ocha", price: "52k" },
    ],
  },
];



function MenuBookPage() {
  const bookRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  // This page sits outside SiteShell, so it resets the scroll position itself when opened from mid-page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // The highlighted tab follows whichever page sits under the sticky tab bar while scrolling down.
  useEffect(() => {
    const book = bookRef.current;
    if (!book) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset["page"] ?? 0));
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    book.querySelectorAll("[data-page]").forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const page = bookRef.current?.querySelector<HTMLElement>(`[data-page="${index}"]`);
    if (!page) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: page.getBoundingClientRect().top + window.scrollY - 72, behavior: smooth ? "smooth" : "instant" });
    setCurrent(index);
  };

  return (
    <div className="creator-menu-grid flex min-h-dvh flex-col text-menu-paper">
      <a href="#konten-utama" className="creator-skip-link">
        Lompat ke konten utama
      </a>
      <header className="border-b border-menu-paper/10">
        <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3 px-4 py-2.5 text-xs">
          <Link to="/campaign" className="inline-flex min-h-9 items-center gap-1.5 font-semibold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali
          </Link>
          <p className="min-w-0 text-right opacity-80">Contoh buku menu digital</p>
        </div>
      </header>

      <main id="konten-utama" tabIndex={-1} className="mx-auto w-full max-w-md flex-1 pb-10 pt-6">
        <div className="flex items-center gap-3 px-4">
          <img
            src={logoSushiNami}
            alt={`Logo ${SAMPLE_NAME}`}
            width={320}
            height={320}
            fetchPriority="high"
            className="h-16 w-16 shrink-0 rounded-full border-2 border-menu-red bg-menu-paper object-cover shadow-lg"
          />
          <div className="min-w-0">
            <p className="font-logo text-sm font-semibold opacity-90">Irasshaimase, selamat datang!</p>
            <h1 className="font-logo text-4xl font-extrabold leading-none">{SAMPLE_NAME}</h1>
          </div>
        </div>

        <nav aria-label="Bab menu" className="sticky top-0 z-20 mt-5 flex gap-2 overflow-x-auto bg-menu-ink/85 px-4 py-2.5 shadow-lg backdrop-blur">
          {MENU_PAGES.map((page, i) => (
            <button
              key={page.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={current === i ? "page" : undefined}
              className={cn(
                "min-h-9 shrink-0 rounded-full border-2 border-menu-paper/40 px-4 font-logo text-sm font-bold transition-colors",
                current === i ? "border-menu-red bg-menu-red text-menu-paper" : "bg-transparent text-menu-paper hover:bg-menu-paper/15",
              )}
            >
              {page.tab}
            </button>
          ))}
        </nav>

        <div ref={bookRef} className="mt-6 flex flex-col gap-14">
          {MENU_PAGES.map((page, i) => {
            const photo = page.dishes.find((d) => d.photo)?.photo;
            const flip = i % 2 === 1;
            return (
              <section key={page.id} data-page={i} aria-labelledby={`bab-${page.id}`} className="relative scroll-mt-20">
                <div className={cn("relative flex items-end gap-2 px-4", flip && "flex-row-reverse")}>
                  <div className={cn("min-w-0 flex-1 pb-6", flip && "text-right")}>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-menu-red">
                      {String(i + 1).padStart(2, "0")} / {String(MENU_PAGES.length).padStart(2, "0")}
                    </p>
                    <h2 id={`bab-${page.id}`} className="mt-2 font-logo text-4xl font-extrabold uppercase leading-[0.95]">
                      {page.title}
                    </h2>
                    <p className="mt-2 text-sm opacity-80">{page.subtitle}</p>
                  </div>
                  {photo && (
                    <img
                      src={photo}
                      alt={page.dishes[0]?.name ?? page.title}
                      width={720}
                      height={720}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                      style={{ animationDelay: `${i * -1.5}s` }}
                      className={cn("creator-menu-float w-[55%] shrink-0 mix-blend-lighten", flip ? "-ml-6" : "-mr-6")}
                    />
                  )}
                </div>
                <ul className={cn("relative mx-4 space-y-4 border-menu-red bg-menu-paper/5 p-5 backdrop-blur-sm", flip ? "border-r-4" : "border-l-4")}>
                  {rowsOf(page).map((row) => (
                    <li key={row.name}>
                      <div className="flex items-baseline gap-2">
                        <span className="min-w-0 font-logo text-base font-bold">{row.name}</span>
                        {row.hot && (
                          <span className="shrink-0 rounded-sm bg-menu-red px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider">Terlaris</span>
                        )}
                        <span className="flex-1 border-b-2 border-dotted border-menu-paper/30" aria-hidden="true" />
                        <span className="font-logo text-lg font-extrabold text-menu-red">{row.price}</span>
                      </div>
                      {row.note && <p className="text-xs opacity-75">{row.note}</p>}
                    </li>
                  ))}
                </ul>
                <p className="mx-4 mt-3 text-[0.7rem] opacity-75">Harga belum termasuk pajak · contoh ilustrasi</p>
              </section>
            );
          })}
        </div>

        <div className="mx-4 mt-8 rounded-[1.75rem] bg-menu-red p-5 shadow-2xl">
          <p className="inline-flex items-center gap-1.5 font-logo text-sm font-bold">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> Bonus campaign
          </p>
          <p className="mt-1 font-logo text-2xl font-extrabold leading-tight">Mau buku menu digital seperti ini?</p>
          <p className="mt-1 text-sm">Warna, foto, dan menunya mengikuti usahamu.</p>
          <Button asChild size="lg" variant="secondary" className="mt-4 w-full rounded-full">
            <Link to="/kerja-sama" hash="formulir">
              Daftar campaign <ArrowRight />
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
