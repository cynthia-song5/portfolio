import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "./Hero";
import { site } from "@/data/site";

describe("Hero", () => {
  it("renders the name, roles, tagline, currently line, and recruiter links", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: site.name })).toBeInTheDocument();
    for (const role of site.roles) {
      expect(screen.getByText(role)).toBeInTheDocument();
    }
    expect(screen.getByText(site.tagline)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: site.currently.text })).toHaveAttribute("href", site.currently.link);
    expect(screen.getByRole("link", { name: "email" })).toHaveAttribute("href", `mailto:${site.email}`);
    expect(screen.getByRole("link", { name: "github" })).toHaveAttribute("href", site.github);
    expect(screen.getByRole("link", { name: "linkedin" })).toHaveAttribute("href", site.linkedin);
    expect(screen.queryByRole("link", { name: "resume" })).not.toBeInTheDocument();
  });
});
