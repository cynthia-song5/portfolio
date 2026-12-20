import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import Footer from "./Footer";
import { site } from "@/data/site";

describe("Footer", () => {
  it("renders the tagline, the social links, and the last-updated line", () => {
    render(<Footer />);
    expect(screen.getByText(/made with love & heytea/)).toBeInTheDocument();
    const list = screen.getByRole("list", { name: "elsewhere" });
    const expected: Record<string, string> = {
      email: `mailto:${site.email}`,
      github: site.github,
      linkedin: site.linkedin,
      x: site.x,
      substack: site.substack,
      strava: site.strava,
      spotify: site.spotify,
    };
    for (const [label, href] of Object.entries(expected)) {
      expect(within(list).getByRole("link", { name: label })).toHaveAttribute("href", href);
    }
    expect(screen.getByText(`last updated ${site.lastUpdated}`)).toBeInTheDocument();
  });
});
