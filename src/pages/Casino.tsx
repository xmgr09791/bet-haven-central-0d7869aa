import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Search, Loader2 } from "lucide-react";
import { useThrvexProviders, useThrvexGames, type ThrvexGame } from "@/hooks/useThrvexGames";

const Casino = () => {
  const navigate = useNavigate();
  const [activeProvider, setActiveProvider] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  const { providers, loading: providersLoading } = useThrvexProviders();
  const { games, loading: gamesLoading } = useThrvexGames(activeProvider);

  const handleGameLaunch = (game: ThrvexGame) => {
    if (!isLoggedIn) {
      toast({ title: "Login Required", description: "Please login to play games", variant: "destructive" });
      return;
    }
    navigate(`/play?id=${encodeURIComponent(game.game_uid)}&name=${encodeURIComponent(game.game_name)}`);
  };

  const filtered = games.filter((g) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return g.game_name.toLowerCase().includes(q) || g.provider_name.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pb-16 md:pb-0">
        <div className="bg-green-bar px-4 py-2 flex items-center gap-2">
          <span className="text-sm">🎰</span>
          <h1 className="font-display text-sm font-bold uppercase tracking-wider text-primary-foreground">Casino Games</h1>
          <span className="ml-auto rounded bg-primary-foreground/20 px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
            {providers.length} Providers
          </span>
        </div>

        {/* Search */}
        <div className="px-2 py-1.5 bg-card border-b border-border">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-border bg-surface pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Providers */}
        <div className="bg-card border-b border-border">
          {providersLoading ? (
            <div className="flex items-center justify-center py-4">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span className="ml-2 text-xs text-muted-foreground">Loading providers...</span>
            </div>
          ) : (
            <div className="flex gap-1 overflow-x-auto scrollbar-hide p-2">
              {providers.map((p) => (
                <button
                  key={p}
                  onClick={() => setActiveProvider(activeProvider === p ? null : p)}
                  className={`shrink-0 rounded-md px-3 py-1.5 text-[10px] font-bold transition-colors whitespace-nowrap ${
                    activeProvider === p
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Prompt to select provider */}
        {!activeProvider && !providersLoading && (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <span className="text-4xl mb-3">🎰</span>
            <p className="text-sm font-medium text-foreground">Select a Provider</p>
            <p className="text-xs text-muted-foreground mt-1">Choose a provider above to view their games</p>
          </div>
        )}

        {/* Games Grid */}
        {activeProvider && (
          <div className="p-2">
            {gamesLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                <span className="ml-2 text-sm text-muted-foreground">Loading {activeProvider} games...</span>
              </div>
            ) : (
              <>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground">{activeProvider}</span>
                  <span className="text-[10px] text-muted-foreground">{filtered.length} games</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-1.5">
                  {filtered.map((game) => (
                    <button
                      key={game.game_uid}
                      onClick={() => handleGameLaunch(game)}
                      className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/40 hover:shadow-md"
                    >
                      <div className="aspect-[4/3] flex items-center justify-center bg-muted/30 p-2">
                        <span className="text-2xl">🎮</span>
                      </div>
                      <div className="px-1.5 py-1.5 text-center">
                        <p className="text-[10px] font-semibold text-foreground truncate">{game.game_name}</p>
                        <p className="text-[8px] text-muted-foreground">{game.provider_name}</p>
                      </div>
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-md bg-primary px-3 py-1.5 text-[11px] font-bold text-primary-foreground">PLAY</span>
                      </div>
                    </button>
                  ))}
                </div>
                {filtered.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <span className="text-4xl mb-3">🔍</span>
                    <p className="text-sm font-medium text-muted-foreground">No games found</p>
                    {searchQuery && (
                      <button onClick={() => setSearchQuery("")} className="mt-2 text-xs text-primary hover:underline">
                        Clear search
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
};

export default Casino;
