import { describe, expect, it } from "vitest";

import { isInspectShortcut } from "@/lib/inspect-deterrent";

const key = (k: string, mods: Partial<Record<"ctrlKey" | "metaKey" | "shiftKey" | "altKey", boolean>> = {}) => ({
  key: k,
  ctrlKey: false,
  metaKey: false,
  shiftKey: false,
  altKey: false,
  ...mods,
});

describe("inspect shortcuts", () => {
  it("blocks F12, view source and the inspect shortcuts", () => {
    expect(isInspectShortcut(key("F12"))).toBe(true);
    expect(isInspectShortcut(key("u", { ctrlKey: true }))).toBe(true);
    expect(isInspectShortcut(key("I", { ctrlKey: true, shiftKey: true }))).toBe(true);
    expect(isInspectShortcut(key("i", { metaKey: true, altKey: true }))).toBe(true);
  });

  it("leaves ordinary keys and copy/paste alone", () => {
    expect(isInspectShortcut(key("c", { ctrlKey: true }))).toBe(false);
    expect(isInspectShortcut(key("v", { ctrlKey: true }))).toBe(false);
    expect(isInspectShortcut(key("Tab"))).toBe(false);
    expect(isInspectShortcut(key("i"))).toBe(false);
  });
});
