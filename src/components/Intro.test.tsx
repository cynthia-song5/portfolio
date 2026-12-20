import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Intro, { CURRENTLY_MS } from "./Intro";
import { site } from "@/data/site";

describe("Intro", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the name, tagline, and text links", () => {
    render(<Intro />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(`${site.name}, ${site.chineseName}`);
    expect(screen.getByText(site.tagline)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "email" })).toHaveAttribute("href", `mailto:${site.email}`);
    expect(screen.getByRole("link", { name: "github" })).toHaveAttribute("href", site.github);
    expect(screen.getByRole("link", { name: "linkedin" })).toHaveAttribute("href", site.linkedin);
    expect(screen.queryByRole("link", { name: "substack" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "prose" })).toHaveAttribute("href", site.substack);
    expect(screen.getByRole("link", { name: "IBE" })).toHaveAttribute("href", site.ibe);
    expect(screen.queryByRole("link", { name: "resume" })).not.toBeInTheDocument();
  });

  it("advances the currently line on click and on a timer", async () => {
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<Intro />);
    const button = screen.getByRole("button", { name: "show another" });
    expect(button).toHaveTextContent(site.currently[0]);

    await user.click(button);
    expect(button).toHaveTextContent(site.currently[1]);

    act(() => {
      vi.advanceTimersByTime(CURRENTLY_MS);
    });
    expect(button).toHaveTextContent(site.currently[2]);
  });
});
