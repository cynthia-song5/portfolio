import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("shows the page, theme toggle, and footer straight away", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("cynthia song");
    expect(screen.getByRole("button", { name: /switch to (dark|light) mode/ })).toBeInTheDocument();
    expect(document.getElementById("experience")).not.toBeNull();
    expect(document.getElementById("work")).not.toBeNull();
    expect(screen.getByText(/last updated/)).toBeInTheDocument();
  });

  it("plays the thread intro as decoration, with no folder to click", () => {
    render(<App />);

    expect(screen.getByTestId("thread-intro")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("button", { name: "open portfolio" })).not.toBeInTheDocument();
  });
});
