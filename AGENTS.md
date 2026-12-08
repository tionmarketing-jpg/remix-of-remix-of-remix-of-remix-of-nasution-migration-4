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
- Homepage heading entrance animations use one scoped IntersectionObserver with reduced-motion support; content stays visible without JavaScript for accessibility and SSR.
- Homepage Reel metadata lives in `src/data/review-reels.ts`; keep review URLs deduplicated and covers committed as local WebP files so self-hosted deployments do not depend on Lovable's CDN.
- Vercel builds select Nitro's `vercel` preset through Vercel's `VERCEL` environment variable; keep the default Lovable build target unchanged outside Vercel.
- Photo gallery metadata lives in `src/data/gallery-photos.ts` and holds only photos featuring the creator himself (no place or food shots); keep posts deduplicated by shortcode and album photos as local responsive WebP files for portable hosting.
- Gallery frames take each photo's own aspect ratio in a column (masonry) layout instead of one fixed frame shape, so photos are neither cropped nor letterboxed.
- Homepage hero is a local, muted, looping MP4 (`src/assets/local/hero-review-animasi.mp4`) with a WebP poster, plus a 480p copy for phones via `<source media>`; keep both copies when replacing the clip, and pause it under reduced motion.
- Favicon and apple-touch-icon are generated from `src/assets/local/logo-nb.webp` centred on the ink background and served from `public/` (`/favicon.png`, `/apple-touch-icon.png`, `/favicon.ico`); regenerate them when the logo changes, and keep the root route's icon links on those public paths.
- Export favicon PNGs as 8-bit RGB/RGBA (RGBA for transparent corners), provide 16px/32px PNGs plus an ICO fallback, and version all icon link URLs on replacement so browser caches do not retain the old icon.
- Years of experience shown on the site are computed from the start year in `src/lib/experience.ts`, never typed into copy, so the figure stays current.
- The site is split into app-like pages (`/`, `/review`, `/galeri`, `/kerja-sama`) that all render inside `SiteShell` (`src/components/site-shell.tsx`): it owns the header, footer, reveal observer, skip link and the phone/tablet bottom tab bar, and is a full-height flex column with `<main>` growing so the footer sits at the bottom on short pages (direct children using `mx-auto` need `w-full`). The home page only previews content; full lists live on their own page.
- Page changes scroll to the top instantly from `SiteShell` (pathname effect, skipped when a hash is present); router scroll restoration alone left pages mid-scroll because `html` uses smooth scrolling.
- Hero wordmark sheen is CSS-only and loops continuously, with a solid-text baseline kept for reduced motion, forced colors, and unsupported text clipping.
- Links, buttons, and menu/tab controls share a token-based two-tone `:focus-visible` outline in global CSS, with a system-color fallback in forced-colors mode; keyboard focus stays clear on light surfaces and dark media, including portalled controls.
- `SiteShell` renders the skip link (`.creator-skip-link`) as the first focusable element on every page, targeting `<main id="konten-utama" tabIndex={-1}>`; keep it clipped rather than `display:none` so screen readers still announce it.
- Accessibility check: `python3 scripts/a11y-check.py` (dev server running) runs axe-core WCAG A/AA on every page; keep it at zero violations. Light-theme bronze is darkened to meet 4.5:1 on cream.
- Tablet (768-1023px) has its own layout rather than a stretched phone or squeezed desktop one: banner text column widens with buttons side by side, "Tentang saya" puts photo + text in two columns with the stats card full-width below, and `.creator-slider` (except the review slider) becomes a grid from 768px. `.creator-slider` sets `display` in unlayered CSS, so change its breakpoint there, not with a `md:grid` utility.
- Small accent text on the dark ink surface uses the `bronze-soft` token; `bronze` is tuned for cream backgrounds and is too dim there.
- Every response gets the headers in `src/lib/security-headers.ts` through the first request middleware in `src/start.ts` and the server entry (`src/server.ts`), so error pages carry them too; no frame restriction, because the editor preview frames the site. `src/lib/inspect-deterrent.ts` (installed in the root shell) blocks the right-click menu and inspect shortcuts as a deterrent only, so never rely on it to hide anything: secrets stay server-side.
- The site has no AI features and no server functions (the owner had the AI category suggestion and its `/kurasi` page removed); do not re-add a public endpoint that spends credits.
- The bonus link-bio terms shown on `/campaign` live in `src/lib/link-bio-terms.ts`; the free period is a constant there, never typed into copy.
