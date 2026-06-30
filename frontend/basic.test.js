import { describe, test, expect } from "vitest";

describe("Basic Tests", () => {
  test("simple math works", () => {
    expect(2 + 2).toBe(4);
  });

  test("string test", () => {
    expect("docker").toContain("dock");
  });
});