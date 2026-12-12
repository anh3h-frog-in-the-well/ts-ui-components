import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../components/button";
import { Checkbox } from "../components/checkbox";
import { Combobox } from "../components/combobox";
import {
  Form,
  type FormValidationErrors,
  type FormValues,
} from "../components/form";
import { Input } from "../components/input";

const frameworkOptions = [
  { value: "react", label: "React" },
  { value: "next", label: "Next.js" },
];

describe("Form", () => {
  it("submits values from inputs, checkboxes, and single- and multi-select comboboxes", () => {
    const handleSubmit = vi.fn();

    render(
      <Form aria-label="Profile" onSubmit={handleSubmit}>
        <Input name="displayName" defaultValue="Ada" />
        <Checkbox name="updates" value="yes" defaultChecked />
        <Checkbox name="terms" value="accepted" />
        <Combobox
          name="framework"
          defaultValue="react"
          options={frameworkOptions}
        />
        <Combobox
          multiple
          name="features"
          defaultValue={["react", "next"]}
          options={frameworkOptions}
        />
        <Button type="submit">Save</Button>
      </Form>,
    );

    fireEvent.submit(screen.getByRole("form", { name: "Profile" }));

    expect(handleSubmit).toHaveBeenCalledOnce();
    expect(handleSubmit.mock.calls[0][0]).toEqual({
      displayName: "Ada",
      updates: true,
      terms: false,
      framework: "react",
      features: ["react", "next"],
    });
  });

  it("blocks custom validation errors and submits once they pass", () => {
    const handleSubmit = vi.fn();
    const validate = vi.fn((values: FormValues): FormValidationErrors => {
      return values.code === "valid"
        ? {}
        : { code: "Enter the valid code." };
    });

    render(
      <Form
        aria-label="Code form"
        onSubmit={handleSubmit}
        validate={validate}
      >
        <Input name="code" defaultValue="" />
        <Button type="submit">Continue</Button>
      </Form>,
    );

    const form = screen.getByRole("form", { name: "Code form" });
    fireEvent.submit(form);

    expect(handleSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole("alert").textContent).toContain(
      "code: Enter the valid code.",
    );

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "valid" },
    });
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.submit(form);

    expect(handleSubmit).toHaveBeenCalledOnce();
    expect(handleSubmit.mock.calls[0][0]).toEqual({ code: "valid" });
    expect(validate).toHaveBeenCalledTimes(2);
  });

  it("uses native validity for required combobox selections", () => {
    render(
      <Form aria-label="Framework form">
        <Combobox
          label="Framework"
          name="framework"
          options={frameworkOptions}
          required
        />
      </Form>,
    );

    const input = screen.getByRole("combobox", {
      name: "Framework",
    }) as HTMLInputElement;
    expect(input.validity.valid).toBe(false);

    fireEvent.click(input);
    fireEvent.click(screen.getByRole("option", { name: "React" }));

    expect(input.validity.valid).toBe(true);
  });
});
