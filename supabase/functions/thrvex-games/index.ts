import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Provider name → game-data JSON filename mapping from THRVEX
const PROVIDER_IMAGE_MAP: Record<string, string> = {
  "evolution live": "Evolution_Live.json",
  "evolution live(asia)": "Evolution_Live_Asia.json",
  "pragmaticplay-asia": "PragmaticPlay_-_Asia.json",
  "pragmaticplay-eu": "PragmaticPlay_-_EU.json",
  "playtech": "Playtech.json",
  "playtech(row)": "Playtech_MXN.json",
  "rubyplay": "Rubyplay.json",
  "ka": "Ka.json",
  "microgaming": "Microgaming.json",
  "evolutioin-red tiger(asia)": "RedTiger_Asia.json",
  "evolutioin-redtiger": "RedTiger_Asia.json",
  "hacksaw asia": "Hacksaw_-_Asia.json",
  "hacksaw latam": "Hacksaw_-_Asia.json",
  "hacksaw world": "Hacksaw_-_Asia.json",
  "jiligaming": "Jili.json",
  "jilisweep": "Jili.json",
  "cq9": "CQ9.json",
  "habanero": "Habanero.json",
  "evoplay-eu": "Evoplay_-_EU.json",
  "evoplay-aisa": "Evoplay_-_Asia.json",
  "playngo": "Play_n_Go.json",
  "pgsoft": "PGSoft.json",
  "evolutioin-redtiger": "RedTiger.json",
  "jdb": "JDB.json",
  "jdbgaming": "JDB.json",
  "pragmaticplaylive-asia": "PragmaticPlay_Live_-_Asia.json",
  "pragmaticplaylive-eu": "PragmaticPlay_Live_-_EU.json",
  "evolution-netent(asia)": "Netent_Asia.json",
  "evolutioin-netent": "Netent.json",
  "bng3oks": "3oks_-_ROW.json",
  "mac88": "MAC88.json",
  "tadagaming": "TADA_Gaming.json",
  "bgaming": "Bgaming.json",
  "amigo": "Amigo.json",
  "vplus": "VPLUS.json",
  "bng": "BNG.json",
  "sg(spadegaming)": "SG_SpadeGaming.json",
  "btgaming": "BtGaming.json",
  "mt": "Mt.json",
  "skywind": "Skywind.json",
  "evo888h5": "EVO888H5.json",
  "mini": "Mini.json",
  "penguinking": "Penguin_King.json",
  "pgsgaming": "PgsGaming.json",
  "relaxgaming": "Relax_Gaming.json",
  "creedroomz": "CreedRoomz.json",
  "evolution-nlc": "NoLimit_City.json",
  "evolution-nlc(asia)": "NoLimit_City_Asia.json",
  "fachaigaming": "FaChai_Gaming.json",
  "km": "KingMidas.json",
  "km-onegaming": "OneGaming.json",
  "askmeslot": "Askmeslot.json",
  "gameart": "GameArt.json",
  "ideal": "iDeal.json",
  "fastspin": "Fastspin.json",
  "ezugi": "Ezugi.json",
  "rich88": "Rich88.json",
  "ygr": "YGRGaming.json",
  "funky games": "Funky_Games.json",
  "expanse": "Expanse.json",
  "cpgame": "CP_GAME.json",
  "rg": "RG.json",
  "ws168": "WS168.json",
  "live22": "Live22.json",
  "epicwin": "EpicWin.json",
  "smartsoft": "Smartsoft.json",
  "yellow bat": "Yellow_Bat.json",
  "nextspin": "NextSpin.json",
  "va": "VA.json",
  "playson": "Playson.json",
  "v8": "V8.json",
  "galaxsys": "Galaxsys.json",
  "pix": "Pix.json",
  "rectangle": "Rectangle.json",
  "ky": "KY_Gaming.json",
  "inout": "InOut.json",
  "wonwon": "Wonwon.json",
  "crowdplay": "Crowdplay.json",
  "t1": "T1Play.json",
  "100hp": "100HP.json",
  "18peaches": "18Peaches.json",
  "eazygaming": "Eazy_Gaming.json",
  "casino game": "CasinoGame.json",
  "gamingsoft-ai live casino": "GAMINGSOFT-AI_LIVE_CASINO.json",
  "gamingsoft-wow": "GAMINGSOFT-WOW.json",
  "evolutioin-bigtimegaming": "BigTime_Gaming.json",
  "evolution-bigtimegaming(asia)": "BigTime_Gaming_Asia.json",
  "yeebet": "YeeBet.json",
  "atm": "ATM.json",
  "veliplay": "VeliPlay.json",
  "spribe": "Spribe.json",
  "casini": "Casini.json",
  "koolbet": "KoolBet.json",
  "sexy": "Sexy.json",
  "atg": "ATG.json",
  "astar": "Astar.json",
  "aog": "Aog.json",
  "sbo": "SBO.json",
  "lucksport": "LuckySport.json",
  "sabasports(ibc)": "SABASports_IBC.json",
  "dreamgaming": "DreamGaming.json",
  "unitedgaming": "UnitedGaming.json",
  "dpesports": "DpEsports.json",
  "dpsports": "DpSports.json",
  "cmd": "CMD.json",
  "ongaming": "Ongaming.json",
  "sagaming": "SaGaming.json",
  "bti": "Bti.json",
  "tf": "TF.json",
  "wm": "WM.json",
  "ia": "IA_Esport.json",
  "endorphina": "Endorphina.json",
  "kalamba": "Kalamba.json",
  "biggaming": "BigGaming.json",
  "aviatrix": "Aviatrix.json",
  "turbogames asia": "Turbogames_-_Asia.json",
  "turbogames world": "turbogames-world.json",
  "2j": "2J.json",
  "5g": "5gGaming.json",
  "9game": "9game.json",
  "topbet": "Topbet.json",
};

const IMAGE_BASE = "https://thrvex.site/";

// Cache for image data per provider (in-memory per worker)
const imageCache: Record<string, Record<string, string>> = {};

function getJsonFileName(providerName: string): string | null {
  const lower = providerName.toLowerCase().trim();
  if (PROVIDER_IMAGE_MAP[lower]) return PROVIDER_IMAGE_MAP[lower];
  // Try without spaces/special chars
  const normalized = lower.replace(/[^a-z0-9]/g, "");
  for (const [key, val] of Object.entries(PROVIDER_IMAGE_MAP)) {
    if (key.replace(/[^a-z0-9]/g, "") === normalized) return val;
  }
  // Try provider name as-is with .json
  return `${providerName}.json`;
}

async function fetchImageMap(providerName: string): Promise<Record<string, string>> {
  if (imageCache[providerName]) return imageCache[providerName];

  const jsonFile = getJsonFileName(providerName);
  if (!jsonFile) return {};

  try {
    const resp = await fetch(`https://thrvex.site/game-data/${jsonFile}`);
    if (!resp.ok) return {};
    const data = await resp.json();
    const map: Record<string, string> = {};
    for (const item of data) {
      if (item.image && item.gameid) {
        let img = item.image;
        const prefix = "providers/https://";
        if (img.startsWith(prefix)) {
          img = "https://" + img.slice(prefix.length);
        } else if (!img.startsWith("http")) {
          img = IMAGE_BASE + img;
        }
        map[item.gameid] = img;
      }
    }
    imageCache[providerName] = map;
    return map;
  } catch {
    return {};
  }
}

async function getBlockedGameUids(): Promise<Set<string>> {
  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data } = await supabase.from("blocked_games").select("game_uid");
    return new Set((data || []).map((d: any) => d.game_uid));
  } catch {
    return new Set();
  }
}

// Construct thrvex.site image URL from provider + game name
function buildThrvexImageUrl(providerName: string, gameName: string): string {
  const provSlug = providerName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  const gameSlug = gameName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  return `https://thrvex.site/providers/${provSlug}/${gameSlug}.png`;
}

async function enrichGamesWithImages(games: any[], providerName: string): Promise<any[]> {
  const imageMap = await fetchImageMap(providerName);
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  return games.map(g => {
    const thrvexImg = imageMap[g.game_uid] || null;
    // Fallback 1: Construct URL from provider+game name on thrvex.site
    const constructedImg = thrvexImg ? null : buildThrvexImageUrl(providerName, g.game_name);
    // Fallback 2: AI-generated thumbnail in storage
    const storageImg = `${supabaseUrl}/storage/v1/object/public/game-thumbnails/${providerName}/${g.game_uid}.png`;
    return { ...g, image: thrvexImg || constructedImg || storageImg };
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const action = url.searchParams.get("action") || "providers";
    const provider = url.searchParams.get("provider") || "";
    const providers = url.searchParams.get("providers") || "";

    const apiBase = "https://api.thrvex.site/thrvexapi/api.php";

    if (action === "providers") {
      const resp = await fetch(`${apiBase}?action=providers`);
      const data = await resp.json();
      const skipPatterns = ["下架", "暂停"];
      const filtered = (data.data || []).filter((p: string) =>
        !skipPatterns.some(pat => p.includes(pat))
      );
      return new Response(
        JSON.stringify({ code: 0, data: filtered }),
        { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=3600" } }
      );
    }

    const blockedUids = await getBlockedGameUids();

    if (action === "games") {
      if (!provider) {
        return new Response(
          JSON.stringify({ code: 1, msg: "provider parameter required" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const resp = await fetch(`${apiBase}?action=games&provider=${encodeURIComponent(provider)}`);
      const data = await resp.json();
      let games = (data.data || []).filter((g: any) => !blockedUids.has(g.game_uid));
      games = await enrichGamesWithImages(games, provider);
      return new Response(
        JSON.stringify({ ...data, data: games }),
        { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=1800" } }
      );
    }

    if (action === "multi_games") {
      if (!providers) {
        return new Response(
          JSON.stringify({ code: 1, msg: "providers parameter required (comma-separated)" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const provList = providers.split(",").map(p => p.trim()).filter(Boolean).slice(0, 10);
      const results = await Promise.allSettled(
        provList.map(async (prov) => {
          const resp = await fetch(`${apiBase}?action=games&provider=${encodeURIComponent(prov)}`);
          const data = await resp.json();
          let games = (data.data || []).filter((g: any) => !blockedUids.has(g.game_uid));
          games = await enrichGamesWithImages(games, prov);
          return { provider: prov, games };
        })
      );

      const allData: Record<string, any[]> = {};
      results.forEach((r) => {
        if (r.status === "fulfilled") {
          allData[r.value.provider] = r.value.games;
        }
      });

      return new Response(
        JSON.stringify({ code: 0, data: allData }),
        { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=1800" } }
      );
    }

    return new Response(
      JSON.stringify({ code: 1, msg: "Invalid action. Use 'providers', 'games', or 'multi_games'" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("THRVEX games proxy error:", err);
    return new Response(
      JSON.stringify({ error: "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
