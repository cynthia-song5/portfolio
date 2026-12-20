import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Work from "./Work";
import { projects } from "@/data/projects";

const cards = () => screen.getAllByRole("button", { name: /view details$/ });

describe("Work", () => {
  it("renders every project by default", () => {
    render(<Work />);
    expect(document.getElementById("work")).not.toBeNull();
    expect(cards()).toHaveLength(projects.length);
  });

  it("shows an award line only on projects that have one", () => {
    render(<Work />);
    for (const project of projects.filter((p) => p.award)) {
      expect(screen.getByText(project.award!)).toBeInTheDocument();
    }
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
