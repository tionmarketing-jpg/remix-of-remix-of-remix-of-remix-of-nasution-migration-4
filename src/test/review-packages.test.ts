import { describe, expect, it } from "vitest";

import { REVIEW_PACKAGES } from "@/lib/review-packages";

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
});
