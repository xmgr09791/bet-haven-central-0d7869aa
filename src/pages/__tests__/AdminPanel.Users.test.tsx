import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import AdminPanel from "../AdminPanel";

const renderUsersTab = () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <AdminPanel />
      </AuthProvider>
    </BrowserRouter>
  );
  fireEvent.click(screen.getByText("Users"));
};

describe("AdminPanel - Users Tab", () => {
  it("renders search input and Add User button", () => {
    renderUsersTab();
    expect(screen.getByPlaceholderText("Search users...")).toBeInTheDocument();
    expect(screen.getByText("+ Add User")).toBeInTheDocument();
  });

  it("renders user table with all users", () => {
    renderUsersTab();
    expect(screen.getByText("USR-001")).toBeInTheDocument();
    expect(screen.getByText("Rahul Sharma")).toBeInTheDocument();
    expect(screen.getByText("Amit Kumar")).toBeInTheDocument();
    expect(screen.getByText("Priya Patel")).toBeInTheDocument();
    expect(screen.getByText("Vikram Singh")).toBeInTheDocument();
    expect(screen.getByText("Sneha Reddy")).toBeInTheDocument();
    expect(screen.getByText("Karan Mehta")).toBeInTheDocument();
  });

  it("filters users by search", () => {
    renderUsersTab();
    fireEvent.change(screen.getByPlaceholderText("Search users..."), { target: { value: "Priya" } });
    expect(screen.getByText("Priya Patel")).toBeInTheDocument();
    expect(screen.queryByText("Amit Kumar")).not.toBeInTheDocument();
  });

  it("displays KYC badges", () => {
    renderUsersTab();
    const verifiedBadges = screen.getAllByText("verified");
    expect(verifiedBadges.length).toBeGreaterThan(0);
  });

  it("displays user balances", () => {
    renderUsersTab();
    expect(screen.getByText("₹10,000")).toBeInTheDocument();
    expect(screen.getByText("₹31,000")).toBeInTheDocument();
  });
});
