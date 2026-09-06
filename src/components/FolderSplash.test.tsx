import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FolderSplash, { FOLDER_OPEN_MS } from "./FolderSplash";

describe("FolderSplash", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("calls onOpen once the open animation has finished", async () => {
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const onOpen = vi.fn();
    render(<FolderSplash onOpen={onOpen} />);

    await user.click(screen.getByRole("button", { name: "open portfolio" }));
    expect(onOpen).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(FOLDER_OPEN_MS);
    });
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it("opens from the keyboard", async () => {
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const onOpen = vi.fn();
    render(<FolderSplash onOpen={onOpen} />);

    screen.getByRole("button", { name: "open portfolio" }).focus();
    await user.keyboard("{Enter}");
    act(() => {
      vi.advanceTimersByTime(FOLDER_OPEN_MS);
    });
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it("ignores a second click while already opening", async () => {
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const onOpen = vi.fn();
    render(<FolderSplash onOpen={onOpen} />);

    const button = screen.getByRole("button", { name: "open portfolio" });
    await user.click(button);
    await user.click(button);
    act(() => {
      vi.advanceTimersByTime(FOLDER_OPEN_MS * 2);
    });
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
