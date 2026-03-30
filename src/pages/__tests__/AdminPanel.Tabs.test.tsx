import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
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

// ============ AGENTS TAB ============
describe("AdminPanel - Agents Tab", () => {
  const openAgents = () => {
    renderPanel();
    fireEvent.click(screen.getByText("Agents"));
  };

  it("renders agent stat cards", () => {
    openAgents();
    expect(screen.getByText("Total Agents")).toBeInTheDocument();
    expect(screen.getByText("Total Balance")).toBeInTheDocument();
    expect(screen.getByText("Total P&L")).toBeInTheDocument();
  });

  it("renders search and role filters", () => {
    openAgents();
    expect(screen.getByPlaceholderText("Search agents...")).toBeInTheDocument();
    expect(screen.getByText("All")).toBeInTheDocument();
  });

  it("renders agent table with entries", () => {
    openAgents();
    expect(screen.getByText("AGT-001")).toBeInTheDocument();
    expect(screen.getByText("Master Agent")).toBeInTheDocument();
    expect(screen.getByText("Suresh Stockist")).toBeInTheDocument();
  });

  it("renders Create Agent button", () => {
    openAgents();
    expect(screen.getByText("Create Agent")).toBeInTheDocument();
  });

  it("renders Agent Panel link", () => {
    openAgents();
    expect(screen.getByText("Agent Panel")).toBeInTheDocument();
  });

  it("filters agents by search", () => {
    openAgents();
    fireEvent.change(screen.getByPlaceholderText("Search agents..."), { target: { value: "Deepak" } });
    expect(screen.getByText("Deepak Agent")).toBeInTheDocument();
    expect(screen.queryByText("Master Agent")).not.toBeInTheDocument();
  });

  it("filters agents by role", () => {
    openAgents();
    const stockistBtns = screen.getAllByText("Stockist");
    fireEvent.click(stockistBtns[0]); // filter button
    expect(screen.getByText("Suresh Stockist")).toBeInTheDocument();
    expect(screen.queryByText("Ramesh Agent")).not.toBeInTheDocument();
  });
});

// ============ CREATE AGENT MODAL ============
describe("AdminPanel - Create Agent Modal", () => {
  const openModal = () => {
    renderPanel();
    fireEvent.click(screen.getByText("Agents"));
    fireEvent.click(screen.getByText("Create Agent"));
  };

  it("opens modal with form fields", () => {
    openModal();
    expect(screen.getByText("Create New Agent")).toBeInTheDocument();
    expect(screen.getByText("Full Name *")).toBeInTheDocument();
    expect(screen.getByText("Phone Number *")).toBeInTheDocument();
    expect(screen.getByText("Role *")).toBeInTheDocument();
    expect(screen.getByText("Share % *")).toBeInTheDocument();
    expect(screen.getByText("Commission % *")).toBeInTheDocument();
    expect(screen.getByText("Password *")).toBeInTheDocument();
  });

  it("shows validation errors on empty submit", () => {
    openModal();
    // Find the Create Agent button inside the modal (second one)
    const createBtns = screen.getAllByText("Create Agent");
    fireEvent.click(createBtns[createBtns.length - 1]);
    // Modal should stay open
    expect(screen.getByText("Full Name *")).toBeInTheDocument();
  });

  it("closes modal on Cancel", () => {
    openModal();
    fireEvent.click(screen.getByText("Cancel"));
    expect(screen.queryByText("Full Name *")).not.toBeInTheDocument();
  });
});

// ============ DEPOSITS TAB ============
describe("AdminPanel - Deposits Tab", () => {
  const openDeposits = () => {
    renderPanel();
    // Click the sidebar "Deposits" nav item
    const depositBtns = screen.getAllByText("Deposits");
    fireEvent.click(depositBtns[0]);
  };

  it("renders filter buttons", () => {
    openDeposits();
    expect(screen.getByText("all")).toBeInTheDocument();
    const pendingEls = screen.getAllByText(/pending/i);
    expect(pendingEls.length).toBeGreaterThan(0);
    const approvedEls = screen.getAllByText(/approved/i);
    expect(approvedEls.length).toBeGreaterThan(0);
    const rejectedEls = screen.getAllByText(/rejected/i);
    expect(rejectedEls.length).toBeGreaterThan(0);
  });

  it("renders deposit entries", () => {
    openDeposits();
    expect(screen.getByText("DEP-001")).toBeInTheDocument();
    expect(screen.getByText("DEP-003")).toBeInTheDocument();
  });

  it("filters by pending status", () => {
    openDeposits();
    const pendingBtns = screen.getAllByText(/pending/i);
    fireEvent.click(pendingBtns[0]); // click the filter button
    expect(screen.getByText("DEP-001")).toBeInTheDocument();
    expect(screen.getByText("DEP-002")).toBeInTheDocument();
    expect(screen.queryByText("DEP-003")).not.toBeInTheDocument();
  });
});

// ============ WITHDRAWALS TAB ============
describe("AdminPanel - Withdrawals Tab", () => {
  const openWithdrawals = () => {
    renderPanel();
    const wtBtns = screen.getAllByText("Withdrawals");
    fireEvent.click(wtBtns[0]);
  };

  it("renders withdrawal entries", () => {
    openWithdrawals();
    expect(screen.getByText("WTH-001")).toBeInTheDocument();
    expect(screen.getByText("WTH-002")).toBeInTheDocument();
  });

  it("filters by approved status", () => {
    openWithdrawals();
    const approvedBtns = screen.getAllByText(/approved/i);
    fireEvent.click(approvedBtns[0]);
    expect(screen.getByText("WTH-003")).toBeInTheDocument();
    expect(screen.queryByText("WTH-001")).not.toBeInTheDocument();
  });
});

// ============ MATCHES TAB ============
describe("AdminPanel - Matches Tab", () => {
  const openMatches = () => {
    renderPanel();
    fireEvent.click(screen.getByText("Matches"));
  };

  it("renders match entries", () => {
    openMatches();
    expect(screen.getByText("India vs Australia")).toBeInTheDocument();
    expect(screen.getByText("MI vs CSK")).toBeInTheDocument();
    expect(screen.getByText("Man Utd vs Liverpool")).toBeInTheDocument();
  });

  it("renders + Add Match button", () => {
    openMatches();
    expect(screen.getByText("+ Add Match")).toBeInTheDocument();
  });

  it("filters by live status", () => {
    openMatches();
    const liveBtns = screen.getAllByText(/live/i);
    fireEvent.click(liveBtns[0]); // filter button
    expect(screen.getByText("India vs Australia")).toBeInTheDocument();
    expect(screen.queryByText("MI vs CSK")).not.toBeInTheDocument();
  });
});

// ============ SETTINGS TAB ============
describe("AdminPanel - Settings Tab", () => {
  const openSettings = () => {
    renderPanel();
    // Click Settings in sidebar (not the header)
    const settingsBtns = screen.getAllByText("Settings");
    fireEvent.click(settingsBtns[0]);
  };

  it("renders all settings sections", () => {
    openSettings();
    expect(screen.getByText("Site Settings")).toBeInTheDocument();
    expect(screen.getByText("Payment Settings")).toBeInTheDocument();
    expect(screen.getByText("Bank / UPI Details")).toBeInTheDocument();
    expect(screen.getByText("Telegram Notifications")).toBeInTheDocument();
    expect(screen.getByText("System Controls")).toBeInTheDocument();
  });

  it("renders system toggles", () => {
    openSettings();
    expect(screen.getByText("User Registration")).toBeInTheDocument();
    expect(screen.getByText("Betting Enabled")).toBeInTheDocument();
    expect(screen.getByText("Deposits Enabled")).toBeInTheDocument();
    expect(screen.getByText("Withdrawals Enabled")).toBeInTheDocument();
    expect(screen.getByText("KYC Required")).toBeInTheDocument();
    expect(screen.getByText("Maintenance Mode")).toBeInTheDocument();
  });

  it("renders Save All Settings button", () => {
    openSettings();
    expect(screen.getByText("Save All Settings")).toBeInTheDocument();
  });

  it("renders site settings values", () => {
    openSettings();
    const siteNameInput = screen.getByDisplayValue("AnnaExch");
    expect(siteNameInput).toBeInTheDocument();
    expect(screen.getByDisplayValue("INR")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Asia/Kolkata")).toBeInTheDocument();
  });
});
