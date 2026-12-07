import { describe, expect, it } from "vitest";

import { LINK_BIO_FREE_YEARS, LINK_BIO_REVISIONS_PER_MONTH, LINK_BIO_TERMS } from "@/lib/link-bio-terms";

describe("link bio terms", () => {
  it("is free for 1 year", () => {
    expect(LINK_BIO_FREE_YEARS).toBe(1);
    expect(LINK_BIO_TERMS.some((term) => term.title === "Gratis selama 1 tahun")).toBe(true);
  });

  it("allows 2 revisions per month", () => {
    expect(LINK_BIO_REVISIONS_PER_MONTH).toBe(2);
    expect(LINK_BIO_TERMS.some((term) => term.description.includes("2 kali revisi per bulan"))).toBe(true);
  });

  it("points renewal after the free year to the admin without naming a price", () => {
    const renewal = LINK_BIO_TERMS.find((term) => /perpanjangan/i.test(term.title));
    expect(renewal?.description).toContain("tanyakan langsung ke admin");
    expect(LINK_BIO_TERMS.some((term) => /rp\s?\d/i.test(`${term.title} ${term.description}`))).toBe(false);
  });

  it("states that an own domain costs extra", () => {
    expect(LINK_BIO_TERMS.some((term) => /domain sendiri/i.test(term.title) && /biaya tambahan/i.test(term.title))).toBe(true);
  });
});
