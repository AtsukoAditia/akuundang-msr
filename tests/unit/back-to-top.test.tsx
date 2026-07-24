import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BackToTop from "@/components/invitation/BackToTop";

describe("BackToTop", () => {
  it("renders without crashing", () => {
    render(<BackToTop />);
    expect(screen.getByRole("button", { name: /kembali ke atas/i })).toBeInTheDocument();
  });

  it("is hidden when not scrolled", () => {
    render(<BackToTop />);
    expect(screen.getByRole("button")).not.toBeVisible();
  });

  it("scrolls to top when clicked", async () => {
    const user = userEvent.setup();
    render(<BackToTop />);
    window.scrollTo = vi.fn();
    const button = screen.getByRole("button");
    await user.click(button);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});
