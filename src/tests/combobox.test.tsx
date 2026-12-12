import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  Combobox,
  type ComboboxOption,
} from "../components/combobox";

const fruitOptions: ComboboxOption[] = [
  { value: "apple", label: "Apple" },
  { value: "apricot", label: "Apricot" },
  { value: "banana", label: "Banana" },
];

describe("Combobox", () => {
  it("passes its input through the ref prop", () => {
    const inputRef = createRef<HTMLInputElement>();

    render(
      <Combobox
        ref={inputRef}
        label="Fruit"
        options={fruitOptions}
      />,
    );

    expect(inputRef.current).toBe(
      screen.getByRole("combobox", { name: "Fruit" }),
    );
  });

  it("filters options and selects with keyboard navigation", () => {
    const handleValueChange = vi.fn();

    render(
      <Combobox
        label="Fruit"
        onValueChange={handleValueChange}
        options={fruitOptions}
      />,
    );

    const input = screen.getByRole("combobox", { name: "Fruit" });
    fireEvent.change(input, { target: { value: "ap" } });

    expect(screen.getByRole("option", { name: "Apple" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Apricot" })).toBeTruthy();
    expect(screen.queryByRole("option", { name: "Banana" })).toBeNull();

    fireEvent.keyDown(input, { key: "ArrowDown" });
    const activeOptionId = input.getAttribute("aria-activedescendant");
    expect(activeOptionId).toBe(
      screen.getByRole("option", { name: "Apricot" }).id,
    );

    fireEvent.keyDown(input, { key: "Enter" });
    expect(handleValueChange).toHaveBeenCalledWith("apricot");
    expect((input as HTMLInputElement).value).toBe("Apricot");
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(
      screen.getByRole("group", { name: "Selected values" }).textContent,
    ).toContain("Apricot");
  });

  it("supports multi-selection, displays removable values, and submits each value", () => {
    const handleValueChange = vi.fn();

    render(
      <Combobox
        defaultValue={["apple"]}
        label="Fruit"
        multiple
        name="fruit"
        onValueChange={handleValueChange}
        options={fruitOptions}
      />,
    );

    const input = screen.getByRole("combobox", { name: "Fruit" });
    expect(
      screen.getByRole("group", { name: "Selected values" }).textContent,
    ).toContain("Apple");

    fireEvent.click(input);
    expect(
      screen.getByRole("option", { name: "Apple" }).querySelector("svg"),
    ).not.toBeNull();
    expect(
      screen.getByRole("option", { name: "Apricot" }).querySelector("svg"),
    ).toBeNull();
    fireEvent.click(screen.getByRole("option", { name: "Apricot" }));

    expect(handleValueChange).toHaveBeenLastCalledWith(["apple", "apricot"]);
    expect(input.getAttribute("aria-expanded")).toBe("true");
    expect(
      screen.getByRole("option", { name: "Apricot" }).querySelector("svg"),
    ).not.toBeNull();
    expect(
      screen.getByRole("option", { name: "Apple" }).getAttribute("aria-selected"),
    ).toBe("true");
    expect(
      Array.from(
        document.querySelectorAll('input[type="hidden"][name="fruit"]'),
      ).map((hiddenInput) => (hiddenInput as HTMLInputElement).value),
    ).toEqual(["apple", "apricot"]);

    fireEvent.click(screen.getByRole("button", { name: "Remove Apple" }));
    expect(handleValueChange).toHaveBeenLastCalledWith(["apricot"]);
    expect(
      screen.getByRole("group", { name: "Selected values" }).textContent,
    ).toContain("Apricot");
  });

  it("skips disabled options and submits the selected value", () => {
    const options: ComboboxOption[] = [
      { value: "locked", label: "Locked", disabled: true },
      { value: "ready", label: "Ready" },
    ];

    render(
      <Combobox
        defaultValue="locked"
        label="Status"
        name="status"
        options={options}
      />,
    );

    const input = screen.getByRole("combobox", { name: "Status" });
    fireEvent.click(input);

    expect(input.getAttribute("aria-activedescendant")).toBe(
      screen.getByRole("option", { name: "Ready" }).id,
    );
    fireEvent.keyDown(input, { key: "Enter" });

    expect((input as HTMLInputElement).value).toBe("Ready");
    expect(
      (document.querySelector('input[type="hidden"][name="status"]') as
        | HTMLInputElement
        | null)?.value,
    ).toBe("ready");
  });

  it("shows an empty state and closes on Escape", () => {
    render(<Combobox label="Fruit" options={fruitOptions} />);
    const input = screen.getByRole("combobox", { name: "Fruit" });

    fireEvent.change(input, { target: { value: "not found" } });
    expect(screen.getByRole("status").textContent).toBe("No options found.");

    fireEvent.keyDown(input, { key: "Escape" });
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("requests another page at the bottom of the list and shows loading state", () => {
    const handleLoadMore = vi.fn();
    const { rerender } = render(
      <Combobox
        hasMore
        label="Fruit"
        onLoadMore={handleLoadMore}
        options={fruitOptions}
      />,
    );

    fireEvent.click(screen.getByRole("combobox", { name: "Fruit" }));
    const scrollArea = screen.getByRole("listbox").parentElement!;
    Object.defineProperties(scrollArea, {
      scrollTop: { configurable: true, value: 100 },
      clientHeight: { configurable: true, value: 100 },
      scrollHeight: { configurable: true, value: 200 },
    });

    fireEvent.scroll(scrollArea);
    expect(handleLoadMore).toHaveBeenCalledOnce();

    rerender(
      <Combobox
        hasMore
        label="Fruit"
        loading
        onLoadMore={handleLoadMore}
        options={fruitOptions}
      />,
    );
    fireEvent.scroll(scrollArea);
    expect(handleLoadMore).toHaveBeenCalledOnce();
    expect(screen.getByRole("status").textContent).toBe("Loading options...");

    rerender(
      <Combobox
        hasMore
        label="Fruit"
        onLoadMore={handleLoadMore}
        options={[...fruitOptions, { value: "blueberry", label: "Blueberry" }]}
      />,
    );
    fireEvent.scroll(scrollArea);
    expect(handleLoadMore).toHaveBeenCalledTimes(2);
  });
});
