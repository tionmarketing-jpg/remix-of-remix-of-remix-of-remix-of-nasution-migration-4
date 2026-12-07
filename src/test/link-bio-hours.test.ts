import { describe, expect, it } from "vitest";

import { isOpenNow } from "@/lib/link-bio-hours";

describe("sample link-bio open status", () => {
  it("is open from 09.00 until just before 22.00 WIB", () => {
    expect(isOpenNow(new Date("2026-12-08T02:00:00Z"))).toBe(true); // 09.00 WIB
    expect(isOpenNow(new Date("2026-12-08T14:59:00Z"))).toBe(true); // 21.59 WIB
  });

  it("is closed outside those hours", () => {
    expect(isOpenNow(new Date("2026-12-08T01:59:00Z"))).toBe(false); // 08.59 WIB
    expect(isOpenNow(new Date("2026-12-08T15:00:00Z"))).toBe(false); // 22.00 WIB
    expect(isOpenNow(new Date("2026-12-07T18:48:00Z"))).toBe(false); // 01.48 WIB
  });
});
