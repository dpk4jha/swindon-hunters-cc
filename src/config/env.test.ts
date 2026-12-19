import { describe, expect, it } from "vitest";
import { loadConfig } from "./env";

describe("loadConfig", () => {
  it("uses defaults", () => {
    expect(loadConfig({})).toEqual({
      siteName: "Swindon Hunters Cricket Club",
      siteUrl: "http://localhost:3000",
      logLevel: "info",
    });
  });

  it("ignores invalid log levels", () => {
    expect(loadConfig({ LOG_LEVEL: "loud" }).logLevel).toBe("info");
  });
});
