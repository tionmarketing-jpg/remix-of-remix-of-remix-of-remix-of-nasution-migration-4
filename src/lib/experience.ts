/** The year Nasution Boy started working, as stated by the owner. */
export const CAREER_START_YEAR = 2017;

/** Whole years of experience, counted by calendar year so it stays current without edits. */
export function yearsOfExperience(now: Date = new Date()): number {
  return Math.max(0, now.getFullYear() - CAREER_START_YEAR);
}

/** Team members available to help client businesses, as stated by the owner ("more than 150"). */
export const TEAM_SIZE = 150;

/** Brands that have worked with Nasution Boy, as stated by the owner ("more than 500"). */
export const BRAND_COUNT = 500;
