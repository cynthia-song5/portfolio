import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Work from "./Work";
import { projects } from "@/data/projects";
import { availableCategories, filterProjects, CATEGORY_LABELS } from "@/lib/filter";

const cards = () => screen.getAllByRole("button", { name: /view details$/ });

describe("Work", () => {
  it("renders every project by default", () => {
    render(<Work />);
    expect(document.getElementById("work")).not.toBeNull();
    expect(cards()).toHaveLength(projects.length);
  });

  it("shows 'all' plus one pill per category in use, and no empty ones", () => {
    render(<Work />);
    const group = screen.getByRole("group", { name: "filter projects" });
    const labels = Array.from(group.querySelectorAll("button")).map((b) => b.textContent);
    expect(labels).toEqual(["all", ...availableCategories(projects).map((c) => CATEGORY_LABELS[c])]);
    expect(screen.getByRole("button", { name: "all" })).toHaveAttribute("aria-pressed", "true");
  });

  it("narrows the grid when a category pill is pressed", async () => {
    const user = userEvent.setup();
    render(<Work />);
    const [first] = availableCategories(projects);
    await user.click(screen.getByRole("button", { name: CATEGORY_LABELS[first] }));
    expect(cards()).toHaveLength(filterProjects(projects, first).length);
    expect(screen.getByRole("button", { name: CATEGORY_LABELS[first] })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "all" })).toHaveAttribute("aria-pressed", "false");
  });

  it("opens the modal from a card and returns focus to that card on close", async () => {
    const user = userEvent.setup();
    render(<Work />);
    const [firstCard] = cards();

    await user.click(firstCard);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "close" })).toHaveFocus();

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(firstCard).toHaveFocus();
  });

  it("opens the modal from the keyboard", async () => {
    const user = userEvent.setup();
    render(<Work />);
    cards()[0].focus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
