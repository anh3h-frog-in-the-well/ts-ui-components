import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "../components/checkbox";

describe("Checkbox", () => {
  it("supports native checkbox state and change events", () => {
    const handleChange = vi.fn();

    render(
      <Checkbox
        aria-label="Accept terms"
        className="custom-checkbox"
        onChange={handleChange}
      />,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect((checkbox as HTMLInputElement).checked).toBe(false);
    expect(checkbox.classList.contains("custom-checkbox")).toBe(true);

    fireEvent.click(checkbox);
    expect((checkbox as HTMLInputElement).checked).toBe(true);
    expect(handleChange).toHaveBeenCalledOnce();
  });

  it("respects the native disabled state", () => {
    render(<Checkbox aria-label="Unavailable option" disabled />);

    const checkbox = screen.getByRole("checkbox", {
      name: "Unavailable option",
    });

    expect((checkbox as HTMLInputElement).disabled).toBe(true);
    expect(checkbox.className).toContain("disabled:cursor-not-allowed");
  });
});
