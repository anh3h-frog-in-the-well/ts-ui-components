import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "../components/icon";

describe("Icon", () => {
  it("loads an SVG file and forwards image props", () => {
    render(
      <Icon
        alt="Settings"
        className="custom-icon"
        data-testid="icon"
        height={24}
        src="/settings.svg"
        width={24}
      />,
    );

    const icon = screen.getByRole("img", { name: "Settings" });
    expect(icon.getAttribute("src")).toBe("/settings.svg");
    expect(icon.classList.contains("custom-icon")).toBe(true);
    expect(icon.getAttribute("width")).toBe("24");
    expect(icon.getAttribute("height")).toBe("24");
  });

  it("treats an icon without alt text as decorative", () => {
    render(<Icon data-testid="icon" src="/decorative.svg" />);

    const icon = screen.getByTestId("icon");
    expect(icon.getAttribute("alt")).toBe("");
  });
});
