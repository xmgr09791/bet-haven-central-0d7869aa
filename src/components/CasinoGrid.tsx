import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import type { ThrvexGame } from "@/hooks/useThrvexGames";

// Featured casino games with images from the reference site
const FEATURED_CASINO_GAMES = [
  { name: "Dragon Tiger", img: "https://veltrix.cricbet99.me.uk/images/casino/dragon-tiger.webp" },
  { name: "Dragon Tiger Lion", img: "https://veltrix.cricbet99.me.uk/images/casino/dt-20-20.webp" },
  { name: "DT 1 Day", img: "https://veltrix.cricbet99.me.uk/images/casino/dt-1day.webp" },
  { name: "Baccarat", img: "https://veltrix.cricbet99.me.uk/images/casino/baccarat.webp" },
  { name: "Baccarat 1 Day", img: "https://veltrix.cricbet99.me.uk/images/casino/baccarat-1day.webp" },
  { name: "29 Card Battle", img: "https://veltrix.cricbet99.me.uk/images/casino/29card.webp" },
  { name: "Sicbo", img: "https://veltrix.cricbet99.me.uk/images/casino/sicbo.webp" },
  { name: "Roulette", img: "https://veltrix.cricbet99.me.uk/images/casino/roulette.webp" },
  { name: "20-20 Poker", img: "https://veltrix.cricbet99.me.uk/images/casino/poker.webp" },
  { name: "Poker 1 Day", img: "https://veltrix.cricbet99.me.uk/images/casino/poker-1day.webp" },
  { name: "Lucky 7", img: "https://veltrix.cricbet99.me.uk/images/casino/lucky7.webp" },
  { name: "Andar Bahar", img: "https://veltrix.cricbet99.me.uk/images/casino/andar-bahar.webp" },
  { name: "Teen Patti", img: "https://veltrix.cricbet99.me.uk/images/casino/teenpatti.webp" },
  { name: "32 Cards", img: "https://veltrix.cricbet99.me.uk/images/casino/32cards.webp" },
  { name: "Super Over", img: "https://veltrix.cricbet99.me.uk/images/casino/super-over.webp" },
  { name: "Hi-Lo", img: "https://veltrix.cricbet99.me.uk/images/casino/high-low.webp" },
];

export function CasinoGrid() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  const handleGameClick = (gameName: string) => {
    if (!isLoggedIn) {
      toast({ title: "Login Required", description: "Please login to play games", variant: "destructive" });
      return;
    }
    // Navigate to casino page where they can find and play games
    navigate("/casino");
  };

  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-0.5">
      {FEATURED_CASINO_GAMES.map((game) => (
        <button
          key={game.name}
          onClick={() => handleGameClick(game.name)}
          className="group relative overflow-hidden aspect-[4/3] rounded-sm hover:scale-105 transition-transform"
        >
          <img
            src={game.img}
            alt={game.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded bg-primary px-2 py-1 text-[9px] sm:text-[10px] font-bold text-primary-foreground shadow-lg">
              PLAY
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
