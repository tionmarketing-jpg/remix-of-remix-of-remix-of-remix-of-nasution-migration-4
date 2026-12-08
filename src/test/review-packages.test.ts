import { describe, expect, it } from "vitest";

import { REVIEW_ADDITIONAL, REVIEW_BONUSES, REVIEW_PACKAGES } from "@/lib/review-packages";

const byId = (id: string) => REVIEW_PACKAGES.find((p) => p.id === id);

describe("review packages", () => {
  it("Cinematic costs 500000 without voice over and sits below Basic", () => {
    expect(REVIEW_PACKAGES[0].id).toBe("cinematic");
    expect(byId("cinematic")?.price).toBe(500_000);
    expect(byId("cinematic")?.voiceOver).toBe(false);
    expect(byId("cinematic")?.bonuses).toEqual([]);
  });
  it("Basic costs 1000000 with voice over", () => {
    expect(byId("basic")?.price).toBe(1_000_000);
    expect(byId("basic")?.voiceOver).toBe(true);
  });
  it("Super costs 1500000", () => {
    expect(byId("super")?.price).toBe(1_500_000);
  });
  it("Excellent costs 2000000", () => {
    expect(byId("excellent")?.price).toBe(2_000_000);
  });
  it("Excellent includes collab with one media", () => {
    expect(byId("excellent")?.mediaCollab).toBe(1);
    expect(byId("basic")?.mediaCollab).toBe(0);
    expect(byId("super")?.mediaCollab).toBe(0);
  });
  it("additional collab with one media costs 150000", () => {
    expect(REVIEW_ADDITIONAL.price).toBe(150_000);
  });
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
