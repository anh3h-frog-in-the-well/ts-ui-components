import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/card";

describe("Card", () => {
  it("renders its composed sections and forwards attributes", () => {
    const { container } = render(
      <Card aria-label="Account summary" className="custom-card">
        <CardHeader>
          <CardTitle>Account summary</CardTitle>
          <CardDescription>Your current plan</CardDescription>
        </CardHeader>
        <CardContent>Free plan</CardContent>
        <CardFooter>Manage account</CardFooter>
      </Card>,
    );

    const card = container.querySelector('[aria-label="Account summary"]');
    expect(card?.classList.contains("custom-card")).toBe(true);
    expect(
      screen.getByRole("heading", { level: 3, name: "Account summary" }),
    ).toBeTruthy();
    expect(screen.getByText("Your current plan")).toBeTruthy();
    expect(screen.getByText("Free plan")).toBeTruthy();
    expect(screen.getByText("Manage account")).toBeTruthy();
  });
});
