import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { Clock, TrendingUp, TrendingDown, Filter, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

// Sport filter tabs
const sportFilters = [
  { id: "all", label: "All", icon: "🔥" },
  { id: "cricket", label: "Cricket", icon: "🏏" },
  { id: "football", label: "Football", icon: "⚽" },
  { id: "tennis", label: "Tennis", icon: "🎾" },
];

interface LiveMatch {
  id: string;
  sport: string;
  sportIcon: string;
  league: string;
  team1: string;
  team2: string;
  score1?: string;
  score2?: string;
  status: string;
  team1Back: number;
  team1Lay: number;
  drawBack?: number;
  drawLay?: number;
  team2Back: number;
  team2Lay: number;
  isSuspended?: boolean;
  tv?: boolean;
  bm?: boolean;
  fancy?: boolean;
}

const initialMatches: LiveMatch[] = [
  {
    id: "1",
    sport: "cricket",
    sportIcon: "🏏",
    league: "ICC T20 World Cup",
    team1: "India",
    team2: "Australia",
    score1: "185/4 (18.2)",
    score2: "142/3 (16.0)",
    status: "India need 44 runs from 10 balls",
    team1Back: 1.35,
    team1Lay: 1.37,
    team2Back: 3.50,
    team2Lay: 3.60,
    tv: true,
    bm: true,
    fancy: true,
  },
  {
    id: "2",
    sport: "cricket",
    sportIcon: "🏏",
    league: "IPL 2026",
    team1: "Mumbai Indians",
    team2: "Chennai Super Kings",
    score1: "92/2 (10.4)",
    score2: "—",
    status: "MI batting - 1st innings",
    team1Back: 1.80,
    team1Lay: 1.82,
    team2Back: 2.15,
    team2Lay: 2.18,
    tv: true,
    bm: true,
    fancy: true,
  },
  {
    id: "3",
    sport: "cricket",
    sportIcon: "🏏",
    league: "IPL 2026",
    team1: "Rajasthan Royals",
    team2: "Delhi Capitals",
    score1: "—",
    score2: "—",
    status: "Toss in 15 mins",
    team1Back: 1.75,
    team1Lay: 1.77,
    team2Back: 2.20,
    team2Lay: 2.23,
    tv: false,
    bm: true,
    fancy: false,
  },
  {
    id: "4",
    sport: "football",
    sportIcon: "⚽",
    league: "Premier League",
    team1: "Manchester United",
    team2: "Liverpool",
    score1: "1",
    score2: "2",
    status: "67' - 2nd Half",
    team1Back: 4.20,
    team1Lay: 4.40,
    drawBack: 3.80,
    drawLay: 3.95,
    team2Back: 1.55,
    team2Lay: 1.57,
    tv: true,
    bm: true,
  },
  {
    id: "5",
    sport: "football",
    sportIcon: "⚽",
    league: "La Liga",
    team1: "Real Madrid",
    team2: "Barcelona",
    score1: "0",
    score2: "0",
    status: "22' - 1st Half",
    team1Back: 2.10,
    team1Lay: 2.14,
    drawBack: 3.40,
    drawLay: 3.50,
    team2Back: 3.20,
    team2Lay: 3.30,
    tv: true,
    bm: true,
  },
  {
    id: "6",
    sport: "football",
    sportIcon: "⚽",
    league: "Serie A",
    team1: "AC Milan",
    team2: "Inter Milan",
    score1: "2",
    score2: "2",
    status: "88' - 2nd Half",
    team1Back: 3.60,
    team1Lay: 3.80,
    drawBack: 2.10,
    drawLay: 2.14,
    team2Back: 3.00,
    team2Lay: 3.10,
    tv: true,
    bm: false,
  },
  {
    id: "7",
    sport: "tennis",
    sportIcon: "🎾",
    league: "ATP Finals",
    team1: "Carlos Alcaraz",
    team2: "Jannik Sinner",
    score1: "6-4, 3-2",
    score2: "4-6, 2-3",
    status: "2nd Set - Alcaraz serving",
    team1Back: 1.55,
    team1Lay: 1.57,
    team2Back: 2.60,
    team2Lay: 2.65,
    tv: true,
    bm: true,
  },
  {
    id: "8",
    sport: "tennis",
    sportIcon: "🎾",
    league: "WTA 1000",
    team1: "Iga Swiatek",
    team2: "Aryna Sabalenka",
    score1: "4-6, 6-3, 1-0",
    score2: "6-4, 3-6, 0-1",
    status: "3rd Set - Sabalenka serving",
    team1Back: 2.05,
    team1Lay: 2.08,
    team2Back: 1.85,
    team2Lay: 1.88,
    tv: true,
    bm: true,
  },
  {
    id: "9",
    sport: "cricket",
    sportIcon: "🏏",
    league: "Test Series",
    team1: "England",
    team2: "South Africa",
    score1: "324/6 (d) & 112/2",
    score2: "289 all out",
    status: "Day 3 - England lead by 147",
    team1Back: 1.60,
    team1Lay: 1.62,
    drawBack: 4.00,
    drawLay: 4.20,
    team2Back: 5.50,
    team2Lay: 5.80,
    tv: true,
    bm: true,
    fancy: true,
  },
];

// Simulate odds fluctuation
function fluctuateOdds(odds: number): number {
  const change = (Math.random() - 0.5) * 0.06;
  return Math.max(1.01, parseFloat((odds + change).toFixed(2)));
}

const InPlay = () => {
  const [activeSport, setActiveSport] = useState("all");
  const [matches, setMatches] = useState<LiveMatch[]>(initialMatches);
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const [selectedBet, setSelectedBet] = useState<{
    matchId: string;
    selection: string;
    type: "back" | "lay";
    odds: number;
  } | null>(null);
  const [stake, setStake] = useState("");

  // Simulate live odds updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches((prev) =>
        prev.map((m) => ({
          ...m,
          team1Back: fluctuateOdds(m.team1Back),
          team1Lay: fluctuateOdds(m.team1Lay),
          team2Back: fluctuateOdds(m.team2Back),
          team2Lay: fluctuateOdds(m.team2Lay),
          drawBack: m.drawBack ? fluctuateOdds(m.drawBack) : undefined,
          drawLay: m.drawLay ? fluctuateOdds(m.drawLay) : undefined,
        }))
      );
      setLastUpdate(Date.now());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filtered =
    activeSport === "all"
      ? matches
      : matches.filter((m) => m.sport === activeSport);

  const handleOddsClick = (
    matchId: string,
    selection: string,
    type: "back" | "lay",
    odds: number
  ) => {
    setSelectedBet({ matchId, selection, type, odds });
    setStake("");
  };

  const potentialProfit =
    selectedBet && stake
      ? selectedBet.type === "back"
        ? parseFloat((parseFloat(stake) * (selectedBet.odds - 1)).toFixed(2))
        : parseFloat(stake)
      : 0;

  const liability =
    selectedBet && stake
      ? selectedBet.type === "lay"
        ? parseFloat((parseFloat(stake) * (selectedBet.odds - 1)).toFixed(2))
        : parseFloat(stake)
      : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-5xl px-3 py-3 md:px-6 md:py-4 pb-24 md:pb-8">
        {/* Header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-live animate-pulse-live" />
            <h1 className="font-display text-lg font-bold uppercase tracking-wide text-foreground">
              In-Play
            </h1>
            <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
              {filtered.length} LIVE
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground hidden sm:block">
              Updated {Math.round((Date.now() - lastUpdate) / 1000)}s ago
            </span>
            <button
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={() => setLastUpdate(Date.now())}
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Sport Filter Tabs */}
        <div className="mb-4 flex gap-1 overflow-x-auto scrollbar-hide">
          {sportFilters.map((sport) => (
            <button
              key={sport.id}
              onClick={() => setActiveSport(sport.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                activeSport === sport.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>{sport.icon}</span>
              {sport.label}
            </button>
          ))}
        </div>

        {/* Odds Header (desktop) */}
        <div className="hidden md:grid grid-cols-[1fr_auto] gap-2 mb-1 px-3">
          <div />
          <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider">
            <span className="w-[52px] text-center text-back">Back</span>
            <span className="w-[52px] text-center text-lay">Lay</span>
            <span className="w-[52px] text-center text-back">Back</span>
            <span className="w-[52px] text-center text-lay">Lay</span>
            <span className="w-[52px] text-center text-back">Back</span>
            <span className="w-[52px] text-center text-lay">Lay</span>
          </div>
        </div>

        {/* Match List */}
        <div className="space-y-2">
          {filtered.map((match) => (
            <div
              key={match.id}
              className="rounded-lg border border-border bg-card overflow-hidden transition-all hover:border-primary/20"
            >
              {/* Match header */}
              <div className="flex items-center justify-between gap-2 bg-secondary/30 px-3 py-1.5 cursor-pointer">
                <Link to={`/match/${match.id}`} className="flex items-center gap-2 min-w-0 flex-1">
                  <span className="text-sm">{match.sportIcon}</span>
                  <span className="text-[10px] font-medium text-muted-foreground truncate">
                    {match.league}
                  </span>
                </Link>
                <div className="flex items-center gap-1.5 shrink-0">
                  {match.tv && (
                    <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                      TV
                    </span>
                  )}
                  {match.bm && (
                    <span className="rounded bg-highlight/15 px-1.5 py-0.5 text-[9px] font-bold text-highlight">
                      BM
                    </span>
                  )}
                  {match.fancy && (
                    <span className="rounded bg-live/15 px-1.5 py-0.5 text-[9px] font-bold text-live">
                      F
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-[10px] font-bold text-live-red">
                    <span className="h-1.5 w-1.5 rounded-full bg-live-red animate-pulse-live" />
                    LIVE
                  </span>
                </div>
              </div>

              {/* Scores & Status */}
              <Link to={`/match/${match.id}`} className="block px-3 py-2 border-b border-border hover:bg-surface-hover transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-sm font-semibold text-foreground truncate">{match.team1}</span>
                      <span className="text-xs font-bold text-highlight ml-2 shrink-0">{match.score1}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-foreground truncate">{match.team2}</span>
                      <span className="text-xs font-bold text-highlight ml-2 shrink-0">{match.score2}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-1 text-[10px] text-live font-medium">{match.status}</p>
              </Link>

              {/* Odds Grid */}
              <div className="px-3 py-2 space-y-1">
                {/* Team 1 */}
                <OddsRow
                  label={match.team1}
                  backOdds={match.team1Back}
                  layOdds={match.team1Lay}
                  onBackClick={() => handleOddsClick(match.id, match.team1, "back", match.team1Back)}
                  onLayClick={() => handleOddsClick(match.id, match.team1, "lay", match.team1Lay)}
                  isSelected={selectedBet?.matchId === match.id && selectedBet?.selection === match.team1}
                  selectedType={selectedBet?.type}
                />

                {/* Draw */}
                {match.drawBack !== undefined && match.drawLay !== undefined && (
                  <OddsRow
                    label="Draw"
                    backOdds={match.drawBack}
                    layOdds={match.drawLay}
                    onBackClick={() => handleOddsClick(match.id, "Draw", "back", match.drawBack!)}
                    onLayClick={() => handleOddsClick(match.id, "Draw", "lay", match.drawLay!)}
                    isSelected={selectedBet?.matchId === match.id && selectedBet?.selection === "Draw"}
                    selectedType={selectedBet?.type}
                  />
                )}

                {/* Team 2 */}
                <OddsRow
                  label={match.team2}
                  backOdds={match.team2Back}
                  layOdds={match.team2Lay}
                  onBackClick={() => handleOddsClick(match.id, match.team2, "back", match.team2Back)}
                  onLayClick={() => handleOddsClick(match.id, match.team2, "lay", match.team2Lay)}
                  isSelected={selectedBet?.matchId === match.id && selectedBet?.selection === match.team2}
                  selectedType={selectedBet?.type}
                />
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-4xl mb-3">🏟️</span>
            <p className="text-sm font-medium text-muted-foreground">No live matches in this category</p>
          </div>
        )}
      </div>

      {/* Bet Slip - Fixed bottom on mobile, sidebar-like on desktop */}
      {selectedBet && (
        <div className="fixed bottom-14 left-0 right-0 md:bottom-0 z-40 border-t border-border bg-card p-3 md:mx-auto md:max-w-md md:rounded-t-xl md:border-x shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
              Bet Slip
            </h4>
            <button
              onClick={() => setSelectedBet(null)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              ✕ Close
            </button>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                selectedBet.type === "back"
                  ? "bg-back/20 text-back"
                  : "bg-lay/20 text-lay"
              }`}
            >
              {selectedBet.type}
            </span>
            <span className="text-sm font-medium text-foreground">{selectedBet.selection}</span>
            <span className="text-sm font-bold text-highlight ml-auto">
              @ {selectedBet.odds.toFixed(2)}
            </span>
          </div>

          <div className="flex gap-2 mb-2">
            <div className="flex-1">
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Stake (₹)</label>
              <input
                type="number"
                value={stake}
                onChange={(e) => setStake(e.target.value)}
                placeholder="Enter stake"
                className="w-full h-9 rounded-md bg-input px-3 text-sm text-foreground border border-border focus:border-primary outline-none"
              />
            </div>
            <div className="flex gap-1 items-end">
              {[100, 500, 1000, 5000].map((val) => (
                <button
                  key={val}
                  onClick={() => setStake(String(val))}
                  className="h-9 rounded bg-secondary px-2 text-[10px] font-bold text-muted-foreground hover:bg-surface-hover hover:text-foreground transition-colors"
                >
                  {val >= 1000 ? `${val / 1000}K` : val}
                </button>
              ))}
            </div>
          </div>

          {stake && parseFloat(stake) > 0 && (
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-muted-foreground">
                {selectedBet.type === "back" ? "Potential Profit" : "Liability"}:
              </span>
              <span
                className={`font-bold ${
                  selectedBet.type === "back" ? "text-live" : "text-live-red"
                }`}
              >
                {selectedBet.type === "back" ? "+" : "-"}₹
                {selectedBet.type === "back" ? potentialProfit : liability}
              </span>
            </div>
          )}

          <Button
            variant="default"
            className="w-full font-semibold"
            disabled={!stake || parseFloat(stake) <= 0}
          >
            Place {selectedBet.type === "back" ? "Back" : "Lay"} Bet
          </Button>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

// Odds row component
function OddsRow({
  label,
  backOdds,
  layOdds,
  onBackClick,
  onLayClick,
  isSelected,
  selectedType,
}: {
  label: string;
  backOdds: number;
  layOdds: number;
  onBackClick: () => void;
  onLayClick: () => void;
  isSelected?: boolean;
  selectedType?: "back" | "lay";
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="flex-1 text-xs font-medium text-foreground truncate">{label}</span>
      <div className="flex gap-1">
        <button
          onClick={onBackClick}
          className={`h-8 min-w-[52px] rounded-sm px-2 text-[11px] font-bold transition-all ${
            isSelected && selectedType === "back"
              ? "bg-back text-primary-foreground ring-2 ring-back/50 scale-105"
              : "bg-back/20 text-back hover:bg-back/30"
          }`}
        >
          {backOdds.toFixed(2)}
        </button>
        <button
          onClick={onLayClick}
          className={`h-8 min-w-[52px] rounded-sm px-2 text-[11px] font-bold transition-all ${
            isSelected && selectedType === "lay"
              ? "bg-lay text-primary-foreground ring-2 ring-lay/50 scale-105"
              : "bg-lay/20 text-lay hover:bg-lay/30"
          }`}
        >
          {layOdds.toFixed(2)}
        </button>
      </div>
    </div>
  );
}

export default InPlay;
