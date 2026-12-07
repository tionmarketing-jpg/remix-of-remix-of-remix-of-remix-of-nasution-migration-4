import {
  BadgePlus,
  CalendarCheck,
  CalendarClock,
  Globe,
  ImagePlus,
  Palette,
  type LucideIcon,
} from "lucide-react";

/** How long the bonus link bio stays free, as set by the owner. */
export const LINK_BIO_FREE_YEARS = 1;

/** How many change requests a business gets each month during the free period, as set by the owner. */
export const LINK_BIO_REVISIONS_PER_MONTH = 2;

/** Terms of the bonus link bio, as set by the owner; wording polished, substance unchanged. */
export const LINK_BIO_TERMS: readonly { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: CalendarCheck,
    title: `Gratis selama ${LINK_BIO_FREE_YEARS} tahun`,
    description: `Selama masa gratis, kamu dapat jatah ${LINK_BIO_REVISIONS_PER_MONTH} kali revisi per bulan untuk mengubah menu, foto, dan isi lain yang ada di fiturnya.`,
  },
  {
    icon: CalendarClock,
    title: "Perpanjangan setelah 1 tahun",
    description: "Setelah masa gratis habis, link bio kamu tetap bisa tayang. Biaya perpanjangannya silakan tanyakan langsung ke admin.",
  },
  {
    icon: Globe,
    title: "Alamat memakai subdomain",
    description: "Link bio kamu tayang di alamat subdomain yang kami siapkan, tinggal dibagikan ke pelanggan.",
  },
  {
    icon: BadgePlus,
    title: "Domain sendiri, ada biaya tambahan",
    description: "Ingin alamat dengan nama domain usahamu sendiri? Bisa, dengan biaya tambahan.",
  },
  {
    icon: Palette,
    title: "Tema bisa kamu request",
    description: "Warna dan gaya tampilan kami sesuaikan dengan permintaan dan karakter usahamu.",
  },
  {
    icon: ImagePlus,
    title: "Foto dan menu sesuka kamu",
    description: "Masukkan foto dan daftar menu yang kamu mau; kamu yang menentukan isinya.",
  },
];
