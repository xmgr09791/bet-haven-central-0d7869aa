import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Login from "../Login";

const renderLogin = () =>
  render(
    <BrowserRouter>
      <AuthProvider>
        <Login />
      </AuthProvider>
    </BrowserRouter>
  );

describe("Login Page", () => {
  it("renders logo and tagline", () => {
    renderLogin();
    expect(screen.getByText("ANNA")).toBeInTheDocument();
    expect(screen.getByText("EXCH")).toBeInTheDocument();
    expect(screen.getByText("India's Most Trusted Betting Exchange")).toBeInTheDocument();
  });

  it("renders login form fields", () => {
    renderLogin();
    const loginElements = screen.getAllByText("LOGIN");
    expect(loginElements.length).toBe(2); // heading + button
    expect(screen.getByPlaceholderText("Enter password")).toBeInTheDocument();
  });

  it("renders remember me and forgot password", () => {
    renderLogin();
    expect(screen.getByText("Remember me")).toBeInTheDocument();
    expect(screen.getByText("Forgot Password?")).toBeInTheDocument();
  });

  it("renders demo credentials section", () => {
    renderLogin();
    expect(screen.getByText("Demo Login Accounts")).toBeInTheDocument();
  });

  it("fills demo credentials on Use click", () => {
    renderLogin();
    // Expand demo list
    fireEvent.click(screen.getByText("Demo Login Accounts"));
    // Click the first "Use" button (Admin)
    const useButtons = screen.getAllByText("Use");
    fireEvent.click(useButtons[0]);
    const usernameInput = screen.getByPlaceholderText("Enter username or mobile") as HTMLInputElement;
    const passwordInput = screen.getByPlaceholderText("Enter password") as HTMLInputElement;
    expect(usernameInput.value).toBe("admin");
    expect(passwordInput.value).toBe("admin123");
  });

  it("toggles password visibility", () => {
    renderLogin();
    const passwordInput = screen.getByPlaceholderText("Enter password") as HTMLInputElement;
    expect(passwordInput.type).toBe("password");
    // Click the eye toggle button (sibling of password input)
    const toggleBtn = passwordInput.parentElement?.querySelector("button") as HTMLButtonElement;
    fireEvent.click(toggleBtn);
    expect(passwordInput.type).toBe("text");
  });

  it("renders signup link", () => {
    renderLogin();
    expect(screen.getByText("Create Account")).toBeInTheDocument();
    const link = screen.getByText("Create Account").closest("a");
    expect(link).toHaveAttribute("href", "/signup");
  });

  it("renders back to home link", () => {
    renderLogin();
    expect(screen.getByText("← Back to Home")).toBeInTheDocument();
  });
});
