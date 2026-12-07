import { describe, expect, it } from "vitest";
import { BRAND_COUNT, CAREER_START_YEAR, TEAM_SIZE, yearsOfExperience } from "@/lib/experience";

describe("years of experience", () => {
  it("starts counting from 2017", () => {
    expect(CAREER_START_YEAR).toBe(2017);
  });

  it("is 9 years in 2026", () => {
    expect(yearsOfExperience(new Date("2026-12-07T05:02:00+07:00"))).toBe(9);
  });

  it("grows by one each new year", () => {
    expect(yearsOfExperience(new Date("2027-06-01T12:00:00+07:00"))).toBe(10);
  });

  it("states a team of more than 150", () => {
    expect(TEAM_SIZE).toBe(150);
  });

  it("states more than 500 brands worked with", () => {
    expect(BRAND_COUNT).toBe(500);
  });
});
