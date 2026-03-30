import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Search, Loader2, Gamepad2, Tv, Dice5, TrendingUp, Sparkles, Trophy, Zap, LayoutGrid } from "lucide-react";
import { useThrvexProviders, useThrvexGames, type ThrvexGame } from "@/hooks/useThrvexGames";

type Category = {
  id: string;
  label: string;
  icon: React.ReactNode;
  providers: string[];
};

const CATEGORIES: Category[] = [
  { id: "all", label: "All", icon: <LayoutGrid className="h-3.5 w-3.5" />, providers: [] },
  { id: "slots", label: "Slots", icon: <Sparkles className="h-3.5 w-3.5" />, providers: [
    "PGSoft", "CQ9", "JDBGaming", "PragmaticPlay-Asia", "PragmaticPlay-EU", "Evolutioin-Netent", "Evolution-NetEnt(Asia)",
    "Habanero", "Microgaming", "PlaynGo", "Evolutioin-RedTiger", "Evolutioin-Red Tiger(Asia)", "Evolutioin-BigTimeGaming",
    "Evolution-BigTimeGaming(Asia)", "Evolution-NLC", "Evolution-NLC(Asia)", "Evoplay-aisa", "Evoplay-eu", "Bgaming",
    "Hacksaw Asia", "Hacksaw Latam", "Hacksaw World", "RelaxGaming", "Funky Games", "Endorphina", "GameArt",
    "Playson", "Playtech", "Playtech(ROW)", "Skywind", "RubyPlay", "Kalamba", "BNG", "BNG3oks",
    "FastSpin", "NextSpin", "TADAGaming", "EpicWin", "PgsGaming", "Askmeslot", "SG(SpadeGaming)",
    "Yellow Bat", "YGR", "100hp", "Astar", "casini", "Pix", "VeliPlay", "Wonwon"
  ] },
  { id: "crash", label: "Crash", icon: <TrendingUp className="h-3.5 w-3.5" />, providers: [
    "Spribe", "Smartsoft", "Turbogames Asia", "Turbogames World", "Aviatrix", "Galaxsys", "Mini"
  ] },
  { id: "live", label: "Live Casino", icon: <Tv className="h-3.5 w-3.5" />, providers: [
    "Evolution Live", "Evolution Live(Asia)", "Ezugi", "SaGaming", "Sexy", "DreamGaming", "WM",
    "BigGaming", "CreedRoomz", "PragmaticPlayLive-Asia", "PragmaticPlayLive-EU", "YeeBet",
    "GAMINGSOFT-AI LIVE CASINO", "GAMINGSOFT-WOW", "Ag", "V8", "VA", "BtGaming"
  ] },
  { id: "table", label: "Table Games", icon: <Dice5 className="h-3.5 w-3.5" />, providers: [
    "KM", "km-oneGaming", "KY", "Casino Game", "RG", "Rectangle", "InOut", "Vplus"
  ] },
  { id: "fishing", label: "Fishing", icon: <Gamepad2 className="h-3.5 w-3.5" />, providers: [
    "JILIGaming", "JILISweep", "CQ9", "JDBGaming", "FaChaiGaming", "KA", "Rich88", "PenguinKing"
  ] },
  { id: "arcade", label: "Arcade", icon: <Zap className="h-3.5 w-3.5" />, providers: [
    "Rich88", "JILIGaming", "EazyGaming", "CPGAME", "MAC88", "9game", "2J", "5G",
    "Amigo", "Aog", "18Peaches", "T1", "TF", "Topbet", "MT", "IA", "iDeal",
    "LIVE22", "EVO888H5", "ATG", "ATM", "crowdplay", "expanse", "KoolBet"
  ] },
  { id: "sport", label: "Sports", icon: <Trophy className="h-3.5 w-3.5" />, providers: [
    "Bti", "CMD", "SBO", "SABASports(IBC)", "UnitedGaming", "DpSports", "DpEsports",
    "LuckSport", "Ongaming", "WS168"
  ] },
];

const PROVIDER_COLORS: Record<string, [string, string]> = {
  Spribe: ["#e74c3c", "#c0392b"],
  JILIGaming: ["#f39c12", "#e67e22"],
  PGSoft: ["#8e44ad", "#6c3483"],
  CQ9: ["#2980b9", "#1a5276"],
  JDB: ["#27ae60", "#1e8449"],
  Pragmatic: ["#e74c3c", "#922b21"],
  Evolution: ["#2c3e50", "#1a252f"],
  Habanero: ["#d35400", "#a04000"],
  KingMaker: ["#f1c40f", "#d4ac0d"],
};

function getGameGradient(provider: string): string {
  const colors = PROVIDER_COLORS[provider] || ["#2c3e50", "#1a252f"];
  return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
}

function getInitials(name: string): string {
  return name.split(/[\s-]+/).map(w => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
}

const Casino = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeProvider, setActiveProvider] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  const { providers, loading: providersLoading } = useThrvexProviders();
  const { games, loading: gamesLoading } = useThrvexGames(activeProvider);

  // Filter providers by selected category
  const filteredProviders = useMemo(() => {
    if (activeCategory === "all") return providers;
    const cat = CATEGORIES.find(c => c.id === activeCategory);
    if (!cat) return providers;
    // Match providers case-insensitively
    return providers.filter(p =>
      cat.providers.some(cp => p.toLowerCase().includes(cp.toLowerCase()) || cp.toLowerCase().includes(p.toLowerCase()))
    );
  }, [providers, activeCategory]);

  const handleGameLaunch = (game: ThrvexGame) => {
    if (!isLoggedIn) {
      toast({ title: "Login Required", description: "Please login to play games", variant: "destructive" });
      return;
    }
    navigate(`/play?id=${encodeURIComponent(game.game_uid)}&name=${encodeURIComponent(game.game_name)}`);
  };

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setActiveProvider(null);
    setSearchQuery("");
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
        {/* Header */}
        <div className="bg-green-bar px-4 py-2 flex items-center gap-2">
          <span className="text-sm">🎰</span>
          <h1 className="font-display text-sm font-bold uppercase tracking-wider text-primary-foreground">Casino Games</h1>
          <span className="ml-auto rounded bg-primary-foreground/20 px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
            {providers.length} Providers
          </span>
        </div>

        {/* Category Tabs */}
        <div className="bg-card border-b border-border">
          <div className="flex gap-0.5 overflow-x-auto scrollbar-hide px-1.5 py-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`shrink-0 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[10px] font-bold transition-colors whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>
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
              {filteredProviders.length === 0 ? (
                <p className="text-xs text-muted-foreground py-2 px-2">No providers in this category</p>
              ) : (
                filteredProviders.map((p) => (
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
                ))
              )}
            </div>
          )}
        </div>

        {/* Prompt to select provider */}
        {!activeProvider && !providersLoading && (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <span className="text-4xl mb-3">🎰</span>
            <p className="text-sm font-medium text-foreground">Select a Provider</p>
            <p className="text-xs text-muted-foreground mt-1">
              {activeCategory === "all"
                ? "Choose a provider above to view their games"
                : `Choose a ${CATEGORIES.find(c => c.id === activeCategory)?.label} provider to see games`}
            </p>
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
                      <div
                        className="aspect-[4/3] flex flex-col items-center justify-center p-2"
                        style={{ background: getGameGradient(game.provider_name) }}
                      >
                        <span className="text-lg font-black text-white/90 drop-shadow-md leading-none">
                          {getInitials(game.game_name)}
                        </span>
                        <span className="text-[6px] text-white/50 mt-0.5 uppercase tracking-wider">
                          {game.provider_name}
                        </span>
                      </div>
                      <div className="px-1.5 py-1.5 text-center">
                        <p className="text-[10px] font-semibold text-foreground truncate">{game.game_name}</p>
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-md bg-primary px-3 py-1.5 text-[11px] font-bold text-primary-foreground shadow-lg">PLAY</span>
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
