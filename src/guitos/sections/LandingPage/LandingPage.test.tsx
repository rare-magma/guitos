import { PwaInstallProvider } from "@guitos/context/PwaInstallContext";
import { BudgetMother } from "@guitos/domain/budget.mother";
import { LandingPage } from "@guitos/sections/LandingPage/LandingPage";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { setBudgetMock } from "../../../setupTests";

describe("LandingPage", () => {
  const comp = <LandingPage loadingFromDB={false} showLandingPage={true} />;

  it("renders initial state", () => {
    render(comp);
    expect(
      screen.getByRole("button", { name: "get started with a new budget" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("import budget")).toBeInTheDocument();
    expect(
      screen.getByLabelText("help (opens in a new tab)"),
    ).toBeInTheDocument();
  });

  it("offers installation on the Getting Started screen when available", async () => {
    const prompt = vi.fn().mockResolvedValue({ outcome: "accepted" });
    const event = Object.assign(
      new Event("beforeinstallprompt", { cancelable: true }),
      { prompt },
    );
    render(<PwaInstallProvider>{comp}</PwaInstallProvider>);
    expect(
      screen.queryByRole("button", { name: "Install app" }),
    ).not.toBeInTheDocument();
    fireEvent(window, event);
    await userEvent.click(screen.getByRole("button", { name: "Install app" }));
    expect(prompt).toHaveBeenCalledTimes(1);
  });

  it("triggers new budget", async () => {
    render(comp);
    setBudgetMock.mockClear();
    const newButton = screen.getByRole("button", {
      name: "get started with a new budget",
    });
    await userEvent.click(newButton);
  });

  it("triggers upload", async () => {
    render(comp);
    const uploadEl = screen.getByTestId("import-form-control-landing-page");
    await userEvent.upload(
      uploadEl,
      new File([JSON.stringify(BudgetMother.testBudget())], "test"),
    );
    expect((uploadEl as HTMLInputElement).files).toHaveLength(1);
  });

  it("opens instructions in new tab", async () => {
    render(comp);
    const instructionsButton = screen.getByLabelText(
      "help (opens in a new tab)",
    );
    await userEvent.click(instructionsButton);
    expect(instructionsButton).toHaveAttribute(
      "href",
      "https://github.com/rare-magma/guitos#getting-started",
    );
  });

  it("renders loading spinner", () => {
    render(<LandingPage loadingFromDB={true} showLandingPage={true} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});
