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

// Name-based image maps for providers where game-data JSON has missing images
const JILI_NAME_MAP: Record<string, string> = {
  "10 Sparkling Crown": "https://thrvex.site/providers/jili/10-sparkling-crown.png",
  "20 Blazing Clover": "https://thrvex.site/providers/jili/20-blazing-clover.png",
  "3 Charge Buffalo": "https://thrvex.site/providers/jili/3-charge-buffalo.png",
  "3 Coin Golden Ox": "https://thrvex.site/providers/jili/3-coin-golden-ox.png",
  "3 Coin Treasures": "https://thrvex.site/providers/jili/3-coin-treasures.png",
  "3 Coin Treasures 2": "https://thrvex.site/providers/jili/3-coin-treasures-2.png",
  "3 Coin Wild Horse": "https://thrvex.site/providers/jili/3-coin-wild-horse.png",
  "3 Coin Wild Tiger": "https://thrvex.site/providers/jili/3-coin-wild-tiger.png",
  "3 Lucky Baozhu": "https://thrvex.site/providers/jili/3-lucky-baozhu.png",
  "3 LUCKY LION": "https://thrvex.site/providers/jili/3-lucky-lion.png",
  "3 Lucky Piggy": "https://thrvex.site/providers/jili/3-lucky-piggy.png",
  "3 Pot Dragons": "https://thrvex.site/providers/jili/3-pot-dragons.png",
  "3 Rich pigies": "https://thrvex.site/providers/jili/3-rich-pigies.png",
  "3 Witch's Lamp": "https://thrvex.site/providers/jili/3-witch-s-lamp.png",
  "7 UP-DOWN": "https://thrvex.site/providers/jili/7-up-down.png",
  "7up7down": "https://thrvex.site/providers/jili/table-7up7down.png",
  "Agent Ace": "https://thrvex.site/providers/jili/agent-ace.png",
  "AK47": "https://thrvex.site/providers/jili/india-poker-ak47.png",
  "Ali Baba": "https://thrvex.site/providers/jili/ali-baba.png",
  "All-star Fishing": "https://thrvex.site/providers/jili/fish-all-star-fishing.png",
  "Amar Akbar Anthony": "https://thrvex.site/providers/jili/amar-akbar-anthony.png",
  "Andar Bahar": "https://thrvex.site/providers/jili/india-poker-andar-bahar.png",
  "Arena Fighter": "https://thrvex.site/providers/jili/arena-fighter.png",
  "Aztec Priestess": "https://thrvex.site/providers/jili/aztec-priestess.png",
  "Baccarat": "https://thrvex.site/providers/jili/table-baccarat.png",
  "Bangla Beauty": "https://thrvex.site/providers/jili/bangla-beauty.png",
  "Bao boon chin": "https://thrvex.site/providers/jili/bao-boon-chin.png",
  "Big Small": "https://thrvex.site/providers/jili/table-big-small.png",
  "Bikini Lady": "https://thrvex.site/providers/jili/bikini-lady.png",
  "Bingo Adventure": "https://thrvex.site/providers/jili/table-bingo-adventure.png",
  "Bingo Carnaval": "https://thrvex.site/providers/jili/table-bingo-carnaval.png",
  "Blackjack": "https://thrvex.site/providers/jili/india-poker-blackjack.png",
  "Blackjack Lucky Ladies": "https://thrvex.site/providers/jili/india-poker-blackjack-lucky-ladies.png",
  "Bombing Fishing": "https://thrvex.site/providers/jili/fish-bombing-fishing.png",
  "Bone Fortune": "https://thrvex.site/providers/jili/bone-fortune.png",
  "Bonus Hunter": "https://thrvex.site/providers/jili/bonus-hunter.png",
  "Book of Gold": "https://thrvex.site/providers/jili/book-of-gold.png",
  "Boom Legend": "https://thrvex.site/providers/jili/fish-boom-legend.png",
  "Boxing Extravaganza": "https://thrvex.site/providers/jili/boxing-extravaganza.png",
  "Boxing King": "https://thrvex.site/providers/jili/boxing-king.png",
  "Boxing King Title Match": "https://thrvex.site/providers/jili/boxing-king-title-match.png",
  "Bubble Beauty": "https://thrvex.site/providers/jili/bubble-beauty.png",
  "Calaca Bingo": "https://thrvex.site/providers/jili/table-calaca-bingo.png",
  "Callbreak": "https://thrvex.site/providers/jili/india-poker-callbreak.png",
  "Callbreak Quick": "https://thrvex.site/providers/jili/india-poker-callbreak-quick.png",
  "Candy Baby": "https://thrvex.site/providers/jili/candy-baby.png",
  "Candyland Bingo": "https://thrvex.site/providers/jili/table-candyland-bingo.png",
  "Caribbean Stud Poker": "https://thrvex.site/providers/jili/india-poker-caribbean-stud-poker.png",
  "Cash Coin": "https://thrvex.site/providers/jili/cash-coin.png",
  "Cash Stack": "https://thrvex.site/providers/jili/cash-stack.png",
  "Charge Buffalo": "https://thrvex.site/providers/jili/charge-buffalo.png",
  "Charge Buffalo Ascent": "https://thrvex.site/providers/jili/charge-buffalo-ascent.png",
  "Chicken Dash": "https://thrvex.site/providers/jili/chicken-dash.png",
  "Chicken Dash 10000": "https://thrvex.site/providers/jili/chicken-dash-10000.png",
  "Chin Shi Huang": "https://thrvex.site/providers/jili/fish-chin-shi-huang.png",
  "Circus Jackpot": "https://thrvex.site/providers/jili/circus-jackpot.png",
  "Circus Joker 4096": "https://thrvex.site/providers/jili/circus-joker-4096.png",
  "Clover Coins 3x3": "https://thrvex.site/providers/jili/clover-coins-3x3.png",
  "Coin Infinity Surge Reel": "https://thrvex.site/providers/jili/coin-infinity-surge-reel.png",
  "Coin Tree": "https://thrvex.site/providers/jili/coin-tree.png",
  "Color Game": "https://thrvex.site/providers/jili/table-color-game.png",
  "Color Game Extreme": "https://thrvex.site/providers/jili/color-game-extreme.png",
  "Color Prediction": "https://thrvex.site/providers/jili/table-color-prediction.png",
  "Crash Bonus": "https://thrvex.site/providers/jili/crash-crash-bonus.png",
  "Crash Cricket": "https://thrvex.site/providers/jili/crash-cricket.png",
  "Crash Goal": "https://thrvex.site/providers/jili/crash-goal.png",
  "Crash Puck": "https://thrvex.site/providers/jili/crash-puck.png",
  "Crash Touchdown": "https://thrvex.site/providers/jili/crash-touchdown.png",
  "Crazy FaFaFa": "https://thrvex.site/providers/jili/crazy-fafafa.png",
  "Crazy Hunter": "https://thrvex.site/providers/jili/crazy-hunter.png",
  "Crazy Hunter 2": "https://thrvex.site/providers/jili/crazy-hunter-2.png",
  "Crazy Pusher": "https://thrvex.site/providers/jili/crazy-pusher.png",
  "Crazy777": "https://thrvex.site/providers/jili/crazy777.png",
  "Crazy777 2": "https://thrvex.site/providers/jili/crazy777-2.png",
  "Cricket King 18": "https://thrvex.site/providers/jili/cricket-king-18.png",
  "Cricket Roulette": "https://thrvex.site/providers/jili/cricket-roulette.png",
  "Cricket Sah 75": "https://thrvex.site/providers/jili/cricket-sah-75.png",
  "Cricket War": "https://thrvex.site/providers/jili/cricket-war.png",
  "Crystal 777 DELUXE": "https://thrvex.site/providers/jili/crystal-777-deluxe.png",
  "Dabanggg": "https://thrvex.site/providers/jili/dabanggg.png",
  "Devil Fire": "https://thrvex.site/providers/jili/devil-fire.png",
  "Devil Fire 2": "https://thrvex.site/providers/jili/devil-fire-2.png",
  "DiamondParty": "https://thrvex.site/providers/jili/diamondparty.png",
  "Dice": "https://thrvex.site/providers/jili/dice.png",
  "Dinosaur Tycoon": "https://thrvex.site/providers/jili/fish-dinosaur-tycoon.png",
  "Dinosaur Tycoon II": "https://thrvex.site/providers/jili/fish-dinosaur-tycoon-ii.png",
  "Domino Go": "https://thrvex.site/providers/jili/domino-go.png",
  "Dragon & Tiger": "https://thrvex.site/providers/jili/dragon-tiger.png",
  "Dragon Fortune": "https://thrvex.site/providers/jili/fish-dragon-fortune.png",
  "Dragon Treasure": "https://thrvex.site/providers/jili/dragon-treasure.png",
  "Drop Ball": "https://thrvex.site/providers/jili/drop-ball.png",
  "Egypt's Glow": "https://thrvex.site/providers/jili/egypt-s-glow.png",
  "Elf Bingo": "https://thrvex.site/providers/jili/elf-bingo.png",
  "European Roulette": "https://thrvex.site/providers/jili/table-european-roulette.png",
  "Fa Fa Fa": "https://thrvex.site/providers/jili/fa-fa-fa.png",
  "Fairness Games(BlockLobby)": "https://thrvex.site/providers/jili/fairness-games-blocklobby.png",
  "Fengshen": "https://thrvex.site/providers/jili/fengshen.png",
  "Fish Prawn Crab": "https://thrvex.site/providers/jili/fish-prawn-crab.png",
  "Fortune Bingo": "https://thrvex.site/providers/jili/table-fortune-bingo.png",
  "Fortune Coins": "https://thrvex.site/providers/jili/fortune-coins.png",
  "Fortune Coins 2": "https://thrvex.site/providers/jili/fortune-coins-2.png",
  "Fortune Gems": "https://thrvex.site/providers/jili/fortune-gems.png",
  "Fortune Gems 2": "https://thrvex.site/providers/jili/fortune-gems-2.png",
  "Fortune Gems 3": "https://thrvex.site/providers/jili/india-poker-fortune-gems-3.png",
  "Fortune Gems Scratch": "https://thrvex.site/providers/jili/fortune-gems-scratch.png",
  "Fortune King Jackpot": "https://thrvex.site/providers/jili/fortune-king-jackpot.png",
  "Fortune Monkey": "https://thrvex.site/providers/jili/fortune-monkey.png",
  "Fortune Roulette": "https://thrvex.site/providers/jili/fortune-roulette.png",
  "Fortune Tree": "https://thrvex.site/providers/jili/fortune-tree.png",
  "FORTUNE ZOMBIE": "https://thrvex.site/providers/jili/fortune-zombie.png",
  "FortunePig": "https://thrvex.site/providers/jili/fortunepig.png",
  "Frog Dash": "https://thrvex.site/providers/jili/frog-dash.png",
  "Fruity Wheel": "https://thrvex.site/providers/jili/fruity-wheel.png",
  "Gallina Fortunata": "https://thrvex.site/providers/jili/gallina-fortunata.png",
  "Gem Party": "https://thrvex.site/providers/jili/gem-party.png",
  "Go For Champion": "https://thrvex.site/providers/jili/go-for-champion.png",
  "Go Goal BIngo": "https://thrvex.site/providers/jili/table-go-goal-bingo.png",
  "Go Rush": "https://thrvex.site/providers/jili/table-go-rush.png",
  "God Of Martial": "https://thrvex.site/providers/jili/god-of-martial.png",
  "Gold Rush": "https://thrvex.site/providers/jili/gold-rush.png",
  "Golden Bank": "https://thrvex.site/providers/jili/golden-bank.png",
  "Golden Bank 2": "https://thrvex.site/providers/jili/golden-bank-2.png",
  "Golden Empire": "https://thrvex.site/providers/jili/golden-empire.png",
  "Golden Empire 2": "https://thrvex.site/providers/jili/golden-empire-2.png",
  "Golden Joker": "https://thrvex.site/providers/jili/golden-joker.png",
  "Golden Land": "https://thrvex.site/providers/jili/table-golden-land.png",
  "Golden Queen": "https://thrvex.site/providers/jili/golden-queen.png",
  "Golden Temple": "https://thrvex.site/providers/jili/golden-temple.png",
  "Golden Treasure": "https://thrvex.site/providers/jili/golden-treasure.png",
  "Golden Treasure Lightning": "https://thrvex.site/providers/jili/golden-treasure-lightning.png",
  "Happy Fishing": "https://thrvex.site/providers/jili/fish-happy-fishing.png",
  "Happy Taxi": "https://thrvex.site/providers/jili/happy-taxi.png",
  "Hawaii Beauty": "https://thrvex.site/providers/jili/hawaii-beauty.png",
  "HILO": "https://thrvex.site/providers/jili/crash-hilo.png",
  "Hot Chilli": "https://thrvex.site/providers/jili/hot-chilli.png",
  "Hyper Burst": "https://thrvex.site/providers/jili/hyper-burst.png",
  "iRich Bingo": "https://thrvex.site/providers/jili/table-irich-bingo.png",
  "Jackpot Bingo": "https://thrvex.site/providers/jili/table-jackpot-bingo.png",
  "Jackpot Fishing": "https://thrvex.site/providers/jili/fish-jackpot-fishing.png",
  "Jackpot Joker": "https://thrvex.site/providers/jili/jackpot-joker.png",
  "Jackpot Joker FEVER": "https://thrvex.site/providers/jili/jackpot-joker-fever.png",
  "Jhandi Munda": "https://thrvex.site/providers/jili/jhandi-munda.png",
  "JILI CAISHEN": "https://thrvex.site/providers/jili/jilijilijili-caishen.png",
  "Jogo do Bicho": "https://thrvex.site/providers/jili/jogo-do-bicho.png",
  "Joker Coins": "https://thrvex.site/providers/jili/joker-coins.png",
  "Journey West M": "https://thrvex.site/providers/jili/table-journey-west-m.png",
  "Jungle King": "https://thrvex.site/providers/jili/jungle-king.png",
  "Keno": "https://thrvex.site/providers/jili/crash-keno.png",
  "Keno Bonus Number": "https://thrvex.site/providers/jili/keno-bonus-number.png",
  "Keno Extra Bet": "https://thrvex.site/providers/jili/keno-extra-bet.png",
  "Keno Super Chance": "https://thrvex.site/providers/jili/keno-super-chance.png",
  "King Arthur": "https://thrvex.site/providers/jili/king-arthur.png",
  "Legacy of Egypt": "https://thrvex.site/providers/jili/legacy-of-egypt.png",
  "Limbo": "https://thrvex.site/providers/jili/crash-limbo.png",
  "Lucky Ball": "https://thrvex.site/providers/jili/lucky-ball.png",
  "Lucky Bingo": "https://thrvex.site/providers/jili/table-lucky-bingo.png",
  "Lucky Coming": "https://thrvex.site/providers/jili/lucky-coming.png",
  "Lucky Doggy": "https://thrvex.site/providers/jili/lucky-doggy.png",
  "Lucky Goldbricks": "https://thrvex.site/providers/jili/lucky-goldbricks.png",
  "Lucky Jaguar": "https://thrvex.site/providers/jili/lucky-jaguar.png",
  "Lucky Number": "https://thrvex.site/providers/jili/lucky-number.png",
  "Ludo Quick": "https://thrvex.site/providers/jili/india-poker-ludo-quick.png",
  "Magic Lamp": "https://thrvex.site/providers/jili/magic-lamp.png",
  "Magic Lamp Bingo": "https://thrvex.site/providers/jili/table-magic-lamp-bingo.png",
  "Master Tiger": "https://thrvex.site/providers/jili/master-tiger.png",
  "Mayan Empire": "https://thrvex.site/providers/jili/mayan-empire.png",
  "Medusa": "https://thrvex.site/providers/jili/medusa.png",
  "Mega Ace": "https://thrvex.site/providers/jili/mega-ace.png",
  "Mega Fishing": "https://thrvex.site/providers/jili/fish-mega-fishing.png",
  "Mines": "https://thrvex.site/providers/jili/crash-mines.png",
  "Mines Gold": "https://thrvex.site/providers/jili/crash-mines-gold.png",
  "Mines Grand": "https://thrvex.site/providers/jili/mines-grand.png",
  "MINI FLUSH": "https://thrvex.site/providers/jili/india-poker-mini-flush.png",
  "Money Coming": "https://thrvex.site/providers/jili/money-coming.png",
  "Money Coming 2": "https://thrvex.site/providers/jili/money-coming-2.png",
  "Money Coming Expand Bets": "https://thrvex.site/providers/jili/money-coming-expand-bets.png",
  "Money Pot": "https://thrvex.site/providers/jili/money-pot.png",
  "Monkey Party": "https://thrvex.site/providers/jili/monkey-party.png",
  "Neko Fortune": "https://thrvex.site/providers/jili/neko-fortune.png",
  "Night City": "https://thrvex.site/providers/jili/night-city.png",
  "Nightfall Hunting": "https://thrvex.site/providers/jili/nightfall-hunting.png",
  "Number King": "https://thrvex.site/providers/jili/table-number-king.png",
  "Ocean King Jackpot": "https://thrvex.site/providers/jili/fish-ocean-king-jackpot.png",
  "PAPPU": "https://thrvex.site/providers/jili/table-pappu.png",
  "Party Night": "https://thrvex.site/providers/jili/party-night.png",
  "Party Star": "https://thrvex.site/providers/jili/party-star.png",
  "Pearls of Bingo": "https://thrvex.site/providers/jili/table-pearls-of-bingo.png",
  "Penalty Kick": "https://thrvex.site/providers/jili/penalty-kick.png",
  "Pharaoh Treasure": "https://thrvex.site/providers/jili/pharaoh-treasure.png",
  "Pirate Queen": "https://thrvex.site/providers/jili/pirate-queen.png",
  "Pirate Queen 2": "https://thrvex.site/providers/jili/pirate-queen-2.png",
  "Plinko": "https://thrvex.site/providers/jili/crash-plinko.png",
  "Plinko of Mine": "https://thrvex.site/providers/jili/plinko-of-mine.png",
  "Poker King": "https://thrvex.site/providers/jili/table-poker-king.png",
  "Pool Rummy": "https://thrvex.site/providers/jili/india-poker-pool-rummy.png",
  "Poseidon": "https://thrvex.site/providers/jili/poseidon.png",
  "Potion Wizard": "https://thrvex.site/providers/jili/potion-wizard.png",
  "Pusoy Go": "https://thrvex.site/providers/jili/india-poker-pusoy-go.png",
  "Rapid Gems 777": "https://thrvex.site/providers/jili/rapid-gems-777.png",
  "Roma X": "https://thrvex.site/providers/jili/roma-x.png",
  "Roma X Deluxe": "https://thrvex.site/providers/jili/roma-x-deluxe.png",
  "Royal Fishing": "https://thrvex.site/providers/jili/royal-fishing.png",
  "Royal Quest": "https://thrvex.site/providers/jili/royal-quest.png",
  "Rummy": "https://thrvex.site/providers/jili/india-poker-rummy.png",
  "Safari King": "https://thrvex.site/providers/jili/safari-king.png",
  "Safari Mystery": "https://thrvex.site/providers/jili/safari-mystery.png",
  "Samba": "https://thrvex.site/providers/jili/samba.png",
  "Secret Treasure": "https://thrvex.site/providers/jili/secret-treasure.png",
  "SevenSevenSeven": "https://thrvex.site/providers/jili/sevensevenseven.png",
  "Shanghai Beauty": "https://thrvex.site/providers/jili/shanghai-beauty.png",
  "Shōgun": "https://thrvex.site/providers/jili/sh-gun.png",
  "Sic Bo": "https://thrvex.site/providers/jili/table-sic-bo.png",
  "Sin City": "https://thrvex.site/providers/jili/sin-city.png",
  "Speed Baccarat": "https://thrvex.site/providers/jili/speed-baccarat.png",
  "Super Ace": "https://thrvex.site/providers/jili/super-ace.png",
  "Super Ace Deluxe": "https://thrvex.site/providers/jili/super-ace-deluxe.png",
  "Super Ace II": "https://thrvex.site/providers/jili/super-ace-ii.png",
  "Super Ace Joker": "https://thrvex.site/providers/jili/super-ace-joker.png",
  "Super Ace Scratch": "https://thrvex.site/providers/jili/super-ace-scratch.png",
  "Super Bingo": "https://thrvex.site/providers/jili/table-super-bingo.png",
  "Super E-Sabong": "https://thrvex.site/providers/jili/super-e-sabong.png",
  "Super Rich": "https://thrvex.site/providers/jili/super-rich.png",
  "Sweet Land": "https://thrvex.site/providers/jili/sweet-land.png",
  "Sweet Magic": "https://thrvex.site/providers/jili/sweet-magic.png",
  "TeenPatti": "https://thrvex.site/providers/jili/crash-teenpatti.png",
  "TeenPatti 20-20": "https://thrvex.site/providers/jili/india-poker-teenpatti-20-20.png",
  "TeenPatti Joker": "https://thrvex.site/providers/jili/india-poker-teenpatti-joker.png",
  "Thai Hilo": "https://thrvex.site/providers/jili/thai-hilo.png",
  "The Pig House": "https://thrvex.site/providers/jili/the-pig-house.png",
  "Thor X": "https://thrvex.site/providers/jili/thor-x.png",
  "Tongits Go": "https://thrvex.site/providers/jili/india-poker-tongits-go.png",
  "Tower": "https://thrvex.site/providers/jili/crash-tower.png",
  "Treasure Quest": "https://thrvex.site/providers/jili/treasure-quest.png",
  "Trial of Phoenix": "https://thrvex.site/providers/jili/trial-of-phoenix.png",
  "TWIN WINS": "https://thrvex.site/providers/jili/twin-wins.png",
  "Ultimate Texas Hold'em": "https://thrvex.site/providers/jili/ultimate-texas-hold-em.png",
  "Video Poker": "https://thrvex.site/providers/jili/video-poker.png",
  "War Of Dragons": "https://thrvex.site/providers/jili/war-of-dragons.png",
  "West Hunter Bingo": "https://thrvex.site/providers/jili/table-west-hunter-bingo.png",
  "Wheel": "https://thrvex.site/providers/jili/crash-wheel.png",
  "Wild Ace": "https://thrvex.site/providers/jili/wild-ace.png",
  "Wild Racer": "https://thrvex.site/providers/jili/wild-racer.png",
  "Win Drop": "https://thrvex.site/providers/jili/table-win-drop.png",
  "Witches Night": "https://thrvex.site/providers/jili/witches-night.png",
  "World Cup": "https://thrvex.site/providers/jili/world-cup.png",
  "XiYangYang": "https://thrvex.site/providers/jili/xiyangyang.png",
  "Zeus": "https://thrvex.site/providers/jili/zeus.png",
};

// Provider-specific name-based image maps
const PROVIDER_NAME_MAPS: Record<string, Record<string, string>> = {
  "jiligaming": JILI_NAME_MAP,
  "jilisweep": JILI_NAME_MAP,
};

function getNameBasedImage(providerName: string, gameName: string): string | null {
  const nameMap = PROVIDER_NAME_MAPS[providerName.toLowerCase()];
  if (!nameMap) return null;
  return nameMap[gameName] || null;
}

async function enrichGamesWithImages(games: any[], providerName: string): Promise<any[]> {
  const imageMap = await fetchImageMap(providerName);
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  return games.map(g => {
    const thrvexImg = imageMap[g.game_uid] || null;
    // Fallback 1: name-based map from thrvex.site/providers
    const nameImg = thrvexImg ? null : getNameBasedImage(providerName, g.game_name);
    // Fallback 2: AI-generated thumbnail in storage
    const storageImg = (thrvexImg || nameImg) ? null : `${supabaseUrl}/storage/v1/object/public/game-thumbnails/${providerName}/${g.game_uid}.png`;
    return { ...g, image: thrvexImg || nameImg || storageImg };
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
