import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Section from "./Section";

describe("Section", () => {
  it("renders the id, label, and children", () => {
    render(
      <Section id="about" label="about">
        <p>body text</p>
      </Section>,
    );
    const section = document.getElementById("about");
    expect(section).not.toBeNull();
    expect(screen.getByText("about")).toHaveClass("section-label");
    expect(screen.getByText("body text")).toBeInTheDocument();
  });

  it("uses the wide column when asked", () => {
    render(
      <Section id="work" label="work" wide>
        <p>x</p>
      </Section>,
    );
    expect(document.getElementById("work")).toHaveClass("max-w-wide");
  });
});
