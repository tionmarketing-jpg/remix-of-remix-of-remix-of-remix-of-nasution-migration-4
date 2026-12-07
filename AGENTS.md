<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Homepage heading entrance animations use one scoped IntersectionObserver with reduced-motion support; content remains visible without JavaScript for accessibility and SSR.
- Homepage Reel metadata lives in `src/data/review-reels.ts`; keep review URLs deduplicated and covers committed as local WebP files so self-hosted deployments do not depend on Lovable's CDN.
- Vercel builds select Nitro's `vercel` preset through Vercel's `VERCEL` environment variable; keep the default Lovable build target unchanged outside Vercel.
- Photo gallery metadata lives in `src/data/gallery-photos.ts` and holds only photos that feature the creator himself (no place or food shots); keep posts deduplicated by shortcode and album photos as local responsive WebP files for portable hosting.
- Gallery frames take each photo's own aspect ratio in a column (masonry) layout instead of one fixed frame shape, so photos are neither cropped nor letterboxed.
- Homepage hero is a local, muted, looping MP4 (`src/assets/local/hero-mie-tumpah.mp4`) with a WebP poster; it pauses under reduced motion and stays bundled for portable hosting.
- The review list (`src/components/review-browser.tsx`, on `/review`) renders reels in batches (`REEL_BATCH`) that grow as the page is scrolled, and the hero video pauses off-screen; rendering all reels at once made the page ~10x heavier.
- "Yang saya review" categories are one auto-sliding row (`src/components/review-category-marquee.tsx`) with transparent-background illustrations, no pause button (owner asked to remove it), so it is a script-driven native scroller: any touch, drag, wheel, hover or focus parks it and it resumes after a short quiet delay; no autoplay under reduced motion.
- Years of experience shown on the site are computed from the start year in `src/lib/experience.ts`, never typed into copy, so the figure stays current.
- The site is split into app-like pages (`/`, `/review`, `/galeri`, `/kerja-sama`) that all render inside `SiteShell` (`src/components/site-shell.tsx`): it owns the header, footer, reveal observer and the phone/tablet bottom tab bar. The home page only previews content; full lists live on their own page.
- Page changes scroll to the top instantly from `SiteShell` (pathname effect, skipped when a hash is present); router scroll restoration alone left pages mid-scroll because `html` uses smooth scrolling.
- Hero wordmark sheen is CSS-only and loops continuously, with a solid-text baseline kept for reduced motion, forced colors, and unsupported text clipping.
- Links, buttons, and menu/tab controls share a token-based two-tone `:focus-visible` outline in global CSS, with a system-color fallback in forced-colors mode; keyboard focus stays clear on light surfaces and dark media, including portalled controls.
- `SiteShell` renders the skip link (`.creator-skip-link`) as the first focusable element on every page, targeting `<main id="konten-utama" tabIndex={-1}>`; keep it in `SiteShell` so new pages inherit it, and keep it clipped rather than `display:none` so screen readers still announce it.
- Accessibility check: `python3 scripts/a11y-check.py` (dev server running) runs axe-core WCAG A/AA on every page; keep it at zero violations. Light-theme bronze is darkened to meet 4.5:1 on cream.
- Tablet (768–1023px) has its own layout rather than a stretched phone or squeezed desktop one: banner text column widens with buttons side by side, "Tentang saya" puts photo + text in two columns with the stats card full-width below, and `.creator-slider` (except the review slider) becomes a grid from 768px. `.creator-slider` sets `display` in unlayered CSS, so change its breakpoint there, not with a `md:grid` utility (utilities lose to unlayered rules).
- `SiteShell` is a full-height flex column with `<main>` growing, so the footer sits at the bottom on short pages; direct children that use `mx-auto` need `w-full`.
- Reel cards (`ReelCard`) are 4-row subgrid items: the review list and the home review slider (`.creator-review-slider`, a column-flow grid) share rows so cover, title, place and description line up across a row whatever the title length. A landscape cover is flagged `coverLandscape` in the data and gets a blurred copy behind it instead of empty bars.
- The "Review bareng Tion" campaign wording lives in `CAMPAIGN` (`src/components/campaign-banner.tsx`); the home hero opens with a teaser (`CampaignHeroTeaser`) and the banner (home, right under the hero, and `/kerja-sama`) both link to `/campaign`, whose sign-up buttons go to the form at `/kerja-sama#formulir`. The link-bio example (`src/components/link-bio-mock.tsx`) is a non-interactive picture with a made-up sample business, so nothing in it is focusable. The same sample opens as a real, working page at `/contoh-link-bio` (standalone, outside `SiteShell`, so it carries its own skip link and scroll reset); its contact buttons show a note instead of opening made-up contacts. Its coffee-bean backdrop is `.creator-bean-pattern` (an SVG mask coloured by a token, so no image file and no hard-coded colour). Its top banner and promo card each carry a local, muted, looping MP4 with a WebP poster that plays only on screen and not under reduced motion; its photos are local WebP files in `src/assets/local/linkbio/`, and its open/closed badge comes from `src/lib/link-bio-hours.ts` (WIB hours, set after hydration to avoid a server/client mismatch).
- Small accent text on the dark ink surface uses the `bronze-soft` token; `bronze` is tuned for cream backgrounds and is too dim there.
- Every response gets the headers in `src/lib/security-headers.ts` through the first request middleware in `src/start.ts` and the server entry (`src/server.ts`), so error pages carry them too; no frame restriction, because the editor preview frames the site. `src/lib/inspect-deterrent.ts` (installed in the root shell, so not-found and error screens are covered) blocks the right-click menu and inspect shortcuts as a deterrent only, so never rely on it to hide anything: secrets stay server-side.
- The site has no AI features and no server functions (the owner had the AI category suggestion and its `/kurasi` page removed); do not re-add a public endpoint that spends credits.
- The bonus link-bio terms shown on `/campaign` live in `src/lib/link-bio-terms.ts`; the free period is a constant there, never typed into copy.
- Home hero video ships a 480p copy for phones via <source media> plus the full copy for wider screens; keep both when replacing the clip (mobile data load time).
- /contoh-buku-menu is a standalone sample (like /contoh-link-bio) with its own skip link and scroll reset; pages stack vertically under a sticky tab bar; poster palette uses the menu-* tokens and .creator-menu-grid, photos in src/assets/local/bukumenu/.
- The menu-book preview (`src/components/menu-book-mock.tsx`: `MenuBookMock` picture + `MenuBookBanner` card) mirrors the link-bio preview and sits on `/` (`peek`) and `/campaign`; the sample name comes from `MENU_BOOK_SAMPLE` so preview and sample page cannot drift.
- Sweeping text sheens (`.creator-menu-shine`, `.creator-bio-shine`) set their gradient only inside the `@supports` + no-reduced-motion block; outside it the text is a solid colour, so nothing depends on text clipping.
