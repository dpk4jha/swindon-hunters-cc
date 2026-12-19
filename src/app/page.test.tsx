import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "./page";

describe("HomePage", () => {
  it("shows the club name, welcome text, join call to action and latest news", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Swindon Hunters Cricket Club :");
    expect(screen.getByText(/Welcome to the home of Swindon Hunters/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Join Us" }).getAttribute("href")).toBe("/join");
    expect(screen.getByRole("heading", { name: "Latest news" })).toBeTruthy();
  });
});
