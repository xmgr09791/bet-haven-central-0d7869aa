import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { ALL_GAMES } from "@/data/casinoGames";

const homepageGames = ALL_GAMES.slice(0, 16);

export function CasinoGrid() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  const handleGameLaunch = (game: typeof homepageGames[0]) => {
    if (!isLoggedIn) {
      toast({ title: "Login Required", description: "Please login to play games", variant: "destructive" });
      return;
    }
    navigate(`/play?id=${encodeURIComponent(game.gameId)}&name=${encodeURIComponent(game.name)}`);
  };

  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-0.5">
      {homepageGames.map((game) => (
        <button
          key={game.gameId}
          onClick={() => handleGameLaunch(game)}
          className="group relative overflow-hidden aspect-[4/3] bg-card hover:opacity-90 transition-opacity"
        >
          <img
            src={game.img}
            alt={game.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded bg-primary px-2 py-1 text-[9px] sm:text-[10px] font-bold text-primary-foreground">PLAY</span>
          </div>
        </button>
      ))}
    </div>
  );
}
