import { describe, expect, it } from "vitest";

import { REVIEW_BONUSES, REVIEW_PACKAGES } from "@/lib/review-packages";

const byId = (id: string) => REVIEW_PACKAGES.find((p) => p.id === id);

describe("review packages", () => {
  it("Basic gives the PDF menu book", () => {
    expect(byId("basic")?.bonuses).toEqual(["menuPdf"]);
  });
  it("Super lets the business choose one: link bio or digital menu book", () => {
    expect(byId("super")?.pick).toBe("one");
    expect(byId("super")?.bonuses).toEqual(["linkBio", "menuBook"]);
  });
  it("Excellent gives both link bio and digital menu book", () => {
    expect(byId("excellent")?.pick).toBe("all");
    expect(byId("excellent")?.bonuses).toEqual(["linkBio", "menuBook"]);
  });
  it("each bonus has its own name, so the three never read alike", () => {
    expect(REVIEW_BONUSES.menuPdf.label).toBe("Menu PDF");
    expect(REVIEW_BONUSES.linkBio.label).toBe("Link Bio");
    expect(REVIEW_BONUSES.menuBook.label).toBe("Menu Digital");
    const labels = Object.values(REVIEW_BONUSES).map((bonus) => bonus.label);
    expect(new Set(labels).size).toBe(labels.length);
  });
  it("each bonus name opens its own example page", () => {
    expect(REVIEW_BONUSES.menuPdf.example).toBe("/contoh-menu-pdf");
    expect(REVIEW_BONUSES.linkBio.example).toBe("/contoh-link-bio");
    expect(REVIEW_BONUSES.menuBook.example).toBe("/contoh-buku-menu");
    const pages = Object.values(REVIEW_BONUSES).map((bonus) => bonus.example);
    expect(new Set(pages).size).toBe(pages.length);
  });
});
