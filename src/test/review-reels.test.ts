import { describe, expect, it } from "vitest";

import { REVIEW_REELS } from "@/data/review-reels";

const EXISTING_REEL_URLS = [
  "DgHVpFiPY-U",
  "DgE6todPsAf",
  "Df_aNufvRcc",
  "DfKS_aDPFq7",
  "DfEX_hOPGdA",
  "Dd8ftpYvoWN",
  "Dd0xMciPmzZ",
  "DJd0Yucyv4g",
  "C5vPk95xBVy",
  "C53DIg-xg5H",
  "DgKcDs9vDmf",
  "DJBUZp4y4qY",
  "DHspO7gSEUx",
  "DgU1MpTvmaH",
].map((code) => `https://www.instagram.com/reel/${code}/`);

describe("REVIEW_REELS", () => {
  it("contains all 416 public Reels without duplicating a review URL", () => {
    const urls = REVIEW_REELS.map((reel) => reel.url);
    expect(REVIEW_REELS).toHaveLength(416);
    expect(new Set(urls).size).toBe(416);
  });

  it("preserves every review that was already on the site", () => {
    const urls = new Set(REVIEW_REELS.map((reel) => reel.url));
    for (const url of EXISTING_REEL_URLS) {
      expect(urls.has(url)).toBe(true);
    }
  });

  it("includes newly discovered Reels with complete display information", () => {
    const added = REVIEW_REELS.find((reel) => reel.url.endsWith("/Ddqf_PQSjgM/"));
    expect(added).toMatchObject({
      title: "Oohana Hotpot & Grill",
      category: "Kuliner & Kafe",
      wilayah: "Garut",
    });
    expect(added?.description.length).toBeGreaterThan(0);
    expect(added?.cover.length).toBeGreaterThan(0);
  });

  it("provides a thumbnail and accurate source width for every Reel", () => {
    for (const reel of REVIEW_REELS) {
      expect(reel.coverThumb.length).toBeGreaterThan(0);
      expect(reel.coverWidth).toBeGreaterThanOrEqual(320);
      expect(reel.coverWidth).toBeLessThanOrEqual(640);
    }
  });

  it("labels the Jogja coffee Reels as Yogyakarta instead of Depok", () => {
    expect(REVIEW_REELS.some((reel) => reel.wilayah === "Depok")).toBe(false);
    for (const code of ["CtQlMewrXRh", "CtJpq_HrIZY"]) {
      const reel = REVIEW_REELS.find((item) => item.url.endsWith(`/${code}/`));
      expect(reel?.wilayah).toBe("Yogyakarta");
    }
  });

  it("places the Sandal Callum review in Garut", () => {
    const reel = REVIEW_REELS.find((item) => item.url.endsWith("/DgU1MpTvmaH/"));
    expect(reel?.title).toBe("Sandal Callum 3Second");
    expect(reel?.wilayah).toBe("Garut");
  });
});
