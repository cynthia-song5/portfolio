import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectModal from "./ProjectModal";
import type { Project } from "@/data/projects";

const project: Project = {
  id: "p",
  title: "Test Project",
  subtitle: "A subtitle",
  tags: ["develop"],
  date: "2026",
  body: ["the story"],
  built: ["did a thing", "did another"],
  result: "big impact",
  skills: ["React"],
  category: ["develop"],
  links: [{ label: "repo", url: "https://example.com/repo" }],
};

describe("ProjectModal", () => {
  it("renders nothing when there is no project", () => {
    render(<ProjectModal project={null} onClose={() => {}} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders an accessible dialog with every section and focuses close", () => {
    render(<ProjectModal project={project} onClose={() => {}} />);
    const dialog = screen.getByRole("dialog", { name: "Test Project" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("button", { name: "close" })).toHaveFocus();
    for (const text of ["the story", "did a thing", "big impact", "React"]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "repo" })).toHaveAttribute("href", "https://example.com/repo");
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("shows no result line when the project has none", () => {
    render(<ProjectModal project={{ ...project, result: undefined }} onClose={() => {}} />);
    expect(screen.getByText("the story")).toBeInTheDocument();
    expect(screen.queryByText("big impact")).not.toBeInTheDocument();
  });

  it("closes on Escape, on backdrop click, and on the close button, but not on inner click", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ProjectModal project={project} onClose={onClose} />);

    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);

    await user.click(screen.getByText("the story"));
    expect(onClose).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "close" }));
    expect(onClose).toHaveBeenCalledTimes(2);

    await user.click(screen.getByTestId("modal-backdrop"));
    expect(onClose).toHaveBeenCalledTimes(3);
  });
});
