import cover from "@/assets/local/menu-pdf/cover.webp";
import page1 from "@/assets/local/menu-pdf/page-1.webp";
import page2 from "@/assets/local/menu-pdf/page-2.webp";
import page3 from "@/assets/local/menu-pdf/page-3.webp";
import page4 from "@/assets/local/menu-pdf/page-4.webp";

export const MENU_PDF_SAMPLE = {
  name: "Dapur Ambu",
  cover,
  pages: [
    { image: page1, title: "Dapur Ambu · Masakan Sunda" },
    { image: page2, title: "Sangu & Lauk · Nasi dan lauk pauk" },
    { image: page3, title: "Sayur & Sambel · Sayur dan pelengkap" },
    { image: page4, title: "Jajanan & Inuman · Kudapan dan minuman" },
  ],
} as const;