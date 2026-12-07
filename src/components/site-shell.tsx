import { useEffect, useRef, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Clapperboard, Handshake, Home, Images } from "lucide-react";

import logoNb from "@/assets/local/logo-nb.webp";
import { Button } from "@/components/ui/button";
import { IG_CHANNEL_URL, IG_DM_URL, IG_PROFILE_URL, THREADS_URL, TIKTOK_URL } from "@/lib/site-links";

const TABS = [
  { to: "/", label: "Beranda", icon: Home, exact: true },
  { to: "/review", label: "Review", icon: Clapperboard, exact: false },
  { to: "/galeri", label: "Galeri", icon: Images, exact: false },
  { to: "/kerja-sama", label: "Kerja sama", icon: Handshake, exact: false },
] as const;

/** Logo, wide-screen links and the contact button; `overlay` sits on top of the home banner instead of sticking. */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const bar = (
    <div
      className={
        overlay
          ? "creator-hero-enter mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 bg-ink/50 px-5 py-4 sm:px-6 sm:py-5 lg:px-8"
          : "mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 sm:px-6 lg:px-8"
      }
    >
      <Link to="/" aria-label="Nasution Boy — halaman utama" className="flex items-center gap-3">
        <img
          src={logoNb}
          alt=""
          width={48}
          height={48}
          decoding="async"
          className="h-10 w-10 shrink-0 object-contain min-[400px]:h-12 min-[400px]:w-12"
        />
        <span className="font-logo text-base font-bold min-[400px]:text-xl">
          Nasution Boy
          <span className="block font-sans text-[9px] font-medium uppercase opacity-75 min-[400px]:text-[10px]">
            Kreator · Branding &amp; Marketing
          </span>
        </span>
      </Link>

      <nav aria-label="Navigasi utama" className="flex items-center gap-5">
        {TABS.map((tab) => (
          <Link
            key={tab.to}
            to={tab.to}
            activeOptions={{ exact: tab.exact }}
            activeProps={{ className: "text-bronze" }}
            className="creator-nav-link hidden text-sm md:block"
          >
            {tab.label}
          </Link>
        ))}
        <Button asChild variant="heroOutline" size="sm">
          <a href={IG_DM_URL} target="_blank" rel="noreferrer">
            Hubungi <ArrowUpRight />
          </a>
        </Button>
      </nav>
    </div>
  );

  return overlay ? <header>{bar}</header> : <header className="sticky top-0 z-40 bg-ink text-ink-foreground">{bar}</header>;
}

/** Phone and tablet navigation: a fixed tab bar at the bottom, like a mobile app. */
function BottomTabBar() {
  return (
    <nav
      aria-label="Menu utama"
      className="creator-tab-bar fixed inset-x-0 bottom-0 z-40 px-3 pb-3 md:hidden"
    >
      <ul className="creator-tab-strip mx-auto grid max-w-md grid-cols-4 gap-1 rounded-4xl p-1.5">
        {TABS.map((tab) => (
          <li key={tab.to}>
            <Link
              to={tab.to}
              activeOptions={{ exact: tab.exact }}
              activeProps={{ className: "creator-tab-active" }}
              inactiveProps={{ className: "creator-tab-idle" }}
              className="creator-tab flex flex-col items-center gap-1 rounded-3xl px-1 pb-1.5 pt-2 text-[11px] font-medium leading-none"
            >
              <tab.icon className="creator-tab-icon h-5 w-5" aria-hidden="true" />
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Shared page frame: header, reveal animations for the content, footer and the bottom tab bar. */
export function SiteShell({ children, overlayHeader = false }: { children: ReactNode; overlayHeader?: boolean }) {
  const mainRef = useRef<HTMLElement>(null);
  const pathname = useLocation({ select: (l) => l.pathname });
  // Every page change opens at the top; "instant" bypasses the smooth scroll set on <html>.
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(
            entry.target.classList.contains("creator-section-heading")
              ? "creator-heading-revealed"
              : "creator-reveal-revealed",
          );
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -4% 0px" },
    );
    main.querySelectorAll(".creator-section-heading, .creator-reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="creator-site creator-app flex min-h-dvh flex-col bg-background text-foreground">
      <a href="#konten-utama" className="creator-skip-link">
        Lompat ke konten utama
      </a>
      {!overlayHeader && <SiteHeader />}
      {/* On the home page the banner carries its own menu inside <main>, so the target moves to the banner text. */}
      <main ref={mainRef} className="flex-1" {...(overlayHeader ? {} : { id: "konten-utama", tabIndex: -1 })}>
        {children}
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-logo text-2xl font-bold">Nasution Boy.</p>
          <p className="mt-1 text-xs text-muted-foreground">Jalan, cobain, ceritain. · Jawa Barat</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <a href={IG_PROFILE_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            @nasutionboy
          </a>
          <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            @nasution.boy
          </a>
          <a href={IG_CHANNEL_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            Tion Daily
          </a>
          <a href={THREADS_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            Threads
          </a>
        </div>
      </footer>

      <BottomTabBar />
    </div>
  );
}
