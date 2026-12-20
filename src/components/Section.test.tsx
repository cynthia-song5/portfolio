import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Section from "./Section";

describe("Section", () => {
  it("renders the id, label, hint, and children", () => {
    render(
      <Section id="experience" label="experience" hint="click to expand">
        <p>body text</p>
      </Section>,
    );
    expect(document.getElementById("experience")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("experience(click to expand)");
    expect(screen.getByText("body text")).toBeInTheDocument();
  });
});
