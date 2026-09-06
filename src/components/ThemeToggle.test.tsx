import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeToggle from "./ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();
  });

  it("starts light, switches to dark and persists, then switches back", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const toDark = screen.getByRole("button", { name: "switch to dark mode" });
    expect(toDark).toHaveAttribute("aria-pressed", "false");

    await user.click(toDark);
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("dark");

    const toLight = screen.getByRole("button", { name: "switch to light mode" });
    expect(toLight).toHaveAttribute("aria-pressed", "true");

    await user.click(toLight);
    expect(document.documentElement).not.toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("light");
  });

  it("reflects a dark class that was applied before it mounted", () => {
    document.documentElement.classList.add("dark");
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: "switch to light mode" })).toBeInTheDocument();
  });
});
