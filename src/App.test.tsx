import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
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
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });

  it("shows the page, theme toggle, and footer after the folder opens", async () => {
    render(<App />);
    await openFolder();

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("cynthia song");
    expect(screen.getByRole("button", { name: /switch to (dark|light) mode/ })).toBeInTheDocument();
    expect(document.getElementById("experience")).not.toBeNull();
    expect(document.getElementById("work")).not.toBeNull();
    expect(screen.getByText(/last updated/)).toBeInTheDocument();
  });
});
