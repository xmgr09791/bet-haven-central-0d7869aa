import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLiveMatches, type LiveMatchRow } from "@/hooks/useLiveMatches";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const sportFilters = [
  { id: "all", label: "All", icon: "🔥" },
  { id: "cricket", label: "Cricket", icon: "🏏" },
  { id: "football", label: "Football", icon: "⚽" },
  { id: "tennis", label: "Tennis", icon: "🎾" },
];

const InPlay = () => {
  const { matches, loading, refetch } = useLiveMatches();
  const { currentUser, isLoggedIn, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeSport, setActiveSport] = useState("all");
  const [selectedBet, setSelectedBet] = useState<{
    matchId: string; matchEvent: string; selection: string; type: "back" | "lay"; odds: number;
  } | null>(null);
  const [stake, setStake] = useState("");
  const [placing, setPlacing] = useState(false);

  const liveMatches = matches.filter(m => m.is_live);
  const filtered = activeSport === "all" ? liveMatches : liveMatches.filter(m => m.sport === activeSport);

  const handleOddsClick = (matchId: string, matchEvent: string, selection: string, type: "back" | "lay", odds: number) => {
    setSelectedBet({ matchId, matchEvent, selection, type, odds });
    setStake("");
  };

  const potentialProfit = selectedBet && stake
    ? selectedBet.type === "back"
      ? parseFloat((parseFloat(stake) * (selectedBet.odds - 1)).toFixed(2))
      : parseFloat(stake)
    : 0;

  const liability = selectedBet && stake
    ? selectedBet.type === "lay"
      ? parseFloat((parseFloat(stake) * (selectedBet.odds - 1)).toFixed(2))
      : parseFloat(stake)
    : 0;

  const handlePlaceBet = async () => {
    if (!selectedBet || !stake || parseFloat(stake) <= 0) return;
    if (!isLoggedIn || !currentUser) {
      toast({ title: "Login Required", description: "Please login to place a bet", variant: "destructive" });
      navigate("/login");
      return;
    }
    setPlacing(true);
    try {
      const { data, error } = await supabase.rpc("place_bet", {
        _match_id: selectedBet.matchId,
        _match_event: selectedBet.matchEvent,
        _selection: selectedBet.selection,
        _bet_type: selectedBet.type,
        _odds: selectedBet.odds,
        _stake: parseFloat(stake),
      });
      const result = data as any;
      if (error || !result?.success) {
        toast({ title: "Bet Failed", description: result?.error || error?.message || "Something went wrong", variant: "destructive" });
      } else {
        toast({ title: "Bet Placed! ✅", description: `${selectedBet.type.toUpperCase()} ${selectedBet.selection} @ ${selectedBet.odds} — Stake ₹${stake}` });
        setSelectedBet(null);
        setStake("");
        await refreshProfile();
      }
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-5xl px-3 py-3 md:px-6 md:py-4 pb-24 md:pb-8">
        {/* Header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-live animate-pulse-live" />
            <h1 className="font-display text-lg font-bold uppercase tracking-wide text-foreground">In-Play</h1>
            <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-muted-foreground">{filtered.length} LIVE</span>
          </div>
          <button className="text-muted-foreground hover:text-primary transition-colors" onClick={refetch}>
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        {/* Sport Filter Tabs */}
        <div className="mb-4 flex gap-1 overflow-x-auto scrollbar-hide">
          {sportFilters.map(sport => (
            <button key={sport.id} onClick={() => setActiveSport(sport.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                activeSport === sport.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}>
              <span>{sport.icon}</span>{sport.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <RefreshCw className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <>
            {/* Match List */}
            <div className="space-y-2">
              {filtered.map(match => (
                <MatchCard key={match.id} match={match} selectedBet={selectedBet} onOddsClick={handleOddsClick} />
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="text-4xl mb-3">🏟️</span>
                <p className="text-sm font-medium text-muted-foreground">No live matches in this category</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Bet Slip */}
      {selectedBet && (
        <div className="fixed bottom-14 left-0 right-0 md:bottom-0 z-40 border-t border-border bg-card p-3 md:mx-auto md:max-w-md md:rounded-t-xl md:border-x shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">Bet Slip</h4>
            <button onClick={() => setSelectedBet(null)} className="text-xs text-muted-foreground hover:text-foreground">✕ Close</button>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${selectedBet.type === "back" ? "bg-back/20 text-back" : "bg-lay/20 text-lay"}`}>{selectedBet.type}</span>
            <span className="text-sm font-medium text-foreground">{selectedBet.selection}</span>
            <span className="text-sm font-bold text-highlight ml-auto">@ {selectedBet.odds.toFixed(2)}</span>
          </div>
          <div className="flex gap-2 mb-2">
            <div className="flex-1">
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Stake (₹)</label>
              <input type="number" value={stake} onChange={e => setStake(e.target.value)} placeholder="Enter stake"
                className="w-full h-9 rounded-md bg-input px-3 text-sm text-foreground border border-border focus:border-primary outline-none" />
            </div>
            <div className="flex gap-1 items-end">
              {[100, 500, 1000, 5000].map(val => (
                <button key={val} onClick={() => setStake(String(val))}
                  className="h-9 rounded bg-secondary px-2 text-[10px] font-bold text-muted-foreground hover:bg-surface-hover hover:text-foreground transition-colors">
                  {val >= 1000 ? `${val / 1000}K` : val}
                </button>
              ))}
            </div>
          </div>
          {stake && parseFloat(stake) > 0 && (
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-muted-foreground">{selectedBet.type === "back" ? "Potential Profit" : "Liability"}:</span>
              <span className={`font-bold ${selectedBet.type === "back" ? "text-live" : "text-live-red"}`}>
                {selectedBet.type === "back" ? "+" : "-"}₹{selectedBet.type === "back" ? potentialProfit : liability}
              </span>
            </div>
          )}
          <Button variant="default" className="w-full font-semibold" disabled={!stake || parseFloat(stake) <= 0 || placing} onClick={handlePlaceBet}>
            {placing ? "Placing..." : `Place ${selectedBet.type === "back" ? "Back" : "Lay"} Bet`}
          </Button>
        </div>
      )}
      <BottomNav />
    </div>
  );
};

// Match Card Component
function MatchCard({ match, selectedBet, onOddsClick }: {
  match: LiveMatchRow;
  selectedBet: { matchId: string; selection: string; type: "back" | "lay" } | null;
  onOddsClick: (matchId: string, matchEvent: string, selection: string, type: "back" | "lay", odds: number) => void;
}) {
  const matchEvent = `${match.team1} vs ${match.team2}`;

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden transition-all hover:border-primary/20">
      <div className="flex items-center justify-between gap-2 bg-secondary/30 px-3 py-1.5 cursor-pointer">
        <Link to={`/match/${match.id}`} className="flex items-center gap-2 min-w-0 flex-1">
          <span className="text-sm">{match.sport_icon}</span>
          <span className="text-[10px] font-medium text-muted-foreground truncate">{match.league}</span>
        </Link>
        <div className="flex items-center gap-1.5 shrink-0">
          {match.has_tv && <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold text-primary">TV</span>}
          {match.has_bm && <span className="rounded bg-highlight/15 px-1.5 py-0.5 text-[9px] font-bold text-highlight">BM</span>}
          {match.has_fancy && <span className="rounded bg-live/15 px-1.5 py-0.5 text-[9px] font-bold text-live">F</span>}
          <span className="flex items-center gap-1 text-[10px] font-bold text-live-red">
            <span className="h-1.5 w-1.5 rounded-full bg-live-red animate-pulse-live" />LIVE
          </span>
        </div>
      </div>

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
        {match.status && <p className="mt-1 text-[10px] text-live font-medium">{match.status}</p>}
      </Link>

      <div className="px-3 py-2 space-y-1">
        <OddsRow label={match.team1} backOdds={match.team1_back} layOdds={match.team1_lay}
          onBackClick={() => onOddsClick(match.id, matchEvent, match.team1, "back", match.team1_back)}
          onLayClick={() => onOddsClick(match.id, matchEvent, match.team1, "lay", match.team1_lay)}
          isSelected={selectedBet?.matchId === match.id && selectedBet?.selection === match.team1}
          selectedType={selectedBet?.type} />
        {match.draw_back != null && match.draw_lay != null && (
          <OddsRow label="Draw" backOdds={match.draw_back} layOdds={match.draw_lay}
            onBackClick={() => onOddsClick(match.id, matchEvent, "Draw", "back", match.draw_back!)}
            onLayClick={() => onOddsClick(match.id, matchEvent, "Draw", "lay", match.draw_lay!)}
            isSelected={selectedBet?.matchId === match.id && selectedBet?.selection === "Draw"}
            selectedType={selectedBet?.type} />
        )}
        <OddsRow label={match.team2} backOdds={match.team2_back} layOdds={match.team2_lay}
          onBackClick={() => onOddsClick(match.id, matchEvent, match.team2, "back", match.team2_back)}
          onLayClick={() => onOddsClick(match.id, matchEvent, match.team2, "lay", match.team2_lay)}
          isSelected={selectedBet?.matchId === match.id && selectedBet?.selection === match.team2}
          selectedType={selectedBet?.type} />
      </div>
    </div>
  );
}

function OddsRow({ label, backOdds, layOdds, onBackClick, onLayClick, isSelected, selectedType }: {
  label: string; backOdds: number; layOdds: number;
  onBackClick: () => void; onLayClick: () => void;
  isSelected?: boolean; selectedType?: "back" | "lay";
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="flex-1 text-xs font-medium text-foreground truncate">{label}</span>
      <div className="flex gap-1">
        <button onClick={onBackClick}
          className={`h-8 min-w-[52px] rounded-sm px-2 text-[11px] font-bold transition-all ${
            isSelected && selectedType === "back" ? "bg-back text-primary-foreground ring-2 ring-back/50 scale-105" : "bg-back/20 text-back hover:bg-back/30"
          }`}>{backOdds.toFixed(2)}</button>
        <button onClick={onLayClick}
          className={`h-8 min-w-[52px] rounded-sm px-2 text-[11px] font-bold transition-all ${
            isSelected && selectedType === "lay" ? "bg-lay text-primary-foreground ring-2 ring-lay/50 scale-105" : "bg-lay/20 text-lay hover:bg-lay/30"
          }`}>{layOdds.toFixed(2)}</button>
      </div>
    </div>
  );
}

export default InPlay;
