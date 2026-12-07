import { describe, expect, it } from "vitest";

import { buildCollabMessage } from "@/lib/collab-message";

describe("buildCollabMessage", () => {
  it("writes a neat, concise DM with the remaining fields", () => {
    const text = buildCollabMessage({
      nama: "Budi",
      usaha: "Kopi Karsa",
      kota: "Bandung",
      kontak: "0812-3456-7890",
    });

    expect(text).toBe([
      "Halo Nasution Boy, saya ingin mengajukan kerja sama.",
      "",
      "Nama: Budi",
      "Nama usaha/brand: Kopi Karsa",
      "Kota/lokasi: Bandung",
      "Kontak: 0812-3456-7890",
      "",
      "Terima kasih.",
    ].join("\n"));
  });

  it("leaves the optional contact line out when the visitor skips it", () => {
    const text = buildCollabMessage({
      nama: "Budi",
      usaha: "Kopi Karsa",
      kota: "Garut",
      kontak: "   ",
    });

    expect(text).not.toContain("Kontak:");
    expect(text).not.toContain("Jenis kerja sama:");
    expect(text).not.toContain("Jumlah orang yang datang:");
    expect(text).not.toContain("Ide konsep:");
    expect(text.endsWith("\n\nTerima kasih.")).toBe(true);
  });
});
