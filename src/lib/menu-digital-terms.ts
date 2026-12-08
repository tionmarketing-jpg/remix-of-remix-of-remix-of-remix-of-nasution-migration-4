import {
  CalendarCheck,
  CalendarClock,
  ImagePlus,
  Palette,
  QrCode,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

/** How long the bonus Menu Digital stays free, as set by the owner. */
export const MENU_DIGITAL_FREE_YEARS = 1;

/** How many change requests a business gets each month during the free period, as set by the owner. */
export const MENU_DIGITAL_REVISIONS_PER_MONTH = 2;

/** Terms of the bonus Menu Digital, as set by the owner; wording polished, substance unchanged. */
export const MENU_DIGITAL_TERMS: readonly { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: CalendarCheck,
    title: `Gratis selama ${MENU_DIGITAL_FREE_YEARS} tahun`,
    description: `Menu Digital kamu tayang gratis selama ${MENU_DIGITAL_FREE_YEARS} tahun sejak dipasang. Selama masa itu kamu dapat jatah ${MENU_DIGITAL_REVISIONS_PER_MONTH} kali revisi per bulan untuk mengubah menu, foto, dan harganya.`,
  },
  {
    icon: CalendarClock,
    title: `Perpanjangan setelah ${MENU_DIGITAL_FREE_YEARS} tahun`,
    description: "Setelah masa gratis habis, Menu Digital kamu tetap bisa tayang. Biaya perpanjangannya silakan tanyakan langsung ke admin.",
  },
  {
    icon: ImagePlus,
    title: "Foto dan menu sesuka kamu",
    description: "Masukkan foto dan daftar menu yang kamu mau; kamu yang menentukan isinya.",
  },
  {
    icon: QrCode,
    title: "Cocok dipasang di QR meja",
    description: "Satu alamat bisa dicetak di meja, kemasan, atau spanduk, jadi pelanggan membuka menu dari HP-nya sendiri.",
  },
  {
    icon: Smartphone,
    title: "Dibuka dari HP",
    description: "Tampilannya disusun per halaman seperti poster, nyaman dibaca di layar HP.",
  },
  {
    icon: Palette,
    title: "Tema bisa kamu request",
    description: "Warna dan gaya tampilan kami sesuaikan dengan permintaan dan karakter usahamu.",
  },
];
