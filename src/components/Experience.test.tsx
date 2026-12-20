import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Experience, { ExperienceRow } from "./Experience";
import type { Experience as Entry } from "@/data/experience";

const withBullets: Entry = {
  id: "acme",
  role: "engineer",
  company: "Acme",
  period: "jan 2026 – now",
  bullets: ["shipped the widget", "fixed the gadget"],
};

const withoutBullets: Entry = {
  id: "quiet",
  role: "intern",
  company: "Quiet Co",
  period: "2025",
  note: "incoming",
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

  it("renders a static row when there are no bullets", () => {
    render(
      <ul>
        <ExperienceRow entry={withoutBullets} />
      </ul>,
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("listitem")).toHaveTextContent("Quiet Co, intern (incoming)2025");
  });
});

describe("Experience", () => {
  it("renders inside #experience with one row per entry", async () => {
    const { experience } = await import("@/data/experience");
    render(<Experience />);
    expect(document.getElementById("experience")).not.toBeNull();
    expect(screen.getByRole("list", { name: "experience" }).children).toHaveLength(experience.length);
  });

  it("marks a current role with a star and leaves others unmarked", () => {
    const { rerender } = render(
      <ul>
        <ExperienceRow entry={{ ...withBullets, current: true }} />
      </ul>,
    );
    expect(screen.getByRole("img", { name: "current" })).toBeInTheDocument();

    rerender(
      <ul>
        <ExperienceRow entry={withBullets} />
      </ul>,
    );
    expect(screen.queryByRole("img", { name: "current" })).not.toBeInTheDocument();
  });
});
