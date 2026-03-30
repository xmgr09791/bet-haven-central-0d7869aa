/**
 * Casino Games & Providers Database
 * Only verified THRVEX providers with real CDN images and correct game IDs
 */

export interface CasinoGame {
  name: string;
  img: string;
  category: string;
  isLive?: boolean;
  isNew?: boolean;
  isHot?: boolean;
  provider: string;
  gameId: string;
}

export interface Provider {
  id: string;
  name: string;
  img: string;
  settingKey: string;
  gameCount?: number;
}

export const categories = [
  { id: "all", label: "All Games", icon: "🎰" },
  { id: "live", label: "Live Casino", icon: "🎥" },
  { id: "card", label: "Card Games", icon: "🃏" },
  { id: "table", label: "Table Games", icon: "🎲" },
  { id: "instant", label: "Instant Win", icon: "⚡" },
  { id: "slots", label: "Slots", icon: "🍒" },
  { id: "crash", label: "Crash", icon: "📈" },
  { id: "fishing", label: "Fishing", icon: "🎣" },
  { id: "arcade", label: "Arcade", icon: "🕹️" },
  { id: "virtual", label: "Virtual", icon: "🖥️" },
];

// THRVEX CDN for game images
const T_MAC88 = "https://thrvex.site/providers/MAC88";
const T_SPRIBE = "https://thrvex.site/providers/spribe";
const T_JILI = "https://thrvex.site/providers/jili";
const T_JDB = "https://thrvex.site/providers/jdb";
const T_CQ9 = "https://thrvex.site/providers/cq9";
const T_PGSOFT = "https://thrvex.site/providers/pgsoft";

// Provider logos from THRVEX CDN
export const providers: Provider[] = [
  { id: "MAC88", name: "MAC88", img: "https://thrvex.site/providers-icon/mac88.png", settingKey: "provider_mac88" },
  { id: "Spribe", name: "Spribe", img: "https://thrvex.site/providers/spribe.svg", settingKey: "provider_spribe" },
  { id: "JILI", name: "JILI", img: "https://thrvex.site/providers/jili.svg", settingKey: "provider_jili" },
  { id: "JDB", name: "JDB", img: "https://thrvex.site/providers/jdb.svg", settingKey: "provider_jdb" },
  { id: "CQ9", name: "CQ9", img: "https://thrvex.site/providers/cq9.svg", settingKey: "provider_cq9" },
  { id: "PGSoft", name: "PG Soft", img: "https://thrvex.site/providers/pgsoft.svg", settingKey: "provider_pgsoft" },
];

// ─── ALL GAMES ────────────────────────────────────────────────────────────
export const ALL_GAMES: CasinoGame[] = [
  // ══════════════════════════════════════════════
  // MAC88 - Indian Live Casino & Instant Games
  // ══════════════════════════════════════════════
  { name: "Dragon Tiger", img: `${T_MAC88}/dragon-tiger.png`, category: "live", isHot: true, provider: "MAC88", gameId: "Dragon Tiger" },
  { name: "Dragon Tiger 2", img: `${T_MAC88}/dragon-tiger-2.png`, category: "live", provider: "MAC88", gameId: "Dragon Tiger 2" },
  { name: "Dragon Tiger Lion", img: `${T_MAC88}/dragon-tiger-lion.png`, category: "live", provider: "MAC88", gameId: "Dragon Tiger Lion" },
  { name: "Baccarat", img: `${T_MAC88}/baccarat.png`, category: "live", isHot: true, provider: "MAC88", gameId: "Baccarat" },
  { name: "32 Cards", img: `${T_MAC88}/32-cards.png`, category: "card", provider: "MAC88", gameId: "32 Cards" },
  { name: "Andar Bahar", img: `${T_MAC88}/andar-bahar.png`, category: "card", isHot: true, provider: "MAC88", gameId: "Andar Bahar" },
  { name: "Sic Bo", img: `${T_MAC88}/sic-bo.png`, category: "table", provider: "MAC88", gameId: "Sic Bo" },
  { name: "Roulette", img: `${T_MAC88}/roulette.png`, category: "table", isHot: true, provider: "MAC88", gameId: "Roulette" },
  { name: "Speed Auto Roulette", img: `${T_MAC88}/speed-auto-roulette.png`, category: "table", provider: "MAC88", gameId: "Speed Auto Roulette" },
  { name: "Poker 20-20", img: `${T_MAC88}/poker-20-20.png`, category: "card", provider: "MAC88", gameId: "Poker 20-20" },
  { name: "Lucky 7", img: `${T_MAC88}/lucky-7.png`, category: "instant", isNew: true, provider: "MAC88", gameId: "Lucky 7" },
  { name: "Hi Lo", img: `${T_MAC88}/hi-lo.png`, category: "instant", provider: "MAC88", gameId: "Hi Lo" },
  { name: "Teenpatti Joker 20-20", img: `${T_MAC88}/teenpatti-joker-20-20.png`, category: "card", isHot: true, provider: "MAC88", gameId: "Teenpatti Joker 20-20" },
  { name: "Teenpatti One Day", img: `${T_MAC88}/teenpatti-one-day.png`, category: "card", provider: "MAC88", gameId: "Teenpatti One Day" },
  { name: "20 20 Teenpatti 2", img: `${T_MAC88}/20-20-teenpatti-2.png`, category: "card", provider: "MAC88", gameId: "20 20 Teenpatti 2" },
  { name: "3 Cards Judgement", img: `${T_MAC88}/3-cards-judgement.png`, category: "card", provider: "MAC88", gameId: "3 Cards Judgement" },
  { name: "Aviator X", img: `${T_MAC88}/aviator-x.png`, category: "crash", isHot: true, provider: "MAC88", gameId: "Aviator X" },
  { name: "Crash X", img: `${T_MAC88}/crash-x.png`, category: "crash", isNew: true, provider: "MAC88", gameId: "Crash X" },
  { name: "Plinko", img: `${T_MAC88}/plinko.png`, category: "instant", isNew: true, provider: "MAC88", gameId: "Plinko" },
  { name: "Mines", img: `${T_MAC88}/mines.png`, category: "instant", isHot: true, provider: "MAC88", gameId: "Mines" },
  { name: "Dice", img: `${T_MAC88}/dice.png`, category: "instant", provider: "MAC88", gameId: "Dice" },
  { name: "Color Game", img: `${T_MAC88}/color-game.png`, category: "instant", provider: "MAC88", gameId: "Color Game" },
  { name: "Coin Flip", img: `${T_MAC88}/coin-flip.png`, category: "instant", provider: "MAC88", gameId: "Coin Flip" },
  { name: "Fortune Wheel", img: `${T_MAC88}/fortune-wheel.png`, category: "instant", provider: "MAC88", gameId: "Fortune Wheel" },
  { name: "Jhandi Munda", img: `${T_MAC88}/jhandi-munda.png`, category: "table", provider: "MAC88", gameId: "Jhandi Munda" },
  { name: "Worli Matka", img: `${T_MAC88}/worli-matka.png`, category: "instant", isHot: true, provider: "MAC88", gameId: "Worli Matka" },
  { name: "WINGO", img: `${T_MAC88}/wingo.png`, category: "instant", provider: "MAC88", gameId: "WINGO" },
  { name: "Casino War", img: `${T_MAC88}/casino-war.png`, category: "card", provider: "MAC88", gameId: "Casino War" },
  { name: "Diamonds", img: `${T_MAC88}/diamonds.png`, category: "instant", provider: "MAC88", gameId: "Diamonds" },
  { name: "Limbo", img: `${T_MAC88}/limbo.png`, category: "crash", provider: "MAC88", gameId: "Limbo" },
  { name: "Rock Paper Scissors", img: `${T_MAC88}/rock-paper-scissors.png`, category: "instant", provider: "MAC88", gameId: "Rock Paper Scissors" },
  { name: "AK47 Teenpatti", img: `${T_MAC88}/ak47-teenpatti.png`, category: "card", isNew: true, provider: "MAC88", gameId: "AK47 Teenpatti" },
  { name: "Pushpa Rani", img: `${T_MAC88}/pushpa-rani.png`, category: "card", provider: "MAC88", gameId: "Pushpa Rani" },
  { name: "Queen Race", img: `${T_MAC88}/queen-race.png`, category: "instant", provider: "MAC88", gameId: "Queen Race" },
  { name: "Race 20", img: `${T_MAC88}/race-20.png`, category: "instant", provider: "MAC88", gameId: "Race 20" },
  { name: "Lankesh", img: `${T_MAC88}/lankesh.png`, category: "card", provider: "MAC88", gameId: "Lankesh" },
  { name: "MAC Excite Lobby", img: `${T_MAC88}/mac-excite-lobby.png`, category: "live", provider: "MAC88", gameId: "MAC Excite Lobby" },
  { name: "X Roulette", img: `${T_MAC88}/x-roulette.png`, category: "table", provider: "MAC88", gameId: "X Roulette" },
  { name: "Turbo Auto Roulette", img: `${T_MAC88}/turbo-auto-roulette.png`, category: "table", provider: "MAC88", gameId: "Turbo Auto Roulette" },
  { name: "VR Dragon Tiger", img: `${T_MAC88}/vr-dragon-tiger.png`, category: "virtual", provider: "MAC88", gameId: "VR Dragon Tiger" },
  { name: "VR Andar Bahar", img: `${T_MAC88}/vr-andar-bahar.png`, category: "virtual", provider: "MAC88", gameId: "VR Andar Bahar" },
  { name: "VR Auto Roulette", img: `${T_MAC88}/vr-auto-roulette.png`, category: "virtual", provider: "MAC88", gameId: "VR Auto Roulette" },
  { name: "VR Lucky 7", img: `${T_MAC88}/vr-lucky-7.png`, category: "virtual", provider: "MAC88", gameId: "VR Lucky 7" },
  { name: "VR 20-20 Teenpatti", img: `${T_MAC88}/vr-20-20-teenpatti.png`, category: "virtual", provider: "MAC88", gameId: "VR 20-20 Teenpatti" },
  { name: "VR 32 Cards", img: `${T_MAC88}/vr-32-cards.png`, category: "virtual", provider: "MAC88", gameId: "VR 32 Cards" },
  { name: "VR Poker", img: `${T_MAC88}/vr-poker.png`, category: "virtual", provider: "MAC88", gameId: "VR Poker" },
  { name: "VR High low", img: `${T_MAC88}/vr-high-low.png`, category: "virtual", provider: "MAC88", gameId: "VR High low" },
  { name: "VR Bollywood Casino", img: `${T_MAC88}/vr-bollywood-casino.png`, category: "virtual", provider: "MAC88", gameId: "VR Bollywood Casino" },
  { name: "Jet XT", img: `${T_MAC88}/jet-xt.png`, category: "crash", provider: "MAC88", gameId: "Jet XT" },
  { name: "Kitex", img: `${T_MAC88}/kitex.png`, category: "crash", provider: "MAC88", gameId: "Kitex" },
  { name: "Sky fall", img: `${T_MAC88}/sky-fall.png`, category: "crash", provider: "MAC88", gameId: "Sky fall" },
  { name: "Twist X", img: `${T_MAC88}/twist-x.png`, category: "crash", provider: "MAC88", gameId: "Twist X" },
  { name: "Chicken Road Cross", img: `${T_MAC88}/chicken-road-cross.png`, category: "instant", provider: "MAC88", gameId: "Chicken Road Cross" },
  { name: "Amar Akbar Anthony", img: `${T_MAC88}/amar-akbar-anthony.png`, category: "card", provider: "MAC88", gameId: "Amar Akbar Anthony" },
  { name: "K3 Lottery 1", img: `${T_MAC88}/k3-lottery-1.png`, category: "instant", provider: "MAC88", gameId: "K3 Lottery 1" },
  { name: "5D Lottery 1", img: `${T_MAC88}/5d-lottery-1.png`, category: "instant", provider: "MAC88", gameId: "5D Lottery 1" },
  { name: "Trade88 BTCUSD", img: `${T_MAC88}/trade88-btcusd.png`, category: "instant", provider: "MAC88", gameId: "Trade88 BTCUSD" },
  { name: "Trade88 GOLD", img: `${T_MAC88}/trade88-gold.png`, category: "instant", provider: "MAC88", gameId: "Trade88 GOLD" },

  // ══════════════════════════════════════════════
  // Spribe - Crash & Instant Games
  // ══════════════════════════════════════════════
  { name: "Aviator", img: `${T_SPRIBE}/aviator.png`, category: "crash", isHot: true, provider: "Spribe", gameId: "Aviator" },
  { name: "Balloon", img: `${T_SPRIBE}/balloon.png`, category: "crash", provider: "Spribe", gameId: "Balloon" },
  { name: "Crystal Fall", img: `${T_SPRIBE}/crystal-fall.png`, category: "instant", isNew: true, provider: "Spribe", gameId: "Crystal Fall" },
  { name: "Dice", img: `${T_SPRIBE}/dice.png`, category: "instant", provider: "Spribe", gameId: "Dice" },
  { name: "Gates of Egypt", img: `${T_SPRIBE}/gates-of-egypt.png`, category: "slots", provider: "Spribe", gameId: "Gates of Egypt" },
  { name: "Goal", img: `${T_SPRIBE}/goal.png`, category: "instant", provider: "Spribe", gameId: "Goal" },
  { name: "Hi Lo", img: `${T_SPRIBE}/hi-lo.png`, category: "instant", provider: "Spribe", gameId: "Hi Lo" },
  { name: "Hotline", img: `${T_SPRIBE}/hotline.png`, category: "instant", provider: "Spribe", gameId: "Hotline" },
  { name: "Keno", img: `${T_SPRIBE}/keno.png`, category: "instant", provider: "Spribe", gameId: "Keno" },
  { name: "Keno 80", img: `${T_SPRIBE}/keno-80.png`, category: "instant", isNew: true, provider: "Spribe", gameId: "Keno 80" },
  { name: "Mines", img: `${T_SPRIBE}/mines.png`, category: "instant", isHot: true, provider: "Spribe", gameId: "Mines" },
  { name: "Mini Roulette", img: `${T_SPRIBE}/mini-roulette.png`, category: "table", provider: "Spribe", gameId: "Mini Roulette" },
  { name: "Neo Vegas", img: `${T_SPRIBE}/neo-vegas.png`, category: "slots", isNew: true, provider: "Spribe", gameId: "Neo Vegas" },
  { name: "Pilot Chicken", img: `${T_SPRIBE}/pilot-chicken.png`, category: "crash", provider: "Spribe", gameId: "Pilot Chicken" },
  { name: "Plinko", img: `${T_SPRIBE}/plinko.png`, category: "instant", isHot: true, provider: "Spribe", gameId: "Plinko" },
  { name: "Trader", img: `${T_SPRIBE}/trader.png`, category: "instant", provider: "Spribe", gameId: "Trader" },

  // ══════════════════════════════════════════════
  // JDB Gaming - Slots, Fishing & Card
  // ══════════════════════════════════════════════
  { name: "Andar Bahar", img: `${T_JDB}/andar-bahar.png`, category: "card", isHot: true, provider: "JDB", gameId: "Andar Bahar" },
  { name: "Aviator Extra Bet", img: `${T_JDB}/aviator-extra-bet.png`, category: "crash", isNew: true, provider: "JDB", gameId: "Aviator Extra Bet" },
  { name: "Banana Saga", img: `${T_JDB}/banana-saga.png`, category: "slots", provider: "JDB", gameId: "Banana Saga" },
  { name: "Big Three Dragons", img: `${T_JDB}/big-three-dragons.png`, category: "slots", isHot: true, provider: "JDB", gameId: "Big Three Dragons" },
  { name: "Billionaire", img: `${T_JDB}/billionaire.png`, category: "slots", provider: "JDB", gameId: "Billionaire" },
  { name: "Birds Party", img: `${T_JDB}/birds-party.png`, category: "slots", provider: "JDB", gameId: "Birds Party" },
  { name: "Blossom Of Wealth", img: `${T_JDB}/blossom-of-wealth.png`, category: "slots", provider: "JDB", gameId: "Blossom Of Wealth" },
  { name: "Book Of Mystery", img: `${T_JDB}/book-of-mystery.png`, category: "slots", isNew: true, provider: "JDB", gameId: "Book Of Mystery" },
  { name: "Boom Fiesta", img: `${T_JDB}/boom-fiesta.png`, category: "slots", provider: "JDB", gameId: "Boom Fiesta" },
  { name: "Cai Shen Fishing", img: `${T_JDB}/cai-shen-fishing.png`, category: "fishing", isHot: true, provider: "JDB", gameId: "Cai Shen Fishing" },
  { name: "Caishen Coming", img: `${T_JDB}/caishen-coming.png`, category: "slots", provider: "JDB", gameId: "Caishen Coming" },
  { name: "Chef Panda", img: `${T_JDB}/chef-panda.png`, category: "slots", provider: "JDB", gameId: "Chef Panda" },
  { name: "Classic Mario", img: `${T_JDB}/classic-mario.png`, category: "slots", isHot: true, provider: "JDB", gameId: "Classic Mario" },
  { name: "Dragon Tiger", img: `${T_JDB}/dragon-tiger.png`, category: "card", isHot: true, provider: "JDB", gameId: "Dragon Tiger" },
  { name: "Fortune Mouse", img: `${T_JDB}/fortune-mouse.png`, category: "slots", isHot: true, provider: "JDB", gameId: "Fortune Mouse" },
  { name: "Golden Dragon", img: `${T_JDB}/golden-dragon.png`, category: "slots", provider: "JDB", gameId: "Golden Dragon" },
  { name: "Lucky Bats", img: `${T_JDB}/lucky-bats.png`, category: "slots", provider: "JDB", gameId: "Lucky Bats" },
  { name: "Money Tree", img: `${T_JDB}/money-tree.png`, category: "slots", provider: "JDB", gameId: "Money Tree" },
  { name: "Open Sesame", img: `${T_JDB}/open-sesame.png`, category: "slots", isNew: true, provider: "JDB", gameId: "Open Sesame" },
  { name: "Treasure Bowl", img: `${T_JDB}/treasure-bowl.png`, category: "slots", provider: "JDB", gameId: "Treasure Bowl" },
  { name: "Triple Monkey", img: `${T_JDB}/triple-monkey.png`, category: "slots", isHot: true, provider: "JDB", gameId: "Triple Monkey" },

  // ══════════════════════════════════════════════
  // JILI Gaming - Slots, Fishing & Card
  // ══════════════════════════════════════════════
  { name: "Super Ace", img: `${T_JILI}/super-ace.png`, category: "slots", isHot: true, provider: "JILI", gameId: "Super Ace" },
  { name: "Fortune Gems", img: `${T_JILI}/fortune-gems.png`, category: "slots", isHot: true, provider: "JILI", gameId: "Fortune Gems" },
  { name: "Fortune Gems 2", img: `${T_JILI}/fortune-gems-2.png`, category: "slots", isNew: true, provider: "JILI", gameId: "Fortune Gems 2" },
  { name: "Fortune Gems 3", img: `${T_JILI}/india-poker-fortune-gems-3.png`, category: "slots", provider: "JILI", gameId: "Fortune Gems 3" },
  { name: "Boxing King", img: `${T_JILI}/boxing-king.png`, category: "slots", isNew: true, provider: "JILI", gameId: "Boxing King" },
  { name: "Money Coming", img: `${T_JILI}/money-coming.png`, category: "slots", provider: "JILI", gameId: "Money Coming" },
  { name: "Crazy777", img: `${T_JILI}/crazy777.png`, category: "slots", isHot: true, provider: "JILI", gameId: "Crazy777" },
  { name: "Golden Empire", img: `${T_JILI}/golden-empire.png`, category: "slots", isHot: true, provider: "JILI", gameId: "Golden Empire" },
  { name: "Charge Buffalo", img: `${T_JILI}/charge-buffalo.png`, category: "slots", provider: "JILI", gameId: "Charge Buffalo" },
  { name: "Jungle King", img: `${T_JILI}/jungle-king.png`, category: "slots", provider: "JILI", gameId: "Jungle King" },
  { name: "Ali Baba", img: `${T_JILI}/ali-baba.png`, category: "slots", provider: "JILI", gameId: "Ali Baba" },
  { name: "Lucky Coming", img: `${T_JILI}/lucky-coming.png`, category: "slots", provider: "JILI", gameId: "Lucky Coming" },
  { name: "All-star Fishing", img: `${T_JILI}/fish-all-star-fishing.png`, category: "fishing", isHot: true, provider: "JILI", gameId: "All-star Fishing" },
  { name: "Mega Fishing", img: `${T_JILI}/fish-mega-fishing.png`, category: "fishing", isNew: true, provider: "JILI", gameId: "Mega Fishing" },
  { name: "Jackpot Fishing", img: `${T_JILI}/fish-jackpot-fishing.png`, category: "fishing", provider: "JILI", gameId: "Jackpot Fishing" },
  { name: "Happy Fishing", img: `${T_JILI}/fish-happy-fishing.png`, category: "fishing", provider: "JILI", gameId: "Happy Fishing" },
  { name: "Dinosaur Tycoon", img: `${T_JILI}/fish-dinosaur-tycoon.png`, category: "fishing", isHot: true, provider: "JILI", gameId: "Dinosaur Tycoon" },
  { name: "Super Ace Deluxe", img: `${T_JILI}/super-ace-deluxe.png`, category: "slots", provider: "JILI", gameId: "Super Ace Deluxe" },
  { name: "Pharaoh Treasure", img: `${T_JILI}/pharaoh-treasure.png`, category: "slots", provider: "JILI", gameId: "Pharaoh Treasure" },
  { name: "Gem Party", img: `${T_JILI}/gem-party.png`, category: "slots", provider: "JILI", gameId: "Gem Party" },
  { name: "Hot Chilli", img: `${T_JILI}/hot-chilli.png`, category: "slots", provider: "JILI", gameId: "Hot Chilli" },
  { name: "Dragon Treasure", img: `${T_JILI}/dragon-treasure.png`, category: "slots", provider: "JILI", gameId: "Dragon Treasure" },
  { name: "Color Game", img: `${T_JILI}/table-color-game.png`, category: "instant", isHot: true, provider: "JILI", gameId: "Color Game" },
  { name: "TeenPatti 20-20", img: `${T_JILI}/india-poker-teenpatti-20-20.png`, category: "card", isHot: true, provider: "JILI", gameId: "TeenPatti 20-20" },
  { name: "Andar Bahar", img: `${T_JILI}/india-poker-andar-bahar.png`, category: "card", isHot: true, provider: "JILI", gameId: "Andar Bahar" },
  { name: "Mines", img: `${T_JILI}/crash-mines.png`, category: "instant", provider: "JILI", gameId: "Mines" },
  { name: "Plinko", img: `${T_JILI}/crash-plinko.png`, category: "instant", provider: "JILI", gameId: "Plinko" },

  // ══════════════════════════════════════════════
  // CQ9 - Slots & Table
  // ══════════════════════════════════════════════
  { name: "777", img: `${T_CQ9}/777.png`, category: "slots", isHot: true, provider: "CQ9", gameId: "777" },
  { name: "888", img: `${T_CQ9}/888.png`, category: "slots", provider: "CQ9", gameId: "888" },
  { name: "5 God Beasts", img: `${T_CQ9}/5-god-beasts.png`, category: "slots", isHot: true, provider: "CQ9", gameId: "5 God Beasts" },
  { name: "168 Lucky Bag", img: `${T_CQ9}/168-lucky-bag.png`, category: "slots", provider: "CQ9", gameId: "168 Lucky Bag" },
  { name: "Apollo", img: `${T_CQ9}/apollo.png`, category: "slots", provider: "CQ9", gameId: "Apollo" },
  { name: "Baseball Fever", img: `${T_CQ9}/baseball-fever.png`, category: "slots", isNew: true, provider: "CQ9", gameId: "Baseball Fever" },
  { name: "5 Boxing", img: `${T_CQ9}/5-boxing.png`, category: "slots", provider: "CQ9", gameId: "5 Boxing" },
  { name: "6 Toros", img: `${T_CQ9}/6-toros.png`, category: "slots", provider: "CQ9", gameId: "6 Toros" },
  { name: "888 Cai Shen", img: `${T_CQ9}/888-cai-shen.png`, category: "slots", provider: "CQ9", gameId: "888 Cai Shen" },
  { name: "Acrobatics", img: `${T_CQ9}/acrobatics.png`, category: "slots", provider: "CQ9", gameId: "Acrobatics" },
  { name: "All Star Team", img: `${T_CQ9}/all-star-team.png`, category: "slots", isHot: true, provider: "CQ9", gameId: "All Star Team" },
  { name: "All Wilds", img: `${T_CQ9}/all-wilds.png`, category: "slots", provider: "CQ9", gameId: "All Wilds" },
  { name: "Apsaras", img: `${T_CQ9}/apsaras.png`, category: "slots", provider: "CQ9", gameId: "Apsaras" },
  { name: "3 2 1Go!", img: `${T_CQ9}/3-2-1go.png`, category: "slots", isNew: true, provider: "CQ9", gameId: "3 2 1Go!" },

  // ══════════════════════════════════════════════
  // PG Soft - Slots
  // ══════════════════════════════════════════════
  { name: "Fortune Tiger", img: `${T_PGSOFT}/fortune-tiger.png`, category: "slots", isHot: true, provider: "PGSoft", gameId: "Fortune Tiger" },
  { name: "Mahjong Ways", img: `${T_PGSOFT}/mahjong-ways.png`, category: "slots", isHot: true, provider: "PGSoft", gameId: "Mahjong Ways" },
  { name: "Fortune Ox", img: `${T_PGSOFT}/fortune-ox.png`, category: "slots", isNew: true, provider: "PGSoft", gameId: "Fortune Ox" },
  { name: "Mahjong Ways 2", img: `${T_PGSOFT}/mahjong-ways-2.png`, category: "slots", isHot: true, provider: "PGSoft", gameId: "Mahjong Ways 2" },
  { name: "Lucky Neko", img: `${T_PGSOFT}/lucky-neko.png`, category: "slots", provider: "PGSoft", gameId: "Lucky Neko" },
  { name: "Treasures of Aztec", img: `${T_PGSOFT}/treasures-of-aztec.png`, category: "slots", provider: "PGSoft", gameId: "Treasures of Aztec" },
  { name: "Wild Bandito", img: `${T_PGSOFT}/wild-bandito.png`, category: "slots", isNew: true, provider: "PGSoft", gameId: "Wild Bandito" },
  { name: "Ganesha Gold", img: `${T_PGSOFT}/ganesha-gold.png`, category: "slots", isHot: true, provider: "PGSoft", gameId: "Ganesha Gold" },
  { name: "Caishen Wins", img: `${T_PGSOFT}/caishen-wins.png`, category: "slots", provider: "PGSoft", gameId: "Caishen Wins" },
  { name: "Double Fortune", img: `${T_PGSOFT}/double-fortune.png`, category: "slots", provider: "PGSoft", gameId: "Double Fortune" },
  { name: "Fortune Rabbit", img: `${T_PGSOFT}/fortune-rabbit.png`, category: "slots", isNew: true, provider: "PGSoft", gameId: "Fortune Rabbit" },
  { name: "Ganesha Fortune", img: `${T_PGSOFT}/ganesha-fortune.png`, category: "slots", provider: "PGSoft", gameId: "Ganesha Fortune" },
  { name: "Fortune Mouse", img: `${T_PGSOFT}/fortune-mouse.png`, category: "slots", provider: "PGSoft", gameId: "Fortune Mouse" },
  { name: "Dragon Hatch", img: `${T_PGSOFT}/dragon-hatch.png`, category: "slots", provider: "PGSoft", gameId: "Dragon Hatch" },
  { name: "Butterfly Blossom", img: `${T_PGSOFT}/butterfly-blossom.png`, category: "slots", provider: "PGSoft", gameId: "Butterfly Blossom" },
];
