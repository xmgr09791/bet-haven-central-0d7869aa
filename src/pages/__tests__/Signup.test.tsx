import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Signup from "../Signup";

const renderSignup = () =>
  render(
    <BrowserRouter>
      <Signup />
    </BrowserRouter>
  );

describe("Signup Page", () => {
  it("renders logo and tagline", () => {
    renderSignup();
    expect(screen.getByText("ANNA")).toBeInTheDocument();
    expect(screen.getByText("Create your account to start betting")).toBeInTheDocument();
  });

  it("renders all form fields", () => {
    renderSignup();
    expect(screen.getByText("SIGN UP")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your full name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Choose a username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("+91 98765 43210")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("your@email.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Min 6 characters")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Re-enter password")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter referral code")).toBeInTheDocument();
  });

  it("renders terms checkbox", () => {
    renderSignup();
    expect(screen.getByText("Terms & Conditions")).toBeInTheDocument();
    expect(screen.getByText("Privacy Policy")).toBeInTheDocument();
  });

  it("renders create account button", () => {
    renderSignup();
    expect(screen.getByText("CREATE ACCOUNT")).toBeInTheDocument();
  });

  it("renders login link", () => {
    renderSignup();
    const loginLink = screen.getByText("Login Here");
    expect(loginLink.closest("a")).toHaveAttribute("href", "/login");
  });

  it("toggles password visibility", () => {
    renderSignup();
    const passwordInput = screen.getByPlaceholderText("Min 6 characters") as HTMLInputElement;
    expect(passwordInput.type).toBe("password");
    const toggleBtn = passwordInput.parentElement?.querySelector("button") as HTMLButtonElement;
    fireEvent.click(toggleBtn);
    expect(passwordInput.type).toBe("text");
  });

  it("updates form fields on input", () => {
    renderSignup();
    const nameInput = screen.getByPlaceholderText("Enter your full name") as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: "Rahul Sharma" } });
    expect(nameInput.value).toBe("Rahul Sharma");

    const mobileInput = screen.getByPlaceholderText("+91 98765 43210") as HTMLInputElement;
    fireEvent.change(mobileInput, { target: { value: "9876543210" } });
    expect(mobileInput.value).toBe("9876543210");
  });

  it("renders back to home link", () => {
    renderSignup();
    expect(screen.getByText("← Back to Home")).toBeInTheDocument();
  });
});
