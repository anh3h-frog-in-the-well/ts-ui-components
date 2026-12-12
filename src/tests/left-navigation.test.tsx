import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LeftNavigation } from "../components/left-navigation";

class MockIntersectionObserver implements IntersectionObserver {
  static instances: MockIntersectionObserver[] = [];

  readonly root: Element | Document | null = null;
  readonly thresholds = [0];
  readonly observedElements: Element[] = [];
  readonly rootMargin: string;

  constructor(
    private readonly callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit,
  ) {
    this.rootMargin = options?.rootMargin ?? "0px";
    MockIntersectionObserver.instances.push(this);
  }

  observe(target: Element) {
    this.observedElements.push(target);
  }

  unobserve() {}

  disconnect() {}

  takeRecords() {
    return [];
  }

  trigger(target: Element, isIntersecting: boolean) {
    this.callback(
      [{ target, isIntersecting } as IntersectionObserverEntry],
      this,
    );
  }
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  MockIntersectionObserver.instances = [];
  Reflect.deleteProperty(window, "scrollY");
});

describe("LeftNavigation", () => {
  it("activates the section that crosses its intersection zone", () => {
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    const { container } = render(
      <>
        <div id="buttons" />
        <div id="input" />
        <LeftNavigation
          sections={[
            { id: "buttons", label: "Buttons" },
            { id: "input", label: "Input" },
          ]}
        />
      </>,
    );

    const observer = MockIntersectionObserver.instances[0];
    const buttonsSection = container.querySelector("#buttons")!;
    const inputSection = container.querySelector("#input")!;
    const buttonsLink = screen.getByRole("link", { name: "Buttons" });
    const inputLink = screen.getByRole("link", { name: "Input" });

    expect(buttonsLink.getAttribute("aria-current")).toBe("location");

    act(() => observer.trigger(inputSection, true));
    expect(inputLink.getAttribute("aria-current")).toBe("location");
    expect(buttonsLink.getAttribute("aria-current")).toBeNull();

    act(() => observer.trigger(buttonsSection, true));
    expect(buttonsLink.getAttribute("aria-current")).toBe("location");
    expect(inputLink.getAttribute("aria-current")).toBeNull();
  });
});
