import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { NAV_ITEMS, TEAMS } from "@/content/site";
import ContactPage from "./contact/page";
import FixturesPage from "./fixtures/page";
import JoinPage from "./join/page";
import NewsPage from "./news/page";
import PrivacyPage from "./privacy/page";
import sitemap from "./sitemap";
import robots from "./robots";
import TeamsPage from "./teams/page";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("navigation", () => {
  it("renders every nav item with its route", () => {
    render(<SiteHeader siteName="Swindon Hunters Cricket Club" />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    for (const item of NAV_ITEMS) {
      const link = nav.querySelector(`a[href="${item.href}"]`);
      expect(link?.textContent).toBe(item.label);
    }
  });

  it("renders the footer privacy link", () => {
    render(<SiteFooter siteName="Swindon Hunters Cricket Club" />);
    expect(screen.getByRole("link", { name: "Privacy" }).getAttribute("href")).toBe("/privacy");
  });
});

describe("public pages", () => {
  it("lists the three teams with 11 synthetic member placeholders each", () => {
    render(<TeamsPage />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(3);
    expect(TEAMS).toHaveLength(3);
    for (const team of TEAMS) {
      expect(team.members).toHaveLength(11);
      expect(team.members.every((member) => member.synthetic)).toBe(true);
    }
  });

  it("lists news posts", () => {
    render(<NewsPage />);
    expect(screen.getAllByRole("heading", { level: 2 }).length).toBeGreaterThan(0);
  });

  it("renders the privacy page", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Privacy" })).toBeTruthy();
  });

  it("shows a fallback when Play-Cricket URL is not configured", () => {
    vi.stubEnv("PLAY_CRICKET_URL", "");
    render(<FixturesPage />);
    expect(screen.getByRole("status")).toBeTruthy();
  });

  it("links to Play-Cricket safely when configured", () => {
    vi.stubEnv("PLAY_CRICKET_URL", "https://example.com/club");
    render(<FixturesPage />);
    const link = screen.getByRole("link", { name: "View on Play-Cricket" });
    expect(link.getAttribute("href")).toBe("https://example.com/club");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("shows a mailto link on Join Us and Contact when configured", () => {
    vi.stubEnv("CONTACT_EMAIL", "club@example.com");
    const { unmount } = render(<JoinPage />);
    expect(screen.getByRole("link", { name: "Email the club" }).getAttribute("href")).toContain("mailto:club@example.com");
    unmount();
    render(<ContactPage />);
    expect(screen.getByRole("link", { name: "club@example.com" })).toBeTruthy();
  });

  it("shows a fallback on Join Us when no contact email is configured", () => {
    vi.stubEnv("CONTACT_EMAIL", "");
    render(<JoinPage />);
    expect(screen.getByRole("status")).toBeTruthy();
  });
});

describe("seo", () => {
  it("sitemap includes core pages and no duplicates", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("http://localhost:3000/join");
    expect(urls).toContain("http://localhost:3000/privacy");
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("robots disallows the api", () => {
    expect(robots().rules).toMatchObject({ disallow: "/api/" });
  });
});

describe("teams", () => {
  it("renders the correct number of teams", () => {
    render(<TeamsPage />);
    expect(screen.getAllByRole("heading", { level: 2 }).length).toBe(TEAMS.length);
  });
});
