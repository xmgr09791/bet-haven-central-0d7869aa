import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { BottomNav } from "../BottomNav";

const renderBottomNav = () =>
  render(
    <BrowserRouter>
      <BottomNav />
    </BrowserRouter>
  );

describe("BottomNav", () => {
  it("renders all navigation items", () => {
    renderBottomNav();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("In-Play")).toBeInTheDocument();
    expect(screen.getByText("Casino")).toBeInTheDocument();
    expect(screen.getByText("Wallet")).toBeInTheDocument();
    expect(screen.getByText("Account")).toBeInTheDocument();
  });

  it("renders correct links", () => {
    renderBottomNav();
    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink).toHaveAttribute("href", "/");
    const casinoLink = screen.getByText("Casino").closest("a");
    expect(casinoLink).toHaveAttribute("href", "/casino");
  });

  it("highlights active route", () => {
    // Default route is "/" so Home should be active
    renderBottomNav();
    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink?.className).toContain("text-primary");
  });
});
