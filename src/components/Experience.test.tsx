import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Experience, { ExperienceRow } from "./Experience";
import type { Experience as Entry } from "@/data/experience";

const withBullets: Entry = {
  id: "acme",
  role: "engineer",
  company: "Acme",
  period: "jan 2026 – present",
  current: true,
  bullets: ["shipped the widget", "fixed the gadget"],
};

const withoutBullets: Entry = {
  id: "quiet",
  role: "intern",
  company: "Quiet Co",
  period: "2025",
  bullets: [],
};

describe("ExperienceRow", () => {
  it("toggles its bullets and aria-expanded when clicked", async () => {
    const user = userEvent.setup();
    render(
      <ul>
        <ExperienceRow entry={withBullets} />
      </ul>,
    );
    const button = screen.getByRole("button", { name: /engineer/ });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("shipped the widget")).not.toBeInTheDocument();

    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("shipped the widget")).toBeInTheDocument();
    expect(screen.getByText("fixed the gadget")).toBeInTheDocument();
  });

  it("shows a current badge when the entry is current", () => {
    render(
      <ul>
        <ExperienceRow entry={withBullets} />
      </ul>,
    );
    expect(screen.getByText("current")).toBeInTheDocument();
  });

  it("renders a static row when there are no bullets", () => {
    render(
      <ul>
        <ExperienceRow entry={withoutBullets} />
      </ul>,
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByText("intern")).toBeInTheDocument();
    expect(screen.getByText("Quiet Co")).toBeInTheDocument();
  });
});

describe("Experience", () => {
  it("renders inside #experience with one row per entry", async () => {
    const { experience } = await import("@/data/experience");
    render(<Experience />);
    expect(document.getElementById("experience")).not.toBeNull();
    expect(screen.getAllByRole("listitem").filter((li) => li.classList.contains("border-t"))).toHaveLength(
      experience.length,
    );
  });
});
