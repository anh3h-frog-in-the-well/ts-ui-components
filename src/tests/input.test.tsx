import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "../components/input";

describe("Input", () => {
  it("forwards its ref and native input props", () => {
    const inputRef = createRef<HTMLInputElement>();

    render(
      <Input
        ref={inputRef}
        aria-label="Email address"
        className="custom-input"
        defaultValue="person@example.com"
        disabled
        type="email"
      />,
    );

    const input = screen.getByRole("textbox", { name: "Email address" });
    expect(input).toBe(inputRef.current);
    expect((input as HTMLInputElement).value).toBe("person@example.com");
    expect((input as HTMLInputElement).disabled).toBe(true);
    expect(input.classList.contains("custom-input")).toBe(true);
  });
});
