import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import type { ThrvexGame } from "@/hooks/useThrvexGames";

const FEATURED_PROVIDERS = ["Spribe", "JILIGaming", "PGSoft", "CQ9"];

const PROVIDER_COLORS: Record<string, [string, string]> = {
  Spribe: ["#e74c3c", "#c0392b"],
  JILIGaming: ["#f39c12", "#e67e22"],
  PGSoft: ["#8e44ad", "#6c3483"],
  CQ9: ["#2980b9", "#1a5276"],
};

function getGameGradient(provider: string): string {
  const colors = PROVIDER_COLORS[provider] || ["#2c3e50", "#1a252f"];
  return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
}

function getInitials(name: string): string {
  return name.split(/[\s-]+/).map(w => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
}

export function CasinoGrid() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();
  const [games, setGames] = useState<ThrvexGame[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const projId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
        const allGames: ThrvexGame[] = [];
        
        // Fetch games from featured providers in parallel
        const results = await Promise.allSettled(
          FEATURED_PROVIDERS.map(async (prov) => {
            const resp = await globalThis.fetch(
              `https://${projId}.supabase.co/functions/v1/thrvex-games?action=games&provider=${encodeURIComponent(prov)}`
            );
            const json = await resp.json();
            return (json.data || []).slice(0, 4) as ThrvexGame[];
          })
        );
        
        results.forEach((r) => {
          if (r.status === "fulfilled") allGames.push(...r.value);
        });
        
        setGames(allGames);
      } catch (e) {
        console.error("Failed to fetch featured games:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleGameLaunch = (game: ThrvexGame) => {
    if (!isLoggedIn) {
      toast({ title: "Login Required", description: "Please login to play games", variant: "destructive" });
      return;
    }
    navigate(`/play?id=${encodeURIComponent(game.game_uid)}&name=${encodeURIComponent(game.game_name)}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-0.5">
      {games.map((game) => (
        <button
          key={game.game_uid}
          onClick={() => handleGameLaunch(game)}
          className="group relative overflow-hidden aspect-[4/3] rounded-sm hover:scale-105 transition-transform"
        >
          <div
            className="h-full w-full flex flex-col items-center justify-center"
            style={{ background: getGameGradient(game.provider_name) }}
          >
            <span className="text-lg sm:text-xl font-black text-white/90 drop-shadow-md leading-none">
              {getInitials(game.game_name)}
            </span>
            <span className="text-[6px] text-white/60 mt-0.5 font-medium tracking-wider uppercase">
              {game.provider_name}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-1 py-0.5">
            <p className="text-[7px] sm:text-[8px] font-semibold text-white truncate">{game.game_name}</p>
          </div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded bg-primary px-2 py-1 text-[9px] sm:text-[10px] font-bold text-primary-foreground shadow-lg">PLAY</span>
          </div>
        </button>
      ))}
    </div>
  );
}
