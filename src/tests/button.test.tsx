import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../components/button";
import { Icon } from "../components/icon";

describe("Button", () => {
  it("uses a safe button type and forwards native props and events", () => {
    const handleClick = vi.fn();

    render(
      <Button className="custom-button" onClick={handleClick}>
        Save
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.classList.contains("custom-button")).toBe(true);

    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("supports variant, size, submit type, and disabled state", () => {
    render(
      <Button disabled size="lg" type="submit" variant="destructive">
        Delete
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Delete" });
    expect(button.getAttribute("type")).toBe("submit");
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(button.className).toContain("bg-red-600");
    expect(button.className).toContain("h-11");
  });

  it("renders image children alongside the label", () => {
    render(
      <Button>
        <Icon alt="" data-testid="button-image" src="/button.svg" />
        Upload
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Upload" });
    expect(button.firstElementChild).toBe(screen.getByTestId("button-image"));
    expect(screen.getByTestId("button-image").getAttribute("src")).toBe(
      "/button.svg",
    );
  });
});
