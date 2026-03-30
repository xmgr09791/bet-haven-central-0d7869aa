import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BetsTab } from "../BetsTab";

const mockBets = [
  { id: "1", match: "IND vs AUS", selection: "India", odds: 1.85, stake: 1000, type: "back", result: "won", profit: 850, date: "2026-03-01" },
  { id: "2", match: "CSK vs MI", selection: "CSK", odds: 2.1, stake: 500, type: "lay", result: "lost", profit: -500, date: "2026-03-02" },
  { id: "3", match: "RCB vs DC", selection: "RCB", odds: 1.5, stake: 2000, type: "back", result: "pending", profit: 0, date: "2026-03-03" },
];

describe("BetsTab", () => {
  it("renders P&L summary", () => {
    render(<BetsTab bets={mockBets} totalPL={350} />);
    expect(screen.getByText("+₹350")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument(); // total bets
  });

  it("calculates win rate correctly", () => {
    render(<BetsTab bets={mockBets} totalPL={350} />);
    // 1 won out of 2 settled = 50%
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("renders bet entries with correct styling", () => {
    render(<BetsTab bets={mockBets} totalPL={350} />);
    expect(screen.getByText("IND vs AUS")).toBeInTheDocument();
    expect(screen.getByText("+₹850")).toBeInTheDocument();
    expect(screen.getByText("PENDING")).toBeInTheDocument();
  });

  it("shows back/lay badges", () => {
    render(<BetsTab bets={mockBets} totalPL={350} />);
    const backBadges = screen.getAllByText("back");
    const layBadges = screen.getAllByText("lay");
    expect(backBadges).toHaveLength(2);
    expect(layBadges).toHaveLength(1);
  });
});
