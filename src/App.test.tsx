import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, act, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { FOLDER_OPEN_MS } from "./components/FolderSplash";

const openFolder = async () => {
  vi.useFakeTimers();
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  await user.click(screen.getByRole("button", { name: "open portfolio" }));
  act(() => {
    vi.advanceTimersByTime(FOLDER_OPEN_MS);
  });
};

describe("App", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows only the folder before it is opened", () => {
    render(<App />);
    expect(screen.getByRole("button", { name: "open portfolio" })).toBeInTheDocument();
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("shows the nav and footer after the folder opens", async () => {
    render(<App />);
    await openFolder();

    const nav = screen.getByRole("navigation", { name: "main" });
    expect(nav).toBeInTheDocument();
    for (const label of ["about", "experience", "work"]) {
      expect(within(nav).getByRole("link", { name: label })).toBeInTheDocument();
    }
    expect(screen.getByText(/last updated/)).toBeInTheDocument();
  });
});
