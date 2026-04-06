import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Trophy, CheckCircle, AlertTriangle, Loader2, Gavel, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface Match {
  id: string;
  team1: string;
  team2: string;
  sport: string;
  league: string;
  is_live: boolean;
  status: string | null;
  match_result: string | null;
  sport_icon: string;
}

interface PendingBetInfo {
  match_event: string;
  bet_count: number;
  total_stake: number;
}

export function AdminSettlementTab() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [settleDialog, setSettleDialog] = useState<{ open: boolean; match: Match | null }>({ open: false, match: null });
  const [settling, setSettling] = useState(false);
  const [pendingBets, setPendingBets] = useState<Record<string, number>>({});
  const [filter, setFilter] = useState<"unsettled" | "settled" | "all">("unsettled");

  const fetchMatches = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("live_matches")
      .select("id, team1, team2, sport, league, is_live, status, match_result, sport_icon")
      .order("created_at", { ascending: false });
    if (data) setMatches(data as Match[]);

    // Get pending bet counts per match event
    const { data: bets } = await supabase
      .from("bets")
      .select("match_event")
      .eq("result", "pending");
    if (bets) {
      const counts: Record<string, number> = {};
      bets.forEach((b) => {
        counts[b.match_event] = (counts[b.match_event] || 0) + 1;
      });
      setPendingBets(counts);
    }
    setLoading(false);
  };

  useEffect(() => { fetchMatches(); }, []);

  const getMatchEvent = (m: Match) => `${m.team1} vs ${m.team2}`;
  const getPendingCount = (m: Match) => pendingBets[getMatchEvent(m)] || 0;

  const handleSettle = async (winningSelection: string) => {
    if (!settleDialog.match) return;
    setSettling(true);
    try {
      const { data, error } = await supabase.rpc("settle_match", {
        _match_id: settleDialog.match.id,
        _winning_selection: winningSelection,
      });
      if (error) throw error;
      const result = data as any;
      if (result?.success) {
        toast({
          title: "Match Settled! ✅",
          description: `Winner: ${winningSelection} — ${result.settled_count} bet(s) settled`,
        });
        setSettleDialog({ open: false, match: null });
        fetchMatches();
      } else {
        toast({ title: "Error", description: result?.error || "Settlement failed", variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
    setSettling(false);
  };

  const filtered = matches.filter((m) => {
    if (filter === "unsettled") return !m.match_result;
    if (filter === "settled") return !!m.match_result;
    return true;
  });

  if (loading) return <div className="text-center py-8 text-muted-foreground text-xs">Loading matches...</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-bold text-foreground">Bet Settlement</h2>
        <div className="flex gap-1">
          {(["unsettled", "settled", "all"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1 text-[10px] font-bold capitalize transition-colors ${
                filter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-card/50 p-8 text-center">
            <Trophy className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm font-medium text-muted-foreground">No matches found</p>
          </div>
        )}

        {filtered.map((match) => {
          const pending = getPendingCount(match);
          const isSettled = !!match.match_result;

          return (
            <div key={match.id} className="rounded-xl border border-border bg-card p-4 hover:border-border/80 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">{match.sport_icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{match.league}</span>
                    {match.is_live && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--live-red)/.15)] px-2 py-0.5 text-[9px] font-bold text-[hsl(var(--live-red))]">
                        ● LIVE
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-foreground">
                    {match.team1} <span className="text-muted-foreground font-normal">vs</span> {match.team2}
                  </p>
                  {pending > 0 && (
                    <div className="flex items-center gap-1 mt-1.5">
                      <Users className="h-3 w-3 text-[hsl(var(--highlight))]" />
                      <span className="text-[10px] font-bold text-[hsl(var(--highlight))]">{pending} pending bet(s)</span>
                    </div>
                  )}
                </div>

                <div className="shrink-0">
                  {isSettled ? (
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--live)/.15)] px-2.5 py-1 text-[10px] font-bold text-[hsl(var(--live))]">
                        <CheckCircle className="h-3 w-3" /> SETTLED
                      </span>
                      <p className="text-[10px] text-muted-foreground mt-1">
                        Winner: <span className="font-bold text-foreground">{match.match_result}</span>
                      </p>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => setSettleDialog({ open: true, match })}
                      className="text-[11px] h-8 gap-1.5"
                      disabled={pending === 0}
                    >
                      <Gavel className="h-3.5 w-3.5" />
                      Settle
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Settlement Dialog */}
      <Dialog open={settleDialog.open} onOpenChange={(open) => !settling && setSettleDialog({ open, match: open ? settleDialog.match : null })}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm">
              <Gavel className="h-4 w-4 text-primary" />
              Declare Match Result
            </DialogTitle>
          </DialogHeader>

          {settleDialog.match && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-secondary/30 p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">{settleDialog.match.league}</p>
                <p className="text-sm font-bold text-foreground">
                  {settleDialog.match.team1} vs {settleDialog.match.team2}
                </p>
                <p className="text-[10px] text-[hsl(var(--highlight))] font-bold mt-1">
                  {getPendingCount(settleDialog.match)} pending bet(s) will be settled
                </p>
              </div>

              <div className="flex items-center gap-2 p-2 rounded-lg bg-[hsl(var(--highlight)/.08)] border border-[hsl(var(--highlight)/.2)]">
                <AlertTriangle className="h-4 w-4 text-[hsl(var(--highlight))] shrink-0" />
                <p className="text-[10px] text-[hsl(var(--highlight))]">
                  This action is irreversible. All pending bets will be settled and balances updated.
                </p>
              </div>

              <p className="text-xs font-bold text-center text-muted-foreground uppercase tracking-wider">Select Winner</p>

              <div className="grid grid-cols-1 gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleSettle(settleDialog.match!.team1)}
                  disabled={settling}
                  className="h-12 text-sm font-bold justify-center border-2 hover:border-primary hover:bg-primary/10 transition-all"
                >
                  {settling ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Trophy className="h-4 w-4 mr-2 text-primary" />}
                  {settleDialog.match.team1}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleSettle(settleDialog.match!.team2)}
                  disabled={settling}
                  className="h-12 text-sm font-bold justify-center border-2 hover:border-primary hover:bg-primary/10 transition-all"
                >
                  {settling ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Trophy className="h-4 w-4 mr-2 text-primary" />}
                  {settleDialog.match.team2}
                </Button>
                {settleDialog.match.sport === "football" && (
                  <Button
                    variant="outline"
                    onClick={() => handleSettle("Draw")}
                    disabled={settling}
                    className="h-10 text-xs font-bold justify-center border hover:border-muted-foreground"
                  >
                    Draw
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
