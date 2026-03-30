import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import AgentPanel from "../AgentPanel";

const renderPanel = () =>
  render(
    <BrowserRouter>
      <AuthProvider>
        <AgentPanel />
      </AuthProvider>
    </BrowserRouter>
  );

// ============ DASHBOARD TAB (default) ============
describe("AgentPanel - Dashboard Tab", () => {
  it("renders stat cards", () => {
    renderPanel();
    expect(screen.getByText("My Balance")).toBeInTheDocument();
    expect(screen.getByText("Exposure")).toBeInTheDocument();
    expect(screen.getByText("Total Downline")).toBeInTheDocument();
    expect(screen.getByText("Active Downline")).toBeInTheDocument();
    expect(screen.getByText("My Share")).toBeInTheDocument();
    expect(screen.getByText("Commission Rate")).toBeInTheDocument();
  });

  it("renders top earners section", () => {
    renderPanel();
    expect(screen.getByText("Top Earners (Downline)")).toBeInTheDocument();
  });

  it("renders recent commission section", () => {
    renderPanel();
    expect(screen.getByText("Recent Commission")).toBeInTheDocument();
  });

  it("displays agent profile values", () => {
    renderPanel();
    expect(screen.getByText("70%")).toBeInTheDocument(); // share
    expect(screen.getByText("2.5%")).toBeInTheDocument(); // commission rate
    expect(screen.getByText("48")).toBeInTheDocument(); // total downline
    expect(screen.getByText("35")).toBeInTheDocument(); // active downline
  });
});

// ============ DOWNLINE TAB ============
describe("AgentPanel - Downline Tab", () => {
  const openDownline = () => {
    renderPanel();
    fireEvent.click(screen.getByText("Downline"));
  };

  it("renders search and role filters", () => {
    openDownline();
    expect(screen.getByPlaceholderText("Search downline...")).toBeInTheDocument();
    const stockists = screen.getAllByText("Stockist");
    expect(stockists.length).toBeGreaterThan(0);
    const agents = screen.getAllByText("Agent");
    expect(agents.length).toBeGreaterThan(0);
  });

  it("renders Add Downline button", () => {
    openDownline();
    expect(screen.getByText("Add Downline")).toBeInTheDocument();
  });

  it("renders downline table with users", () => {
    openDownline();
    expect(screen.getByText("AGT-101")).toBeInTheDocument();
    expect(screen.getByText("Suresh Stockist")).toBeInTheDocument();
    expect(screen.getByText("Ramesh Agent")).toBeInTheDocument();
  });

  it("filters by search", () => {
    openDownline();
    fireEvent.change(screen.getByPlaceholderText("Search downline..."), { target: { value: "Deepak" } });
    expect(screen.getByText("Deepak Agent")).toBeInTheDocument();
    expect(screen.queryByText("Suresh Stockist")).not.toBeInTheDocument();
  });

  it("filters by role", () => {
    openDownline();
    // Click "Stockist" filter — there are multiple "Stockist" texts (filter + role badges)
    const filterButtons = screen.getAllByText("Stockist");
    // The filter button is the first one (in filter bar)
    fireEvent.click(filterButtons[0]);
    expect(screen.getByText("Suresh Stockist")).toBeInTheDocument();
    expect(screen.getByText("Pradeep Stockist")).toBeInTheDocument();
    expect(screen.queryByText("Ramesh Agent")).not.toBeInTheDocument();
  });
});

// ============ COMMISSION TAB ============
describe("AgentPanel - Commission Tab", () => {
  const openCommission = () => {
    renderPanel();
    fireEvent.click(screen.getByText("Commission"));
  };

  it("renders summary cards", () => {
    openCommission();
    expect(screen.getByText("Total Commission")).toBeInTheDocument();
    expect(screen.getByText("Total Turnover")).toBeInTheDocument();
    expect(screen.getByText("Avg Comm Rate")).toBeInTheDocument();
  });

  it("renders type filter buttons", () => {
    openCommission();
    expect(screen.getByText("all")).toBeInTheDocument();
    expect(screen.getByText("match")).toBeInTheDocument();
    expect(screen.getByText("casino")).toBeInTheDocument();
  });

  it("renders commission table entries", () => {
    openCommission();
    const sureshEntries = screen.getAllByText("Suresh Stockist");
    expect(sureshEntries.length).toBeGreaterThan(0);
    expect(screen.getByText("India vs Australia")).toBeInTheDocument();
  });

  it("filters by casino type", () => {
    openCommission();
    fireEvent.click(screen.getByText("casino"));
    // Casino entries should be visible
    expect(screen.getByText("Casino - Roulette")).toBeInTheDocument();
    expect(screen.getByText("Casino - Teen Patti")).toBeInTheDocument();
    // Match entries should not be visible
    expect(screen.queryByText("India vs Australia")).not.toBeInTheDocument();
  });

  it("shows total row in footer", () => {
    openCommission();
    const totalCells = screen.getAllByText("Total");
    expect(totalCells.length).toBeGreaterThan(0);
  });
});

// ============ HIERARCHY TAB ============
describe("AgentPanel - Hierarchy Tab", () => {
  const openHierarchy = () => {
    renderPanel();
    fireEvent.click(screen.getByText("Hierarchy"));
  };

  it("renders hierarchy tree title", () => {
    openHierarchy();
    expect(screen.getByText("Agent Hierarchy Tree")).toBeInTheDocument();
  });

  it("renders root node (Master Agent)", () => {
    openHierarchy();
    expect(screen.getByText("Master Agent")).toBeInTheDocument();
  });

  it("renders child nodes", () => {
    openHierarchy();
    expect(screen.getByText("Suresh Stockist")).toBeInTheDocument();
    expect(screen.getByText("Anil Master")).toBeInTheDocument();
  });

  it("renders legend with role colors", () => {
    openHierarchy();
    const legends = ["Super Stockist", "Stockist", "Master", "Agent", "Sub-Agent", "User"];
    legends.forEach((l) => {
      const els = screen.getAllByText(l);
      expect(els.length).toBeGreaterThan(0);
    });
  });

  it("toggles tree node expand/collapse on click", () => {
    openHierarchy();
    // Suresh Stockist's children (Ravi Player etc) should be visible by default (level < 2)
    expect(screen.getByText("Ravi Player")).toBeInTheDocument();
    // Click Suresh to collapse
    fireEvent.click(screen.getByText("Suresh Stockist"));
    expect(screen.queryByText("Ravi Player")).not.toBeInTheDocument();
    // Click again to expand
    fireEvent.click(screen.getByText("Suresh Stockist"));
    expect(screen.getByText("Ravi Player")).toBeInTheDocument();
  });

  it("shows BLOCKED badge for blocked nodes", () => {
    openHierarchy();
    const blockedBadges = screen.getAllByText("BLOCKED");
    expect(blockedBadges.length).toBeGreaterThan(0);
  });
});

// ============ REPORTS TAB ============
describe("AgentPanel - Reports Tab", () => {
  const openReports = () => {
    renderPanel();
    fireEvent.click(screen.getByText("Reports"));
  };

  it("renders 7-day summary cards", () => {
    openReports();
    expect(screen.getByText("7-Day Turnover")).toBeInTheDocument();
    expect(screen.getByText("7-Day Commission")).toBeInTheDocument();
    expect(screen.getByText("7-Day P&L")).toBeInTheDocument();
    expect(screen.getByText("7-Day Bets")).toBeInTheDocument();
  });

  it("renders daily report table", () => {
    openReports();
    expect(screen.getByText("Daily Report (Last 7 Days)")).toBeInTheDocument();
  });

  it("renders downline P&L report section", () => {
    openReports();
    expect(screen.getByText("Downline P&L Report")).toBeInTheDocument();
  });

  it("renders daily report dates", () => {
    openReports();
    expect(screen.getByText("2026-03-08")).toBeInTheDocument();
    expect(screen.getByText("2026-03-02")).toBeInTheDocument();
  });

  it("renders total row in reports", () => {
    openReports();
    const totalCells = screen.getAllByText("Total");
    expect(totalCells.length).toBeGreaterThanOrEqual(1);
  });
});
