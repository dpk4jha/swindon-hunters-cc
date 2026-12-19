import { describe, expect, it } from "vitest";
import { loadConfig } from "./env";

describe("loadConfig", () => {
  it("uses defaults", () => {
    expect(loadConfig({})).toEqual({
      siteName: "Swindon Hunters Cricket Club",
      siteUrl: "http://localhost:3000",
      contactEmail: null,
      playCricketUrl: null,
      logLevel: "info",
    });
  });

  it("ignores invalid log levels", () => {
    expect(loadConfig({ LOG_LEVEL: "loud" }).logLevel).toBe("info");
  });

  it("accepts a valid contact email and rejects an invalid one", () => {
    expect(loadConfig({ CONTACT_EMAIL: "info@example.com" }).contactEmail).toBe("info@example.com");
    expect(loadConfig({ CONTACT_EMAIL: "not-an-email" }).contactEmail).toBeNull();
  });

  it("accepts only http(s) Play-Cricket URLs", () => {
    expect(loadConfig({ PLAY_CRICKET_URL: "https://example.com/club" }).playCricketUrl).toBe(
      "https://example.com/club",
    );
    expect(loadConfig({ PLAY_CRICKET_URL: "javascript:alert(1)" }).playCricketUrl).toBeNull();
  });
});
