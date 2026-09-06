import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import About from "./About";
import { site } from "@/data/site";

describe("About", () => {
  it("renders the photo and every about paragraph inside #about", () => {
    render(<About />);
    expect(document.getElementById("about")).not.toBeNull();
    expect(screen.getByRole("img", { name: "cynthia song" })).toBeInTheDocument();
    for (const paragraph of site.about) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });
});
