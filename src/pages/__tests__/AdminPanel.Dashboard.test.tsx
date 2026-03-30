import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import AdminPanel from "../AdminPanel";

const renderPanel = () =>
  render(
    <BrowserRouter>
      <AuthProvider>
        <AdminPanel />
      </AuthProvider>
    </BrowserRouter>
  );

describe("AdminPanel - Dashboard Tab (default)", () => {
  it("renders all stat cards", () => {
    renderPanel();
    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("Active Users")).toBeInTheDocument();
    expect(screen.getByText("Total Deposits")).toBeInTheDocument();
    expect(screen.getByText("Total Withdrawals")).toBeInTheDocument();
    expect(screen.getByText("Pending Deposits")).toBeInTheDocument();
    expect(screen.getByText("Pending Withdrawals")).toBeInTheDocument();
    expect(screen.getByText("Live Matches")).toBeInTheDocument();
    expect(screen.getByText("Total Bets")).toBeInTheDocument();
  });

  it("renders stat values", () => {
    renderPanel();
    expect(screen.getByText("12,450")).toBeInTheDocument();
    expect(screen.getByText("8,320")).toBeInTheDocument();
    expect(screen.getByText("₹45.2L")).toBeInTheDocument();
    expect(screen.getByText("₹21.8L")).toBeInTheDocument();
    expect(screen.getByText("23")).toBeInTheDocument();
    expect(screen.getByText("15")).toBeInTheDocument();
    expect(screen.getByText("8")).toBeInTheDocument();
    expect(screen.getByText("34,200")).toBeInTheDocument();
  });

  it("renders recent deposits section", () => {
    renderPanel();
    expect(screen.getByText("Recent Deposits")).toBeInTheDocument();
    const rahuls = screen.getAllByText("Rahul Sharma");
    expect(rahuls.length).toBeGreaterThan(0);
    expect(screen.getByText("+₹5,000")).toBeInTheDocument();
  });

  it("renders recent withdrawals section", () => {
    renderPanel();
    expect(screen.getByText("Recent Withdrawals")).toBeInTheDocument();
    expect(screen.getByText("Karan Mehta")).toBeInTheDocument();
    expect(screen.getByText("-₹8,000")).toBeInTheDocument();
  });

  it("renders sidebar with nav items", () => {
    renderPanel();
    expect(screen.getByText("ADMIN")).toBeInTheDocument();
    const dashboards = screen.getAllByText("Dashboard");
    expect(dashboards.length).toBeGreaterThanOrEqual(2); // sidebar + header
    expect(screen.getByText("Users")).toBeInTheDocument();
    expect(screen.getByText("Agents")).toBeInTheDocument();
    const deposits = screen.getAllByText("Deposits");
    expect(deposits.length).toBeGreaterThan(0);
    const withdrawals = screen.getAllByText("Withdrawals");
    expect(withdrawals.length).toBeGreaterThan(0);
    expect(screen.getByText("Matches")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
  });

  it("renders Super Admin badge", () => {
    renderPanel();
    expect(screen.getByText("Super Admin")).toBeInTheDocument();
  });

  it("renders Back to Site link", () => {
    renderPanel();
    expect(screen.getByText("Back to Site")).toBeInTheDocument();
  });
});
