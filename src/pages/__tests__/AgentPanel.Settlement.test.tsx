import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import AgentPanel from "../AgentPanel";

const renderSettlementTab = () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <AgentPanel />
      </AuthProvider>
    </BrowserRouter>
  );
  fireEvent.click(screen.getByText("Settlement"));
};

describe("AgentPanel - Settlement Tab", () => {
  it("renders settlement summary cards", () => {
    renderSettlementTab();
    expect(screen.getByText("Total Received")).toBeInTheDocument();
    expect(screen.getByText("Total Deducted")).toBeInTheDocument();
    expect(screen.getByText("Net Settlement")).toBeInTheDocument();
    // "Pending" appears as both summary label and filter button
    const pendingElements = screen.getAllByText("Pending");
    expect(pendingElements.length).toBeGreaterThanOrEqual(2);
  });

  it("renders all status filter buttons", () => {
    renderSettlementTab();
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getByText("Rejected")).toBeInTheDocument();
  });

  it("renders settlement table with entries", () => {
    renderSettlementTab();
    expect(screen.getByText("STL-001")).toBeInTheDocument();
    expect(screen.getByText("STL-003")).toBeInTheDocument();
    expect(screen.getByText("STL-005")).toBeInTheDocument();
  });

  it("renders agent-wise summary section", () => {
    renderSettlementTab();
    expect(screen.getByText("Agent-wise Settlement Summary")).toBeInTheDocument();
  });

  it("filters by search input", () => {
    renderSettlementTab();
    const searchInput = screen.getByPlaceholderText("Search settlements...");
    fireEvent.change(searchInput, { target: { value: "STL-005" } });
    expect(screen.getByText("STL-005")).toBeInTheDocument();
    expect(screen.queryByText("STL-001")).not.toBeInTheDocument();
  });

  it("filters by status", () => {
    renderSettlementTab();
    fireEvent.click(screen.getByText("Rejected"));
    expect(screen.getByText("STL-005")).toBeInTheDocument();
    expect(screen.queryByText("STL-001")).not.toBeInTheDocument();
  });

  it("renders search input", () => {
    renderSettlementTab();
    expect(screen.getByPlaceholderText("Search settlements...")).toBeInTheDocument();
  });

  it("shows credit and debit type badges in table", () => {
    renderSettlementTab();
    const creditBadges = screen.getAllByText("credit");
    const debitBadges = screen.getAllByText("debit");
    expect(creditBadges.length).toBeGreaterThan(0);
    expect(debitBadges.length).toBeGreaterThan(0);
  });
});

// ============ CREATE SETTLEMENT MODAL TESTS ============
const openCreateModal = () => {
  renderSettlementTab();
  fireEvent.click(screen.getByText("New Settlement"));
};

describe("AgentPanel - Create Settlement Modal", () => {
  it("opens modal on New Settlement button click", () => {
    openCreateModal();
    expect(screen.getByText("New Settlement", { selector: "[class*='DialogTitle'], h2" })).toBeInTheDocument();
    expect(screen.getByText("Select Agent")).toBeInTheDocument();
  });

  it("renders all form fields", () => {
    openCreateModal();
    expect(screen.getByText("Agent *")).toBeInTheDocument();
    expect(screen.getByText("Type *")).toBeInTheDocument();
    expect(screen.getByText("Amount (₹) *")).toBeInTheDocument();
    expect(screen.getByText("Reason *")).toBeInTheDocument();
    expect(screen.getByText("Note (Optional)")).toBeInTheDocument();
  });

  it("renders credit and debit type buttons", () => {
    openCreateModal();
    expect(screen.getByText("↑ Credit")).toBeInTheDocument();
    expect(screen.getByText("↓ Debit")).toBeInTheDocument();
  });

  it("does not close modal when submitting empty form (validation)", () => {
    openCreateModal();
    fireEvent.click(screen.getByText("Create Settlement"));
    // Modal should stay open since validation fails
    expect(screen.getByText("Agent *")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter amount")).toBeInTheDocument();
  });

  it("does not close modal with invalid amount (zero)", () => {
    openCreateModal();
    const agentSelect = screen.getByDisplayValue("Select Agent") as HTMLSelectElement;
    fireEvent.change(agentSelect, { target: { value: "AGT-101" } });
    const reasonSelect = screen.getByDisplayValue("Select Reason") as HTMLSelectElement;
    fireEvent.change(reasonSelect, { target: { value: "Adjustment" } });
    const amountInput = screen.getByPlaceholderText("Enter amount");
    fireEvent.change(amountInput, { target: { value: "0" } });
    fireEvent.click(screen.getByText("Create Settlement"));
    // Modal should stay open
    expect(screen.getByText("Agent *")).toBeInTheDocument();
  });

  it("closes modal after successful creation with valid data", () => {
    openCreateModal();
    const agentSelect = screen.getByDisplayValue("Select Agent") as HTMLSelectElement;
    fireEvent.change(agentSelect, { target: { value: "AGT-101" } });
    const reasonSelect = screen.getByDisplayValue("Select Reason") as HTMLSelectElement;
    fireEvent.change(reasonSelect, { target: { value: "Commission Payout" } });
    const amountInput = screen.getByPlaceholderText("Enter amount");
    fireEvent.change(amountInput, { target: { value: "5000" } });
    fireEvent.click(screen.getByText("Create Settlement"));
    // Modal should close after success
    expect(screen.queryByText("Agent *")).not.toBeInTheDocument();
  });

  it("switches type between credit and debit", () => {
    openCreateModal();
    const debitBtn = screen.getByText("↓ Debit");
    fireEvent.click(debitBtn);
    // Debit button should now have active styling (border color)
    expect(debitBtn.className).toContain("text-[hsl(var(--live-red))]");
  });

  it("closes modal on Cancel click", () => {
    openCreateModal();
    fireEvent.click(screen.getByText("Cancel"));
    // Modal title should no longer be visible
    expect(screen.queryByText("Agent *")).not.toBeInTheDocument();
  });

  it("renders agent options in dropdown", () => {
    openCreateModal();
    const agentSelect = screen.getByDisplayValue("Select Agent") as HTMLSelectElement;
    expect(agentSelect.options.length).toBeGreaterThan(1); // more than just placeholder
  });
});
