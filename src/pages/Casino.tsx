import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Search } from "lucide-react";
import { ALL_GAMES, providers, categories, type CasinoGame } from "@/data/casinoGames";

const Casino = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeProvider, setActiveProvider] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [enabledProviders, setEnabledProviders] = useState<Set<string>>(new Set(providers.map(p => p.id)));
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const fetchProviderSettings = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("key, value")
        .eq("category", "provider");
      if (data && (data as any[]).length > 0) {
        const enabled = new Set<string>();
        (data as any[]).forEach((s: any) => {
          if (s.value === "true") {
            const prov = providers.find(p => p.settingKey === s.key);
            if (prov) enabled.add(prov.id);
          }
        });
        if (enabled.size > 0) {
          setEnabledProviders(enabled);
        }
      }
    };
    fetchProviderSettings();
  }, []);

  const handleGameLaunch = (game: CasinoGame) => {
    if (!isLoggedIn) {
      toast({ title: "Login Required", description: "Please login to play games", variant: "destructive" });
      return;
    }
    navigate(`/play?id=${encodeURIComponent(game.gameId)}&name=${encodeURIComponent(game.name)}`);
  };

  const activeProviders = providers.filter(p => enabledProviders.has(p.id));
  const games = ALL_GAMES.filter(g => enabledProviders.has(g.provider));

  const filtered = games.filter((g) => {
    const catMatch = activeCategory === "all" || g.category === activeCategory;
    const provMatch = !activeProvider || g.provider === activeProvider;
    const searchMatch = !searchQuery || g.name.toLowerCase().includes(searchQuery.toLowerCase()) || g.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && provMatch && searchMatch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pb-16 md:pb-0">
        <div className="bg-green-bar px-4 py-2 flex items-center gap-2">
          <span className="text-sm">🎰</span>
          <h1 className="font-display text-sm font-bold uppercase tracking-wider text-primary-foreground">Casino Games</h1>
          <span className="ml-auto rounded bg-primary-foreground/20 px-2 py-0.5 text-[10px] font-bold text-primary-foreground">{games.length} Games</span>
        </div>

        {/* Search */}
        <div className="px-2 py-1.5 bg-card border-b border-border">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search games or providers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-border bg-surface pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Providers */}
        <div className="bg-card border-b border-border">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide p-2">
            <button onClick={() => setActiveProvider(null)} className={`shrink-0 rounded-md px-3 py-1.5 text-[10px] font-bold transition-colors ${!activeProvider ? "bg-primary text-primary-foreground" : "bg-surface text-muted-foreground hover:text-foreground"}`}>All ({activeProviders.length})</button>
            {activeProviders.map((p) => (
              <button key={p.id} onClick={() => setActiveProvider(activeProvider === p.id ? null : p.id)} className={`shrink-0 rounded-md overflow-hidden border transition-all ${activeProvider === p.id ? "border-primary ring-1 ring-primary" : "border-border hover:border-muted-foreground"}`}>
                <img src={p.img} alt={p.name} className="h-10 w-20 object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-1 overflow-x-auto scrollbar-hide p-2 bg-card border-b border-border">
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`shrink-0 flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${activeCategory === cat.id ? "bg-primary text-primary-foreground" : "bg-surface text-muted-foreground hover:text-foreground"}`}>
              <span>{cat.icon}</span>{cat.label}
            </button>
          ))}
        </div>

        {/* Games Grid */}
        <div className="p-2">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-1.5">
            {filtered.map((game) => (
              <button key={game.gameId} onClick={() => handleGameLaunch(game)} className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/40 hover:shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={game.img} alt={game.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-md bg-primary px-3 py-1.5 text-[11px] font-bold text-primary-foreground">PLAY NOW</span>
                  </div>
                  <div className="absolute top-1 left-1 flex gap-1">
                    {game.isLive && <span className="flex items-center gap-0.5 rounded bg-live-red px-1 py-0.5 text-[8px] font-bold text-primary-foreground"><span className="h-1 w-1 rounded-full bg-primary-foreground animate-pulse-live" />LIVE</span>}
                    {game.isHot && <span className="rounded bg-primary px-1 py-0.5 text-[8px] font-bold text-primary-foreground">🔥 HOT</span>}
                    {game.isNew && <span className="rounded bg-live px-1 py-0.5 text-[8px] font-bold text-primary-foreground">NEW</span>}
                  </div>
                </div>
                <div className="px-1.5 py-1.5 text-center">
                  <p className="text-[11px] font-semibold text-foreground truncate">{game.name}</p>
                  <p className="text-[9px] text-muted-foreground">{game.provider}</p>
                </div>
              </button>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <span className="text-4xl mb-3">🎰</span>
              <p className="text-sm font-medium text-muted-foreground">No games found</p>
              {searchQuery && <button onClick={() => setSearchQuery("")} className="mt-2 text-xs text-primary hover:underline">Clear search</button>}
            </div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default Casino;
