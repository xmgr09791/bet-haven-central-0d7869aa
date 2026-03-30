import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { Navbar } from "../Navbar";

const renderNavbar = () =>
  render(
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <Navbar />
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );

describe("Navbar", () => {
  it("renders logo", () => {
    renderNavbar();
    // Logo renders first character in the icon box
    const logoBox = document.querySelector(".bg-primary .font-display");
    expect(logoBox).toBeInTheDocument();
  });

  it("renders login and signup links", () => {
    renderNavbar();
    expect(screen.getByText("LOGIN")).toBeInTheDocument();
    expect(screen.getByText("SIGNUP")).toBeInTheDocument();
  });

  it("renders search input on desktop", () => {
    renderNavbar();
    const inputs = screen.getAllByPlaceholderText("Search Events");
    expect(inputs.length).toBeGreaterThan(0);
  });

  it("toggles mobile menu on hamburger click", () => {
    renderNavbar();
    // Mobile menu should not show nav links initially (they're in desktop nav)
    const menuButton = screen.getByRole("button", { name: "" }); // hamburger
    // Find the menu toggle button (last button that's not theme toggle)
    const buttons = document.querySelectorAll("button");
    const hamburger = Array.from(buttons).find(
      (b) => b.classList.contains("md:hidden") && b.querySelector("svg")
    );
    expect(hamburger).toBeTruthy();
    if (hamburger) {
      fireEvent.click(hamburger);
      // After opening, mobile menu should show Rules link
      expect(screen.getByText("Rules")).toBeInTheDocument();
    }
  });

  it("renders theme toggle button", () => {
    renderNavbar();
    const themeBtn = screen.getByTitle(/mode/i);
    expect(themeBtn).toBeInTheDocument();
  });
});
