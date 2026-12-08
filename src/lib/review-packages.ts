/** Bonuses a reviewed business can receive; the owner defines which package grants which.
 *  Each bonus carries its own name so the three never read alike: Menu PDF, Link Bio, Menu Digital.
 *  `example` is the page the bonus name opens from inside a package card. */
export const REVIEW_BONUSES = {
  menuPdf: {
    label: "Menu PDF",
    note: "Berkas menu siap kirim lewat chat atau dicetak.",
    example: "/contoh-menu-pdf",
  },
  linkBio: {
    label: "Link Bio",
    note: "Satu halaman profil di Instagram dan TikTok: menu, promo, jam buka, lokasi, dan tombol pesan.",
    example: "/contoh-link-bio",
  },
  menuBook: {
    label: "Menu Digital",
    note: "Menu berfoto yang dibuka dari HP, cocok dipasang di QR meja.",
    example: "/contoh-buku-menu",
  },
} as const;

export type ReviewBonusId = keyof typeof REVIEW_BONUSES;

export const REVIEW_ADDITIONAL = {
  id: "mediaCollab",
  label: "Collab 1 media",
  price: 150_000,
} as const;

export const formatReviewPrice = (price: number) => `Rp${new Intl.NumberFormat("id-ID").format(price)}`;

/**
 * Review packages as set by the owner. `pick: "one"` means the business chooses one of the listed bonuses;
 * `pick: "all"` means it receives every bonus listed.
 */
export const REVIEW_PACKAGES = [
  {
    id: "cinematic",
    name: "Cinematic",
    tagline: "Biarkan visual yang bercerita.",
    summary: "Tampilkan suasana dan produk usahamu lewat video cinematic tanpa narasi suara.",
    price: 500_000,
    voiceOver: false,
    mediaCollab: 0,
    pick: "all",
    bonuses: [],
  },
  {
    id: "basic",
    name: "Review Basic",
    tagline: "Mulai dari yang praktis.",
    summary: "Usahamu direview, menunya pulang dalam bentuk Menu PDF yang rapi.",
    price: 1_000_000,
    voiceOver: true,
    mediaCollab: 0,
    pick: "all",
    bonuses: ["menuPdf"],
  },
  {
    id: "super",
    name: "Review Super",
    tagline: "Pilih satu yang paling kamu butuhkan.",
    summary: "Usahamu direview, lalu kamu bebas memilih Link Bio atau Menu Digital.",
    price: 1_500_000,
    voiceOver: true,
    mediaCollab: 0,
    pick: "one",
    bonuses: ["linkBio", "menuBook"],
  },
  {
    id: "excellent",
    name: "Review Excellent",
    tagline: "Dapat dua-duanya sekaligus.",
    summary: "Usahamu direview dan langsung punya Link Bio serta Menu Digital.",
    price: 2_000_000,
    voiceOver: true,
    mediaCollab: 1,
    pick: "all",
    bonuses: ["linkBio", "menuBook"],
  },
] as const satisfies readonly {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  price: number;
  voiceOver: boolean;
  mediaCollab: number;
  pick: "one" | "all";
  bonuses: readonly ReviewBonusId[];
}[];
