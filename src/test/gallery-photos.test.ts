import { describe, expect, it } from "vitest";
import { GALLERY_POSTS } from "@/data/gallery-photos";

describe("photo gallery", () => {
  it("contains only the posts that feature Nasution Boy, without duplicates", () => {
    expect(GALLERY_POSTS).toHaveLength(24);
    expect(new Set(GALLERY_POSTS.map((post) => post.code)).size).toBe(24);
  });

  it("keeps only the selected personal photos, each with a thumbnail", () => {
    const photos = GALLERY_POSTS.flatMap((post) => post.photos);
    expect(photos).toHaveLength(45);
    for (const photo of photos) {
      expect(photo.src).not.toBe("");
      expect(photo.thumb).not.toBe("");
    }
    expect(GALLERY_POSTS.every((post) => post.photos.length > 0)).toBe(true);
  });

  it("leaves out the Cicalengka and graduation posts the owner removed", () => {
    const codes = GALLERY_POSTS.map((post) => post.code);
    for (const removed of ["Cs71qzHRFMh", "BnNnVrThmxz", "BnPeFB8Bn2A"]) {
      expect(codes).not.toContain(removed);
    }
  });
});
