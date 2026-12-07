/** Bonuses a reviewed business can receive; the owner defines which package grants which. */
export const REVIEW_BONUSES = {
  menuPdf: { label: "Buku menu PDF", note: "Menu ditata rapi dalam satu berkas, siap dikirim lewat chat atau dicetak." },
  linkBio: { label: "Link bio digital", note: "Satu halaman untuk profil: menu, promo, jam buka, lokasi, dan tombol pesan." },
  menuBook: { label: "Buku menu digital", note: "Menu berfoto yang dibuka dari HP, cocok dipasang di QR meja." },
} as const;

export type ReviewBonusId = keyof typeof REVIEW_BONUSES;

/**
 * Review packages as set by the owner. `pick: "one"` means the business chooses one of the listed bonuses;
 * `pick: "all"` means it receives every bonus listed.
 */
export const REVIEW_PACKAGES = [
  {
    id: "basic",
    name: "Review Basic",
    tagline: "Mulai dari yang praktis.",
    summary: "Usahamu direview, menunya pulang dalam bentuk PDF yang rapi.",
    pick: "all",
    bonuses: ["menuPdf"],
  },
  {
    id: "super",
    name: "Review Super",
    tagline: "Pilih satu yang paling kamu butuhkan.",
    summary: "Usahamu direview, lalu kamu bebas memilih salah satu bonus digital.",
    pick: "one",
    bonuses: ["linkBio", "menuBook"],
  },
  {
    id: "excellent",
    name: "Review Excellent",
    tagline: "Dapat dua-duanya sekaligus.",
    summary: "Usahamu direview dan langsung punya link bio serta buku menu digital.",
    pick: "all",
    bonuses: ["linkBio", "menuBook"],
  },
] as const satisfies readonly {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  pick: "one" | "all";
  bonuses: readonly ReviewBonusId[];
}[];
