import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Search, Loader2, Gamepad2, Tv, Dice5, TrendingUp, Sparkles, Trophy, Zap, LayoutGrid } from "lucide-react";
import { useThrvexProviders, type ThrvexGame } from "@/hooks/useThrvexGames";
import { getGameGradient } from "@/lib/gameIcons";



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

// Top providers to auto-load for each category
const AUTO_LOAD_PROVIDERS: Record<string, string[]> = {
  all: ["Spribe", "JILIGaming", "PGSoft", "Evolution Live", "Smartsoft", "CQ9"],
  slots: ["PGSoft", "CQ9", "Habanero", "PragmaticPlay-Asia", "Bgaming"],
  crash: ["Spribe", "Smartsoft", "Turbogames Asia", "Aviatrix", "Galaxsys"],
  live: ["Evolution Live", "Ezugi", "SaGaming", "CreedRoomz", "PragmaticPlayLive-Asia"],
  table: ["KM", "Casino Game", "KY"],
  fishing: ["JILIGaming", "CQ9", "FaChaiGaming", "KA", "Rich88"],
  arcade: ["JILIGaming", "Rich88", "MAC88", "EazyGaming"],
  sport: ["Bti", "CMD", "SBO", "SABASports(IBC)"],
};

const Casino = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeProvider, setActiveProvider] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [allGames, setAllGames] = useState<ThrvexGame[]>([]);
  const [providerGames, setProviderGames] = useState<ThrvexGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [providerLoading, setProviderLoading] = useState(false);
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  const { providers, loading: providersLoading } = useThrvexProviders();

  // Auto-load games for current category
  useEffect(() => {
    const autoProviders = AUTO_LOAD_PROVIDERS[activeCategory] || AUTO_LOAD_PROVIDERS.all;
    setLoading(true);
    setActiveProvider(null);

    const projId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
    const fetchAll = async () => {
      try {
        const resp = await globalThis.fetch(
          `https://${projId}.supabase.co/functions/v1/thrvex-games?action=multi_games&providers=${encodeURIComponent(autoProviders.join(","))}`
        );
        const json = await resp.json();
        const data: Record<string, ThrvexGame[]> = json.data || {};
        const games: ThrvexGame[] = [];
        for (const prov of autoProviders) {
          if (data[prov]) games.push(...data[prov]);
        }
        setAllGames(games);
      } catch (e) {
        console.error("Failed to auto-load games:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [activeCategory]);

  // Load specific provider games
  useEffect(() => {
    if (!activeProvider) {
      setProviderGames([]);
      return;
    }
    setProviderLoading(true);
    const projId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
    globalThis.fetch(
      `https://${projId}.supabase.co/functions/v1/thrvex-games?action=games&provider=${encodeURIComponent(activeProvider)}`
    )
      .then(r => r.json())
      .then(json => setProviderGames(json.data || []))
      .catch(e => console.error("Failed to fetch provider games:", e))
      .finally(() => setProviderLoading(false));
  }, [activeProvider]);

  // Filter providers by category
  const filteredProviders = useMemo(() => {
    if (activeCategory === "all") return providers;
    const cat = CATEGORIES.find(c => c.id === activeCategory);
    if (!cat) return providers;
    return providers.filter(p =>
      cat.providers.some(cp => p.toLowerCase().includes(cp.toLowerCase()) || cp.toLowerCase().includes(p.toLowerCase()))
    );
  }, [providers, activeCategory]);

  // Which games to display
  const displayGames = activeProvider ? providerGames : allGames;
  const isDisplayLoading = activeProvider ? providerLoading : loading;

  const filtered = displayGames.filter((g) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return g.game_name.toLowerCase().includes(q) || g.provider_name.toLowerCase().includes(q);
  });

  // Group games by provider for display
  const gamesByProvider = useMemo(() => {
    const map: Record<string, ThrvexGame[]> = {};
    filtered.forEach(g => {
      if (!map[g.provider_name]) map[g.provider_name] = [];
      map[g.provider_name].push(g);
    });
    return map;
  }, [filtered]);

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

        {/* Providers scroll */}
        <div className="bg-card border-b border-border">
          {providersLoading ? (
            <div className="flex items-center justify-center py-4">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span className="ml-2 text-xs text-muted-foreground">Loading providers...</span>
            </div>
          ) : (
            <div className="flex gap-1 overflow-x-auto scrollbar-hide p-2">
              <button
                onClick={() => setActiveProvider(null)}
                className={`shrink-0 rounded-md px-3 py-1.5 text-[10px] font-bold transition-colors whitespace-nowrap ${
                  !activeProvider
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface text-muted-foreground hover:text-foreground"
                }`}
              >
                ⭐ Popular
              </button>
              {filteredProviders.map((p) => (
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

        {/* Games */}
        <div className="p-2">
          {isDisplayLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <span className="ml-2 text-sm text-muted-foreground">Loading games...</span>
            </div>
          ) : (
            <>
              {/* Show games grouped by provider */}
              {Object.entries(gamesByProvider).map(([provName, games]) => (
                <div key={provName} className="mb-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-foreground">{provName}</span>
                    <span className="text-[10px] text-muted-foreground">{games.length} games</span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-1.5">
                    {games.map((game) => (
                      <GameCard key={game.game_uid} game={game} onLaunch={handleGameLaunch} />
                    ))}
                  </div>
                </div>
              ))}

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
      </div>
      <BottomNav />
    </div>
  );
};

// Individual game card component with real THRVEX images
function GameCard({ game, onLaunch }: { game: ThrvexGame; onLaunch: (g: ThrvexGame) => void }) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      onClick={() => onLaunch(game)}
      className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/40 hover:shadow-md hover:scale-[1.03]"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        {game.image && !imgError ? (
          <img
            src={game.image}
            alt={game.game_name}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden"
            style={{ background: getGameGradient(game.provider_name) }}
          >
            {/* 3D depth layers */}
            <div className="absolute inset-0 opacity-30" style={{
              background: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.4) 0%, transparent 60%)',
            }} />
            <div className="absolute inset-0 opacity-20" style={{
              background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.6) 100%)',
            }} />
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/30" />
            {/* Decorative geometric shapes */}
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-10 bg-white" />
            <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full opacity-10 bg-white" />
            {/* Game name styled as 3D badge */}
            <div className="relative z-10 flex flex-col items-center gap-0.5">
              <div className="rounded-lg px-2.5 py-1.5 bg-black/30 backdrop-blur-sm border border-white/20 shadow-lg" style={{
                boxShadow: '0 4px 15px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15)',
              }}>
                <span className="text-sm sm:text-base font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] leading-none tracking-wide">
                  {game.game_name.length > 10 
                    ? game.game_name.split(/[\s-]+/).map(w => w[0]).filter(Boolean).slice(0, 3).join("").toUpperCase()
                    : game.game_name.toUpperCase().slice(0, 8)
                  }
                </span>
              </div>
              <span className="text-[6px] sm:text-[7px] text-white/70 font-semibold tracking-widest uppercase mt-0.5">
                {game.provider_name}
              </span>
            </div>
          </div>
        )}
        {/* Provider badge */}
        <span className="absolute top-1 left-1 bg-black/50 rounded px-1 py-0.5 text-[5px] sm:text-[6px] text-white font-bold uppercase tracking-wider backdrop-blur-sm">
          {game.provider_name}
        </span>
      </div>
      <div className="px-1 py-1.5 text-center bg-card">
        <p className="text-[9px] sm:text-[10px] font-semibold text-foreground truncate leading-tight">{game.game_name}</p>
      </div>
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
        <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-md bg-primary px-3 py-1.5 text-[11px] font-bold text-primary-foreground shadow-lg">
          PLAY
        </span>
      </div>
    </button>
  );
}

export default Casino;
