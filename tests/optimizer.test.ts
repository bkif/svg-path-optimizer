import { describe, expect, it } from "vitest";
import { optimizeSvgPath } from "../src/optimizer.js";

describe("svg-path-optimizer", () => {
  it("rounds coordinates and collapses whitespace", () => {
    const out = optimizeSvgPath("M  10.12345   20.5000  L 30.000 40.9876 Z", 2);
    expect(out).toBe("M 10.12 20.5 L 30 40.99 Z");
  });
});
