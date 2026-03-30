import { Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Match {
  id: string;
  team1: string;
  team2: string;
  league: string;
  time: string;
  isLive?: boolean;
  team1Back: number;
  team1Lay: number;
  team2Back: number;
  team2Lay: number;
  drawBack?: number;
  drawLay?: number;
}

const matches: Match[] = [
  {
    id: "1", team1: "India", team2: "Australia", league: "ICC T20 World Cup",
    time: "", isLive: true, team1Back: 1.85, team1Lay: 1.87, team2Back: 2.10, team2Lay: 2.12,
  },
  {
    id: "2", team1: "Mumbai Indians", team2: "Chennai Super Kings", league: "IPL 2026",
    time: "Today 7:30 PM", team1Back: 1.95, team1Lay: 1.97, team2Back: 1.90, team2Lay: 1.92,
  },
  {
    id: "3", team1: "Manchester United", team2: "Liverpool", league: "Premier League",
    time: "", isLive: true, team1Back: 2.40, team1Lay: 2.44, team2Back: 2.80, team2Lay: 2.84,
    drawBack: 3.20, drawLay: 3.30,
  },
  {
    id: "4", team1: "Real Madrid", team2: "Barcelona", league: "La Liga",
    time: "Today 11:30 PM", team1Back: 2.10, team1Lay: 2.14, team2Back: 3.10, team2Lay: 3.16,
    drawBack: 3.40, drawLay: 3.50,
  },
  {
    id: "5", team1: "Carlos Alcaraz", team2: "Jannik Sinner", league: "ATP Finals",
    time: "", isLive: true, team1Back: 1.65, team1Lay: 1.67, team2Back: 2.30, team2Lay: 2.34,
  },
  {
    id: "6", team1: "Rajasthan Royals", team2: "Delhi Capitals", league: "IPL 2026",
    time: "Tomorrow 3:30 PM", team1Back: 1.78, team1Lay: 1.80, team2Back: 2.15, team2Lay: 2.18,
  },
];

export function UpcomingEvents() {
  return (
    <div>
      {/* Green header */}
      <div className="flex items-center gap-2 bg-green-bar px-3 py-1.5">
        <span className="text-xs">📅</span>
        <span className="text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
          Upcoming Events
        </span>
      </div>

      {/* Match list */}
      <div className="bg-card divide-y divide-border">
        {matches.map((match) => (
          <Link
            to={`/match/${match.id}`}
            key={match.id}
            className="flex items-center gap-2 px-3 py-2 hover:bg-surface transition-colors cursor-pointer"
          >
            {/* Match info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[9px] font-medium text-muted-foreground uppercase">{match.league}</span>
                {match.isLive ? (
                  <span className="flex items-center gap-1 rounded bg-live-red/10 px-1 py-0.5 text-[9px] font-bold text-live-red">
                    <span className="h-1.5 w-1.5 rounded-full bg-live-red animate-pulse-live" />
                    LIVE
                  </span>
                ) : (
                  <span className="flex items-center gap-0.5 text-[9px] text-muted-foreground">
                    <Clock className="h-2.5 w-2.5" />
                    {match.time}
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-foreground truncate">
                {match.team1} <span className="text-muted-foreground font-normal">v</span> {match.team2}
              </p>
            </div>

            {/* Odds */}
            <div className="flex items-center gap-0.5 shrink-0">
              {/* Team 1 */}
              <button className="h-7 w-[46px] rounded-sm bg-back/15 text-[10px] font-bold text-back hover:bg-back/25 transition-colors">
                {match.team1Back.toFixed(2)}
              </button>
              <button className="h-7 w-[46px] rounded-sm bg-lay/15 text-[10px] font-bold text-lay hover:bg-lay/25 transition-colors">
                {match.team1Lay.toFixed(2)}
              </button>

              {/* Draw */}
              {match.drawBack && match.drawLay && (
                <>
                  <button className="h-7 w-[46px] rounded-sm bg-back/15 text-[10px] font-bold text-back hover:bg-back/25 transition-colors">
                    {match.drawBack.toFixed(2)}
                  </button>
                  <button className="h-7 w-[46px] rounded-sm bg-lay/15 text-[10px] font-bold text-lay hover:bg-lay/25 transition-colors">
                    {match.drawLay.toFixed(2)}
                  </button>
                </>
              )}

              {/* Team 2 */}
              <button className="h-7 w-[46px] rounded-sm bg-back/15 text-[10px] font-bold text-back hover:bg-back/25 transition-colors">
                {match.team2Back.toFixed(2)}
              </button>
              <button className="h-7 w-[46px] rounded-sm bg-lay/15 text-[10px] font-bold text-lay hover:bg-lay/25 transition-colors">
                {match.team2Lay.toFixed(2)}
              </button>

              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground ml-1 hidden md:block" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
