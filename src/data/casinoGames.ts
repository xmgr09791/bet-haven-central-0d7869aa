/**
 * Complete Casino Games & Providers Database
 * All games from betapi.space integration
 * Image URLs from betapi.space CDN + local fallbacks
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
const THRVEX_MAC88 = "https://thrvex.site/providers/MAC88";
const THRVEX_SPRIBE = "https://thrvex.site/providers/spribe";
const THRVEX_JILI = "https://thrvex.site/providers/jili";
const THRVEX_JDB = "https://thrvex.site/providers/jdb";
const THRVEX_CQ9 = "https://thrvex.site/providers/cq9";
const THRVEX_PGSOFT = "https://thrvex.site/providers/pgsoft";

export const providers: Provider[] = [
  // Original providers
  { id: "MAC88", name: "MAC88", img: "/images/providers/provider1.webp", settingKey: "provider_mac88" },
  { id: "Ezugi", name: "Ezugi", img: "/images/providers/provider2.webp", settingKey: "provider_ezugi" },
  { id: "Evolution", name: "Evolution", img: "/images/providers/provider3.webp", settingKey: "provider_evolution" },
  // BetAPI providers
  { id: "Spribe", name: "Spribe", img: "/images/providers/provider4.webp", settingKey: "provider_spribe" },
  { id: "JILI", name: "JILI", img: "/images/providers/provider5.webp", settingKey: "provider_jili" },
  { id: "JDB", name: "JDB", img: "/images/providers/provider6.webp", settingKey: "provider_jdb" },
  { id: "CQ9", name: "CQ9", img: "/images/providers/provider7.webp", settingKey: "provider_cq9" },
  { id: "Sexy", name: "Sexy Gaming", img: "/images/providers/provider8.webp", settingKey: "provider_sexy" },
  { id: "INOUT", name: "INOUT", img: "/images/providers/provider9.webp", settingKey: "provider_inout" },
  { id: "Ninesgame", name: "Ninesgame", img: "/images/providers/provider10.webp", settingKey: "provider_ninesgame" },
  { id: "Turbo", name: "Turbo Games", img: "/images/providers/provider1.webp", settingKey: "provider_turbo" },
  { id: "SmartSoft", name: "SmartSoft", img: "/images/providers/provider2.webp", settingKey: "provider_smartsoft" },
  { id: "Bombay", name: "Bombay Live", img: "/images/providers/provider3.webp", settingKey: "provider_bombay" },
  { id: "Kingmaker", name: "Kingmaker", img: "/images/providers/provider4.webp", settingKey: "provider_kingmaker" },
  { id: "Popok", name: "Popok Gaming", img: "/images/providers/provider5.webp", settingKey: "provider_popok" },
  { id: "PGSoft", name: "PG Soft", img: "/images/providers/provider6.webp", settingKey: "provider_pgsoft" },
  { id: "Pragmatic", name: "Pragmatic Play", img: "/images/providers/provider7.webp", settingKey: "provider_pragmatic" },
  { id: "BetGames", name: "BetGames.TV", img: "/images/providers/provider8.webp", settingKey: "provider_betgames" },
  { id: "SuperNowa", name: "SuperNowa", img: "/images/providers/provider9.webp", settingKey: "provider_supernowa" },
  { id: "RoyalGaming", name: "Royal Gaming", img: "/images/providers/provider10.webp", settingKey: "provider_royalgaming" },
  // Additional providers
  { id: "MicroGaming", name: "Micro Gaming", img: "/images/providers/provider1.webp", settingKey: "provider_microgaming" },
  { id: "NetEnt", name: "NetEnt", img: "/images/providers/provider2.webp", settingKey: "provider_netent" },
  { id: "Playtech", name: "Playtech", img: "/images/providers/provider3.webp", settingKey: "provider_playtech" },
  { id: "RedTiger", name: "Red Tiger", img: "/images/providers/provider4.webp", settingKey: "provider_redtiger" },
  { id: "Hacksaw", name: "Hacksaw Gaming", img: "/images/providers/provider5.webp", settingKey: "provider_hacksaw" },
  { id: "NoLimit", name: "NoLimit City", img: "/images/providers/provider6.webp", settingKey: "provider_nolimit" },
  { id: "PlaynGo", name: "Play'n GO", img: "/images/providers/provider7.webp", settingKey: "provider_playngo" },
  { id: "Habanero", name: "Habanero", img: "/images/providers/provider8.webp", settingKey: "provider_habanero" },
  { id: "Evoplay", name: "Evoplay", img: "/images/providers/provider9.webp", settingKey: "provider_evoplay" },
  { id: "BGaming", name: "BGaming", img: "/images/providers/provider10.webp", settingKey: "provider_bgaming" },
  { id: "Wazdan", name: "Wazdan", img: "/images/providers/provider1.webp", settingKey: "provider_wazdan" },
  { id: "Booongo", name: "Booongo", img: "/images/providers/provider2.webp", settingKey: "provider_booongo" },
  { id: "KAGaming", name: "KA Gaming", img: "/images/providers/provider3.webp", settingKey: "provider_kagaming" },
  { id: "AESexy", name: "AE Sexy", img: "/images/providers/provider4.webp", settingKey: "provider_aesexy" },
  { id: "SAGaming", name: "SA Gaming", img: "/images/providers/provider5.webp", settingKey: "provider_sagaming" },
  { id: "WMCasino", name: "WM Casino", img: "/images/providers/provider6.webp", settingKey: "provider_wmcasino" },
  { id: "DreamGaming", name: "Dream Gaming", img: "/images/providers/provider7.webp", settingKey: "provider_dreamgaming" },
  { id: "AllBet", name: "AllBet", img: "/images/providers/provider8.webp", settingKey: "provider_allbet" },
  { id: "BigGaming", name: "Big Gaming", img: "/images/providers/provider9.webp", settingKey: "provider_biggaming" },
  { id: "AsiaGaming", name: "Asia Gaming", img: "/images/providers/provider10.webp", settingKey: "provider_asiagaming" },
  { id: "PPGaming", name: "PP Gaming", img: "/images/providers/provider1.webp", settingKey: "provider_ppgaming" },
  { id: "RTGaming", name: "RT Gaming", img: "/images/providers/provider2.webp", settingKey: "provider_rtgaming" },
  { id: "YGG", name: "Yggdrasil", img: "/images/providers/provider3.webp", settingKey: "provider_ygg" },
  { id: "Thunderkick", name: "Thunderkick", img: "/images/providers/provider4.webp", settingKey: "provider_thunderkick" },
  { id: "ELK", name: "ELK Studios", img: "/images/providers/provider5.webp", settingKey: "provider_elk" },
  { id: "Relax", name: "Relax Gaming", img: "/images/providers/provider6.webp", settingKey: "provider_relax" },
  { id: "Endorphina", name: "Endorphina", img: "/images/providers/provider7.webp", settingKey: "provider_endorphina" },
  { id: "TomHorn", name: "Tom Horn", img: "/images/providers/provider8.webp", settingKey: "provider_tomhorn" },
  { id: "Spinomenal", name: "Spinomenal", img: "/images/providers/provider9.webp", settingKey: "provider_spinomenal" },
  { id: "Platipus", name: "Platipus Gaming", img: "/images/providers/provider10.webp", settingKey: "provider_platipus" },
  { id: "GameArt", name: "GameArt", img: "/images/providers/provider1.webp", settingKey: "provider_gameart" },
  { id: "OneTouch", name: "OneTouch", img: "/images/providers/provider2.webp", settingKey: "provider_onetouch" },
  { id: "Fugaso", name: "Fugaso", img: "/images/providers/provider3.webp", settingKey: "provider_fugaso" },
  { id: "Belatra", name: "Belatra", img: "/images/providers/provider4.webp", settingKey: "provider_belatra" },
  { id: "AvatarUX", name: "AvatarUX", img: "/images/providers/provider5.webp", settingKey: "provider_avatarux" },
  { id: "Kalamba", name: "Kalamba Games", img: "/images/providers/provider6.webp", settingKey: "provider_kalamba" },
  { id: "Fantasma", name: "Fantasma Games", img: "/images/providers/provider7.webp", settingKey: "provider_fantasma" },
  { id: "PushGaming", name: "Push Gaming", img: "/images/providers/provider8.webp", settingKey: "provider_pushgaming" },
  { id: "Mascot", name: "Mascot Gaming", img: "/images/providers/provider9.webp", settingKey: "provider_mascot" },
  { id: "TrueFlip", name: "True Flip", img: "/images/providers/provider10.webp", settingKey: "provider_trueflip" },
  { id: "BigTimeGaming", name: "Big Time Gaming", img: "/images/providers/provider1.webp", settingKey: "provider_bigtimegaming" },
  { id: "Blueprint", name: "Blueprint Gaming", img: "/images/providers/provider2.webp", settingKey: "provider_blueprint" },
  { id: "IronDog", name: "Iron Dog Studio", img: "/images/providers/provider3.webp", settingKey: "provider_irondog" },
  { id: "Leap", name: "Leap Gaming", img: "/images/providers/provider4.webp", settingKey: "provider_leap" },
  { id: "Felix", name: "Felix Gaming", img: "/images/providers/provider5.webp", settingKey: "provider_felix" },
  { id: "Tada", name: "Tada Gaming", img: "/images/providers/provider6.webp", settingKey: "provider_tada" },
  { id: "MPlay", name: "MPlay", img: "/images/providers/provider7.webp", settingKey: "provider_mplay" },
  { id: "FaChai", name: "FaChai", img: "/images/providers/provider8.webp", settingKey: "provider_fachai" },
  { id: "YesBingo", name: "Yes Bingo", img: "/images/providers/provider9.webp", settingKey: "provider_yesbingo" },
  { id: "Rich88", name: "Rich88", img: "/images/providers/provider10.webp", settingKey: "provider_rich88" },
  { id: "Dragoon", name: "Dragoon Soft", img: "/images/providers/provider1.webp", settingKey: "provider_dragoon" },
  { id: "Askmebet", name: "Askmebet", img: "/images/providers/provider2.webp", settingKey: "provider_askmebet" },
  { id: "Woohoo", name: "Woohoo Games", img: "/images/providers/provider3.webp", settingKey: "provider_woohoo" },
  { id: "SBO", name: "SBO", img: "/images/providers/provider4.webp", settingKey: "provider_sbo" },
  { id: "CMD", name: "CMD368", img: "/images/providers/provider5.webp", settingKey: "provider_cmd" },
  { id: "IBCBet", name: "IBC Bet", img: "/images/providers/provider6.webp", settingKey: "provider_ibcbet" },
  { id: "UG", name: "UG Sports", img: "/images/providers/provider7.webp", settingKey: "provider_ug" },
  { id: "BTi", name: "BTi Sports", img: "/images/providers/provider8.webp", settingKey: "provider_bti" },
  { id: "TFGaming", name: "TF Gaming", img: "/images/providers/provider9.webp", settingKey: "provider_tfgaming" },
  { id: "Pinnacle", name: "Pinnacle", img: "/images/providers/provider10.webp", settingKey: "provider_pinnacle" },
  { id: "SSports", name: "S Sports", img: "/images/providers/provider1.webp", settingKey: "provider_ssports" },
  { id: "WorldMatch", name: "World Match", img: "/images/providers/provider2.webp", settingKey: "provider_worldmatch" },
  { id: "VivoGaming", name: "Vivo Gaming", img: "/images/providers/provider3.webp", settingKey: "provider_vivogaming" },
  { id: "BetSoft", name: "BetSoft", img: "/images/providers/provider4.webp", settingKey: "provider_betsoft" },
  { id: "Gamomat", name: "Gamomat", img: "/images/providers/provider5.webp", settingKey: "provider_gamomat" },
  { id: "Amatic", name: "Amatic", img: "/images/providers/provider6.webp", settingKey: "provider_amatic" },
  { id: "MrSlotty", name: "MrSlotty", img: "/images/providers/provider7.webp", settingKey: "provider_mrslotty" },
  { id: "ZeusPlay", name: "ZeusPlay", img: "/images/providers/provider8.webp", settingKey: "provider_zeusplay" },
  { id: "Nucleus", name: "Nucleus Gaming", img: "/images/providers/provider9.webp", settingKey: "provider_nucleus" },
  { id: "Apollo", name: "Apollo Games", img: "/images/providers/provider10.webp", settingKey: "provider_apollo" },
  { id: "August", name: "August Gaming", img: "/images/providers/provider1.webp", settingKey: "provider_august" },
  { id: "Chameleon", name: "Chameleon", img: "/images/providers/provider2.webp", settingKey: "provider_chameleon" },
  { id: "Concept", name: "Concept Gaming", img: "/images/providers/provider3.webp", settingKey: "provider_concept" },
  { id: "Igrosoft", name: "Igrosoft", img: "/images/providers/provider4.webp", settingKey: "provider_igrosoft" },
  { id: "CT", name: "CT Gaming", img: "/images/providers/provider5.webp", settingKey: "provider_ct" },
  { id: "DLV", name: "DLV", img: "/images/providers/provider6.webp", settingKey: "provider_dlv" },
  { id: "FBM", name: "FBM", img: "/images/providers/provider7.webp", settingKey: "provider_fbm" },
  { id: "GoldenRace", name: "Golden Race", img: "/images/providers/provider8.webp", settingKey: "provider_goldenrace" },
  { id: "Kiron", name: "Kiron Interactive", img: "/images/providers/provider9.webp", settingKey: "provider_kiron" },
  { id: "LiveSolutions", name: "Live Solutions", img: "/images/providers/provider10.webp", settingKey: "provider_livesolutions" },
  { id: "LuckyStreak", name: "Lucky Streak", img: "/images/providers/provider1.webp", settingKey: "provider_luckystreak" },
  { id: "MediaLive", name: "MediaLive", img: "/images/providers/provider2.webp", settingKey: "provider_medialive" },
  { id: "NorthernLights", name: "Northern Lights", img: "/images/providers/provider3.webp", settingKey: "provider_northernlights" },
  { id: "Onlyplay", name: "Onlyplay", img: "/images/providers/provider4.webp", settingKey: "provider_onlyplay" },
  { id: "PariPlay", name: "PariPlay", img: "/images/providers/provider5.webp", settingKey: "provider_pariplay" },
  { id: "Playson", name: "Playson", img: "/images/providers/provider6.webp", settingKey: "provider_playson" },
  { id: "Quickspin", name: "Quickspin", img: "/images/providers/provider7.webp", settingKey: "provider_quickspin" },
  { id: "RubyPlay", name: "RubyPlay", img: "/images/providers/provider8.webp", settingKey: "provider_rubyplay" },
  { id: "Slotmill", name: "Slotmill", img: "/images/providers/provider9.webp", settingKey: "provider_slotmill" },
  { id: "Stakelogic", name: "Stakelogic", img: "/images/providers/provider10.webp", settingKey: "provider_stakelogic" },
  { id: "Swintt", name: "Swintt", img: "/images/providers/provider1.webp", settingKey: "provider_swintt" },
  { id: "TrueLab", name: "TrueLab", img: "/images/providers/provider2.webp", settingKey: "provider_truelab" },
  { id: "Vela", name: "Vela Gaming", img: "/images/providers/provider3.webp", settingKey: "provider_vela" },
  { id: "Vivid", name: "Vivid Games", img: "/images/providers/provider4.webp", settingKey: "provider_vivid" },
  { id: "Genii", name: "Genii", img: "/images/providers/provider5.webp", settingKey: "provider_genii" },
  { id: "SkyWind", name: "SkyWind", img: "/images/providers/provider6.webp", settingKey: "provider_skywind" },
  { id: "PlayPearls", name: "PlayPearls", img: "/images/providers/provider7.webp", settingKey: "provider_playpearls" },
  { id: "Winfinity", name: "Winfinity", img: "/images/providers/provider8.webp", settingKey: "provider_winfinity" },
  { id: "TVBet", name: "TVBet", img: "/images/providers/provider9.webp", settingKey: "provider_tvbet" },
  { id: "XPG", name: "XPG", img: "/images/providers/provider10.webp", settingKey: "provider_xpg" },
  { id: "Absolute", name: "Absolute Live", img: "/images/providers/provider1.webp", settingKey: "provider_absolute" },
  { id: "AtmosGaming", name: "Atmos Gaming", img: "/images/providers/provider2.webp", settingKey: "provider_atmosgaming" },
  { id: "BallyWulf", name: "Bally Wulff", img: "/images/providers/provider3.webp", settingKey: "provider_ballywulf" },
  { id: "BBGames", name: "BB Games", img: "/images/providers/provider4.webp", settingKey: "provider_bbgames" },
  { id: "CasinoTechnology", name: "Casino Technology", img: "/images/providers/provider5.webp", settingKey: "provider_casinotechnology" },
  { id: "Eurasian", name: "Eurasian", img: "/images/providers/provider6.webp", settingKey: "provider_eurasian" },
  { id: "Fazi", name: "Fazi", img: "/images/providers/provider7.webp", settingKey: "provider_fazi" },
  { id: "Givme", name: "Givme Games", img: "/images/providers/provider8.webp", settingKey: "provider_givme" },
  { id: "HoGaming", name: "Ho Gaming", img: "/images/providers/provider9.webp", settingKey: "provider_hogaming" },
  { id: "InBet", name: "InBet Games", img: "/images/providers/provider10.webp", settingKey: "provider_inbet" },
  { id: "LottoInstant", name: "Lotto Instant Win", img: "/images/providers/provider1.webp", settingKey: "provider_lottoinstant" },
  { id: "MancalaGaming", name: "Mancala Gaming", img: "/images/providers/provider2.webp", settingKey: "provider_mancala" },
  { id: "MGA", name: "MGA", img: "/images/providers/provider3.webp", settingKey: "provider_mga" },
  { id: "MrCat", name: "Mr Cat Casino", img: "/images/providers/provider4.webp", settingKey: "provider_mrcat" },
  { id: "NetGame", name: "NetGame", img: "/images/providers/provider5.webp", settingKey: "provider_netgame" },
  { id: "Oryx", name: "Oryx Gaming", img: "/images/providers/provider6.webp", settingKey: "provider_oryx" },
  { id: "Revolver", name: "Revolver Gaming", img: "/images/providers/provider7.webp", settingKey: "provider_revolver" },
  { id: "Skyrace", name: "Skyrace", img: "/images/providers/provider8.webp", settingKey: "provider_skyrace" },
  { id: "Tangente", name: "Tangente", img: "/images/providers/provider9.webp", settingKey: "provider_tangente" },
  { id: "TripleCherry", name: "Triple Cherry", img: "/images/providers/provider10.webp", settingKey: "provider_triplecherry" },
  { id: "ZillionGames", name: "Zillion Games", img: "/images/providers/provider1.webp", settingKey: "provider_zilliongames" },
  { id: "HollywoodTV", name: "HollywoodTV", img: "/images/providers/provider2.webp", settingKey: "provider_hollywoodtv" },
  { id: "Atmosfera", name: "Atmosfera", img: "/images/providers/provider3.webp", settingKey: "provider_atmosfera" },
  { id: "RSG", name: "RSG", img: "/images/providers/provider4.webp", settingKey: "provider_rsg" },
  { id: "CreedroomZ", name: "CreedroomZ", img: "/images/providers/provider5.webp", settingKey: "provider_creedroomz" },
  { id: "Elbet", name: "Elbet", img: "/images/providers/provider6.webp", settingKey: "provider_elbet" },
  { id: "EGT", name: "EGT", img: "/images/providers/provider7.webp", settingKey: "provider_egt" },
  { id: "7Mojos", name: "7 Mojos", img: "/images/providers/provider8.webp", settingKey: "provider_7mojos" },
  { id: "Upgaming", name: "Upgaming", img: "/images/providers/provider9.webp", settingKey: "provider_upgaming" },
  { id: "N2Live", name: "N2 Live", img: "/images/providers/provider10.webp", settingKey: "provider_n2live" },
  { id: "Caleta", name: "Caleta Gaming", img: "/images/providers/provider1.webp", settingKey: "provider_caleta" },
  { id: "GoldenHero", name: "Golden Hero", img: "/images/providers/provider2.webp", settingKey: "provider_goldenhero" },
  { id: "1X2Gaming", name: "1X2 Gaming", img: "/images/providers/provider3.webp", settingKey: "provider_1x2gaming" },
  { id: "3Oaks", name: "3 Oaks Gaming", img: "/images/providers/provider4.webp", settingKey: "provider_3oaks" },
  { id: "EvoplayE", name: "Evoplay Ent.", img: "/images/providers/provider5.webp", settingKey: "provider_evoplaye" },
  { id: "SoftSwiss", name: "SoftSwiss", img: "/images/providers/provider6.webp", settingKey: "provider_softswiss" },
  { id: "PragmaticLive", name: "Pragmatic Live", img: "/images/providers/provider7.webp", settingKey: "provider_pragmaticlive" },
  { id: "XproGaming", name: "XproGaming", img: "/images/providers/provider8.webp", settingKey: "provider_xprogaming" },
  { id: "BetConstruct", name: "BetConstruct", img: "/images/providers/provider9.webp", settingKey: "provider_betconstruct" },
  { id: "WireGames", name: "Wire Games", img: "/images/providers/provider10.webp", settingKey: "provider_wiregames" },
  { id: "ArrowEdge", name: "Arrow's Edge", img: "/images/providers/provider1.webp", settingKey: "provider_arrowedge" },
  { id: "Booming", name: "Booming Games", img: "/images/providers/provider2.webp", settingKey: "provider_booming" },
  { id: "Mplay2", name: "Mplay Games", img: "/images/providers/provider3.webp", settingKey: "provider_mplay2" },
  { id: "GoldenRock", name: "Golden Rock", img: "/images/providers/provider4.webp", settingKey: "provider_goldenrock" },
  { id: "Ezugi2", name: "Ezugi Live", img: "/images/providers/provider5.webp", settingKey: "provider_ezugi2" },
  { id: "LionLine", name: "LionLine", img: "/images/providers/provider6.webp", settingKey: "provider_lionline" },
  { id: "ReelNRG", name: "ReelNRG", img: "/images/providers/provider7.webp", settingKey: "provider_reelnrg" },
  { id: "DragonGaming", name: "Dragon Gaming", img: "/images/providers/provider8.webp", settingKey: "provider_dragongaming" },
  { id: "SlotsIO", name: "Slots.io", img: "/images/providers/provider9.webp", settingKey: "provider_slotsio" },
  { id: "BitStarz", name: "BitStarz Originals", img: "/images/providers/provider10.webp", settingKey: "provider_bitstarz" },
];

// ─── ALL GAMES ────────────────────────────────────────────────────────────
export const ALL_GAMES: CasinoGame[] = [
  // ══════════════════════════════════════════════
  // MAC88 - Indian Live Casino
  // ══════════════════════════════════════════════
  { name: "Dragon Tiger", img: `${THRVEX_MAC88}/dragon-tiger.png`, category: "live", isHot: true, provider: "MAC88", gameId: "Dragon Tiger" },
  { name: "Dragon Tiger 2", img: `${THRVEX_MAC88}/dragon-tiger-2.png`, category: "live", provider: "MAC88", gameId: "Dragon Tiger 2" },
  { name: "Dragon Tiger Lion", img: `${THRVEX_MAC88}/dragon-tiger-lion.png`, category: "live", provider: "MAC88", gameId: "Dragon Tiger Lion" },
  { name: "Baccarat", img: `${THRVEX_MAC88}/baccarat.png`, category: "live", isHot: true, provider: "MAC88", gameId: "Baccarat" },
  { name: "32 Cards", img: `${THRVEX_MAC88}/32-cards.png`, category: "card", provider: "MAC88", gameId: "32 Cards" },
  { name: "Andar Bahar", img: `${THRVEX_MAC88}/andar-bahar.png`, category: "card", isHot: true, provider: "MAC88", gameId: "Andar Bahar" },
  { name: "Sic Bo", img: `${THRVEX_MAC88}/sic-bo.png`, category: "table", provider: "MAC88", gameId: "Sic Bo" },
  { name: "Roulette", img: `${THRVEX_MAC88}/roulette.png`, category: "table", isHot: true, provider: "MAC88", gameId: "Roulette" },
  { name: "Speed Auto Roulette", img: `${THRVEX_MAC88}/speed-auto-roulette.png`, category: "table", provider: "MAC88", gameId: "Speed Auto Roulette" },
  { name: "Poker 20-20", img: `${THRVEX_MAC88}/poker-20-20.png`, category: "card", provider: "MAC88", gameId: "Poker 20-20" },
  { name: "Lucky 7", img: `${THRVEX_MAC88}/lucky-7.png`, category: "instant", isNew: true, provider: "MAC88", gameId: "Lucky 7" },
  { name: "Hi Lo", img: `${THRVEX_MAC88}/hi-lo.png`, category: "instant", provider: "MAC88", gameId: "Hi Lo" },
  { name: "Teenpatti Joker 20-20", img: `${THRVEX_MAC88}/teenpatti-joker-20-20.png`, category: "card", isHot: true, provider: "MAC88", gameId: "Teenpatti Joker 20-20" },
  { name: "Teenpatti One Day", img: `${THRVEX_MAC88}/teenpatti-one-day.png`, category: "card", provider: "MAC88", gameId: "Teenpatti One Day" },
  { name: "20 20 Teenpatti 2", img: `${THRVEX_MAC88}/20-20-teenpatti-2.png`, category: "card", provider: "MAC88", gameId: "20 20 Teenpatti 2" },
  { name: "3 Cards Judgement", img: `${THRVEX_MAC88}/3-cards-judgement.png`, category: "card", provider: "MAC88", gameId: "3 Cards Judgement" },
  { name: "Aviator X", img: `${THRVEX_MAC88}/aviator-x.png`, category: "crash", isHot: true, provider: "MAC88", gameId: "Aviator X" },
  { name: "Crash X", img: `${THRVEX_MAC88}/crash-x.png`, category: "crash", isNew: true, provider: "MAC88", gameId: "Crash X" },
  { name: "Plinko", img: `${THRVEX_MAC88}/plinko.png`, category: "instant", isNew: true, provider: "MAC88", gameId: "Plinko" },
  { name: "Mines", img: `${THRVEX_MAC88}/mines.png`, category: "instant", isHot: true, provider: "MAC88", gameId: "Mines" },
  { name: "Dice", img: `${THRVEX_MAC88}/dice.png`, category: "instant", provider: "MAC88", gameId: "Dice" },
  { name: "Color Game", img: `${THRVEX_MAC88}/color-game.png`, category: "instant", provider: "MAC88", gameId: "Color Game" },
  { name: "Coin Flip", img: `${THRVEX_MAC88}/coin-flip.png`, category: "instant", provider: "MAC88", gameId: "Coin Flip" },
  { name: "Fortune Wheel", img: `${THRVEX_MAC88}/fortune-wheel.png`, category: "instant", provider: "MAC88", gameId: "Fortune Wheel" },
  { name: "Jhandi Munda", img: `${THRVEX_MAC88}/jhandi-munda.png`, category: "table", provider: "MAC88", gameId: "Jhandi Munda" },
  { name: "Worli Matka", img: `${THRVEX_MAC88}/worli-matka.png`, category: "instant", isHot: true, provider: "MAC88", gameId: "Worli Matka" },
  { name: "WINGO", img: `${THRVEX_MAC88}/wingo.png`, category: "instant", provider: "MAC88", gameId: "WINGO" },
  { name: "Casino War", img: `${THRVEX_MAC88}/casino-war.png`, category: "card", provider: "MAC88", gameId: "Casino War" },
  { name: "Diamonds", img: `${THRVEX_MAC88}/diamonds.png`, category: "instant", provider: "MAC88", gameId: "Diamonds" },
  { name: "Limbo", img: `${THRVEX_MAC88}/limbo.png`, category: "crash", provider: "MAC88", gameId: "Limbo" },
  { name: "Rock Paper Scissors", img: `${THRVEX_MAC88}/rock-paper-scissors.png`, category: "instant", provider: "MAC88", gameId: "Rock Paper Scissors" },
  { name: "AK47 Teenpatti", img: `${THRVEX_MAC88}/ak47-teenpatti.png`, category: "card", isNew: true, provider: "MAC88", gameId: "AK47 Teenpatti" },
  { name: "Pushpa Rani", img: `${THRVEX_MAC88}/pushpa-rani.png`, category: "card", provider: "MAC88", gameId: "Pushpa Rani" },
  { name: "Queen Race", img: `${THRVEX_MAC88}/queen-race.png`, category: "instant", provider: "MAC88", gameId: "Queen Race" },
  { name: "Race 20", img: `${THRVEX_MAC88}/race-20.png`, category: "instant", provider: "MAC88", gameId: "Race 20" },
  { name: "Lankesh", img: `${THRVEX_MAC88}/lankesh.png`, category: "card", provider: "MAC88", gameId: "Lankesh" },
  { name: "MAC Excite Lobby", img: `${THRVEX_MAC88}/mac-excite-lobby.png`, category: "live", provider: "MAC88", gameId: "MAC Excite Lobby" },
  { name: "X Roulette", img: `${THRVEX_MAC88}/x-roulette.png`, category: "table", provider: "MAC88", gameId: "X Roulette" },
  { name: "Turbo Auto Roulette", img: `${THRVEX_MAC88}/turbo-auto-roulette.png`, category: "table", provider: "MAC88", gameId: "Turbo Auto Roulette" },
  { name: "VR Dragon Tiger", img: `${THRVEX_MAC88}/vr-dragon-tiger.png`, category: "virtual", provider: "MAC88", gameId: "VR Dragon Tiger" },
  { name: "VR Andar Bahar", img: `${THRVEX_MAC88}/vr-andar-bahar.png`, category: "virtual", provider: "MAC88", gameId: "VR Andar Bahar" },
  { name: "VR Auto Roulette", img: `${THRVEX_MAC88}/vr-auto-roulette.png`, category: "virtual", provider: "MAC88", gameId: "VR Auto Roulette" },
  { name: "VR Lucky 7", img: `${THRVEX_MAC88}/vr-lucky-7.png`, category: "virtual", provider: "MAC88", gameId: "VR Lucky 7" },
  { name: "VR 20-20 Teenpatti", img: `${THRVEX_MAC88}/vr-20-20-teenpatti.png`, category: "virtual", provider: "MAC88", gameId: "VR 20-20 Teenpatti" },
  { name: "VR 32 Cards", img: `${THRVEX_MAC88}/vr-32-cards.png`, category: "virtual", provider: "MAC88", gameId: "VR 32 Cards" },
  { name: "VR Poker", img: `${THRVEX_MAC88}/vr-poker.png`, category: "virtual", provider: "MAC88", gameId: "VR Poker" },
  { name: "VR High low", img: `${THRVEX_MAC88}/vr-high-low.png`, category: "virtual", provider: "MAC88", gameId: "VR High low" },
  { name: "VR Bollywood Casino", img: `${THRVEX_MAC88}/vr-bollywood-casino.png`, category: "virtual", provider: "MAC88", gameId: "VR Bollywood Casino" },
  { name: "Jet XT", img: `${THRVEX_MAC88}/jet-xt.png`, category: "crash", provider: "MAC88", gameId: "Jet XT" },
  { name: "Kitex", img: `${THRVEX_MAC88}/kitex.png`, category: "crash", provider: "MAC88", gameId: "Kitex" },
  { name: "Sky fall", img: `${THRVEX_MAC88}/sky-fall.png`, category: "crash", provider: "MAC88", gameId: "Sky fall" },
  { name: "Twist X", img: `${THRVEX_MAC88}/twist-x.png`, category: "crash", provider: "MAC88", gameId: "Twist X" },
  { name: "Chicken Road Cross", img: `${THRVEX_MAC88}/chicken-road-cross.png`, category: "instant", provider: "MAC88", gameId: "Chicken Road Cross" },
  { name: "Amar Akbar Anthony", img: `${THRVEX_MAC88}/amar-akbar-anthony.png`, category: "card", provider: "MAC88", gameId: "Amar Akbar Anthony" },
  { name: "K3 Lottery 1", img: `${THRVEX_MAC88}/k3-lottery-1.png`, category: "instant", provider: "MAC88", gameId: "K3 Lottery 1" },
  { name: "5D Lottery 1", img: `${THRVEX_MAC88}/5d-lottery-1.png`, category: "instant", provider: "MAC88", gameId: "5D Lottery 1" },
  { name: "Trade88 BTCUSD", img: `${THRVEX_MAC88}/trade88-btcusd.png`, category: "instant", provider: "MAC88", gameId: "Trade88 BTCUSD" },
  { name: "Trade88 GOLD", img: `${THRVEX_MAC88}/trade88-gold.png`, category: "instant", provider: "MAC88", gameId: "Trade88 GOLD" },

  // ══════════════════════════════════════════════
  // Spribe - Crash & Instant Games
  // ══════════════════════════════════════════════
  { name: "Aviator", img: `${CDN}/800_20250210113151122.png`, category: "crash", isHot: true, provider: "Spribe", gameId: "800" },
  { name: "Aviator 1Min", img: `${CDN}/102_20250210111705541.png`, category: "crash", provider: "Spribe", gameId: "102" },
  { name: "Aviator X", img: `${CDN}/105_20250210113618898.png`, category: "crash", isNew: true, provider: "Spribe", gameId: "105" },
  { name: "Aviator Pro", img: `${CDN}/103_20250210111953841.png`, category: "crash", provider: "Spribe", gameId: "103" },
  { name: "Aviator Classic", img: `${CDN}/100.png`, category: "crash", provider: "Spribe", gameId: "100" },
  { name: "Aviator Lite", img: `${CDN}/101_20250210111652965.png`, category: "crash", provider: "Spribe", gameId: "101" },
  { name: "Aviator Gold", img: `${CDN}/106.png`, category: "crash", provider: "Spribe", gameId: "106" },
  { name: "Aviator Max", img: `${CDN}/107.png`, category: "crash", isNew: true, provider: "Spribe", gameId: "107" },
  { name: "Aviator Turbo", img: `${CDN}/104_20250210111939890.png`, category: "crash", provider: "Spribe", gameId: "104" },
  { name: "Mines", img: "/images/casino/32cards.webp", category: "instant", isHot: true, provider: "Spribe", gameId: "mines" },
  { name: "Plinko", img: "/images/casino/high-low.webp", category: "instant", isNew: true, provider: "Spribe", gameId: "plinko" },
  { name: "Dice", img: "/images/casino/sicbo.webp", category: "instant", provider: "Spribe", gameId: "dice" },
  { name: "Goal", img: "/images/casino/super-over.webp", category: "instant", provider: "Spribe", gameId: "goal" },
  { name: "Hilo", img: "/images/casino/high-low.webp", category: "instant", provider: "Spribe", gameId: "spribe_hilo" },
  { name: "Keno", img: "/images/casino/sicbo.webp", category: "instant", provider: "Spribe", gameId: "spribe_keno" },
  { name: "Mini Roulette", img: "/images/casino/roulette.webp", category: "table", provider: "Spribe", gameId: "spribe_mini_roulette" },
  { name: "Hotline", img: "/images/casino/lucky7.webp", category: "instant", provider: "Spribe", gameId: "spribe_hotline" },
  { name: "Turbo Dice", img: "/images/casino/sicbo.webp", category: "instant", provider: "Spribe", gameId: "spribe_turbo_dice" },

  // ══════════════════════════════════════════════
  // JDB - Card, Slots, Fishing & Arcade
  // ══════════════════════════════════════════════
  { name: "Dragon Tiger", img: `${BETAPI_IMG}/18026.png`, category: "card", isHot: true, provider: "JDB", gameId: "18026" },
  { name: "Teen Patti 20-20", img: `${BETAPI_IMG}/18030.png`, category: "card", isHot: true, provider: "JDB", gameId: "18030" },
  { name: "Andar Bahar", img: `${BETAPI_IMG}/18031.png`, category: "card", isHot: true, provider: "JDB", gameId: "18031" },
  { name: "Rummy", img: `${BETAPI_IMG}/18032.png`, category: "card", provider: "JDB", gameId: "18032" },
  { name: "Aloha Fruit Punch", img: `${BETAPI_IMG}/140001.png`, category: "slots", provider: "JDB", gameId: "140001" },
  { name: "777 Blazing Hold & Win", img: `${BETAPI_IMG}/140002.png`, category: "slots", isNew: true, provider: "JDB", gameId: "140002" },
  { name: "Golden Mahjong Deluxe", img: `${BETAPI_IMG}/140003.png`, category: "slots", provider: "JDB", gameId: "140003" },
  { name: "Buffalo Rage", img: `${BETAPI_IMG}/140004.png`, category: "slots", isHot: true, provider: "JDB", gameId: "140004" },
  { name: "Haunted Spirit", img: `${BETAPI_IMG}/140005.png`, category: "slots", provider: "JDB", gameId: "140005" },
  { name: "Sugar High", img: `${BETAPI_IMG}/140006.png`, category: "slots", isNew: true, provider: "JDB", gameId: "140006" },
  { name: "Golden Koi Rise", img: `${BETAPI_IMG}/140007.png`, category: "slots", provider: "JDB", gameId: "140007" },
  { name: "Fortune Mouse", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "JDB", gameId: "jdb_fortune_mouse" },
  { name: "Fishing God", img: "/images/casino/super-over.webp", category: "fishing", isHot: true, provider: "JDB", gameId: "jdb_fishing_god" },
  { name: "Lucky Bats", img: "/images/casino/29card.webp", category: "slots", provider: "JDB", gameId: "jdb_lucky_bats" },
  { name: "Treasure Bowl", img: "/images/casino/baccarat.webp", category: "slots", provider: "JDB", gameId: "jdb_treasure_bowl" },
  { name: "Money Tree", img: "/images/casino/teenpatti.webp", category: "slots", provider: "JDB", gameId: "jdb_money_tree" },
  { name: "JDB Baccarat", img: "/images/casino/baccarat.webp", category: "card", provider: "JDB", gameId: "jdb_baccarat" },
  { name: "JDB Sicbo", img: "/images/casino/sicbo.webp", category: "table", provider: "JDB", gameId: "jdb_sicbo" },
  { name: "Fishing War", img: "/images/casino/super-over.webp", category: "fishing", provider: "JDB", gameId: "jdb_fishing_war" },
  { name: "Dragon Fishing", img: "/images/casino/dragon-tiger.webp", category: "fishing", isNew: true, provider: "JDB", gameId: "jdb_dragon_fishing" },
  { name: "Paradise Tiki", img: "/images/casino/poker.webp", category: "slots", provider: "JDB", gameId: "jdb_paradise_tiki" },
  { name: "Lucky Phoenix", img: "/images/casino/lucky7.webp", category: "slots", provider: "JDB", gameId: "jdb_lucky_phoenix" },
  { name: "Gold Rush", img: "/images/casino/32cards.webp", category: "slots", provider: "JDB", gameId: "jdb_gold_rush" },

  // ══════════════════════════════════════════════
  // JILI - Slots, Fishing & Card
  // ══════════════════════════════════════════════
  { name: "Super Ace", img: "/images/casino/poker.webp", category: "slots", isHot: true, provider: "JILI", gameId: "super_ace" },
  { name: "Fortune Gems", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "JILI", gameId: "fortune_gems" },
  { name: "Boxing King", img: "/images/casino/super-over.webp", category: "slots", isNew: true, provider: "JILI", gameId: "boxing_king" },
  { name: "Money Coming", img: "/images/casino/29card.webp", category: "slots", provider: "JILI", gameId: "money_coming" },
  { name: "Crazy 777", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "JILI", gameId: "jili_crazy777" },
  { name: "Golden Empire", img: "/images/casino/baccarat.webp", category: "slots", isHot: true, provider: "JILI", gameId: "jili_golden_empire" },
  { name: "Charge Buffalo", img: "/images/casino/super-over.webp", category: "slots", provider: "JILI", gameId: "jili_charge_buffalo" },
  { name: "Jungle King", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "JILI", gameId: "jili_jungle_king" },
  { name: "Ali Baba", img: "/images/casino/teenpatti.webp", category: "slots", provider: "JILI", gameId: "jili_ali_baba" },
  { name: "Lucky Coming", img: "/images/casino/lucky7.webp", category: "slots", provider: "JILI", gameId: "jili_lucky_coming" },
  { name: "JILI Fishing", img: "/images/casino/super-over.webp", category: "fishing", isHot: true, provider: "JILI", gameId: "jili_fishing" },
  { name: "All Star Fishing", img: "/images/casino/32cards.webp", category: "fishing", provider: "JILI", gameId: "jili_all_star_fishing" },
  { name: "Mega Fishing", img: "/images/casino/poker.webp", category: "fishing", isNew: true, provider: "JILI", gameId: "jili_mega_fishing" },
  { name: "Jackpot Fishing", img: "/images/casino/dragon-tiger.webp", category: "fishing", provider: "JILI", gameId: "jili_jackpot_fishing" },
  { name: "JILI Bingo", img: "/images/casino/sicbo.webp", category: "instant", provider: "JILI", gameId: "jili_bingo" },
  { name: "Fortune Gems 2", img: "/images/casino/lucky7.webp", category: "slots", isNew: true, provider: "JILI", gameId: "jili_fortune_gems2" },
  { name: "Super Ace Plus", img: "/images/casino/poker.webp", category: "slots", provider: "JILI", gameId: "jili_super_ace_plus" },
  { name: "Pharaoh Treasure", img: "/images/casino/baccarat.webp", category: "slots", provider: "JILI", gameId: "jili_pharaoh" },
  { name: "Gem Party", img: "/images/casino/29card.webp", category: "slots", provider: "JILI", gameId: "jili_gem_party" },
  { name: "Hot Chilli", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "JILI", gameId: "jili_hot_chilli" },
  { name: "Fortune Gems 3", img: "/images/casino/lucky7.webp", category: "slots", provider: "JILI", gameId: "jili_fortune_gems3" },
  { name: "Dragon Treasure", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "JILI", gameId: "jili_dragon_treasure" },
  { name: "Matka India", img: "/images/casino/teenpatti.webp", category: "instant", isHot: true, provider: "JILI", gameId: "jili_matka" },
  { name: "JILI Color Game", img: "/images/casino/32cards.webp", category: "instant", provider: "JILI", gameId: "jili_color_game" },
  { name: "Tongits Go", img: "/images/casino/poker.webp", category: "card", provider: "JILI", gameId: "jili_tongits" },

  // ══════════════════════════════════════════════
  // CQ9 - Slots, Fishing & Table
  // ══════════════════════════════════════════════
  { name: "Jump High", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "CQ9", gameId: "cq9_jump_high" },
  { name: "God of Wealth", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "CQ9", gameId: "cq9_god_wealth" },
  { name: "Lucky Bats", img: "/images/casino/29card.webp", category: "slots", provider: "CQ9", gameId: "cq9_lucky_bats" },
  { name: "Good Fortune", img: "/images/casino/teenpatti.webp", category: "slots", provider: "CQ9", gameId: "cq9_good_fortune" },
  { name: "Fire Queen", img: "/images/casino/dragon-tiger.webp", category: "slots", isHot: true, provider: "CQ9", gameId: "cq9_fire_queen" },
  { name: "Iron Man", img: "/images/casino/poker.webp", category: "slots", provider: "CQ9", gameId: "cq9_iron_man" },
  { name: "Thor", img: "/images/casino/super-over.webp", category: "slots", provider: "CQ9", gameId: "cq9_thor" },
  { name: "Paradise", img: "/images/casino/baccarat.webp", category: "slots", provider: "CQ9", gameId: "cq9_paradise" },
  { name: "Racing Car", img: "/images/casino/32cards.webp", category: "arcade", isNew: true, provider: "CQ9", gameId: "cq9_racing_car" },
  { name: "CQ9 Fishing", img: "/images/casino/super-over.webp", category: "fishing", isHot: true, provider: "CQ9", gameId: "cq9_fishing" },
  { name: "Thunder Fighter", img: "/images/casino/dragon-tiger.webp", category: "arcade", provider: "CQ9", gameId: "cq9_thunder_fighter" },
  { name: "Golden Toad", img: "/images/casino/lucky7.webp", category: "slots", provider: "CQ9", gameId: "cq9_golden_toad" },
  { name: "Fire 88", img: "/images/casino/poker.webp", category: "slots", provider: "CQ9", gameId: "cq9_fire88" },
  { name: "Diamond Stars", img: "/images/casino/baccarat.webp", category: "slots", isNew: true, provider: "CQ9", gameId: "cq9_diamond_stars" },
  { name: "Fa Cai Shen", img: "/images/casino/teenpatti.webp", category: "slots", provider: "CQ9", gameId: "cq9_facai_shen" },
  { name: "CQ9 Baccarat", img: "/images/casino/baccarat.webp", category: "card", provider: "CQ9", gameId: "cq9_baccarat" },
  { name: "CQ9 Roulette", img: "/images/casino/roulette.webp", category: "table", provider: "CQ9", gameId: "cq9_roulette" },
  { name: "Lucky Lions", img: "/images/casino/29card.webp", category: "slots", provider: "CQ9", gameId: "cq9_lucky_lions" },

  // ══════════════════════════════════════════════
  // Sexy Gaming - Live Casino
  // ══════════════════════════════════════════════
  { name: "Sexy Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "Sexy", gameId: "sexy_baccarat" },
  { name: "Sexy Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_dt" },
  { name: "Sexy Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_sicbo" },
  { name: "Sexy Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_roulette" },
  { name: "Sexy Bull Bull", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_bullbull" },
  { name: "Sexy Fan Tan", img: "/images/casino/teenpatti.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_fantan" },
  { name: "Sexy Thai Hi Lo", img: "/images/casino/high-low.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_thai_hilo" },
  { name: "Sexy Color Game", img: "/images/casino/lucky7.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_color" },
  { name: "Sexy Xoc Dia", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_xocdia" },
  { name: "Sexy Pok Deng", img: "/images/casino/poker.webp", category: "live", isLive: true, provider: "Sexy", gameId: "sexy_pokdeng" },

  // ══════════════════════════════════════════════
  // INOUT - Indian Games
  // ══════════════════════════════════════════════
  { name: "INOUT Andar Bahar", img: "/images/casino/andar-bahar.webp", category: "card", isHot: true, provider: "INOUT", gameId: "inout_ab" },
  { name: "INOUT Teen Patti", img: "/images/casino/teenpatti.webp", category: "card", isHot: true, provider: "INOUT", gameId: "inout_tp" },
  { name: "INOUT Rummy", img: "/images/casino/poker.webp", category: "card", provider: "INOUT", gameId: "inout_rummy" },
  { name: "INOUT Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "card", provider: "INOUT", gameId: "inout_dt" },
  { name: "INOUT 7 Up Down", img: "/images/casino/high-low.webp", category: "instant", provider: "INOUT", gameId: "inout_7updown" },
  { name: "INOUT Jhandi Munda", img: "/images/casino/sicbo.webp", category: "instant", isNew: true, provider: "INOUT", gameId: "inout_jhandi" },
  { name: "INOUT Ludo", img: "/images/casino/32cards.webp", category: "arcade", provider: "INOUT", gameId: "inout_ludo" },
  { name: "INOUT Cricket War", img: "/images/casino/super-over.webp", category: "instant", isHot: true, provider: "INOUT", gameId: "inout_cricket" },
  { name: "INOUT Matka", img: "/images/casino/lucky7.webp", category: "instant", provider: "INOUT", gameId: "inout_matka" },
  { name: "INOUT Coin Flip", img: "/images/casino/29card.webp", category: "instant", provider: "INOUT", gameId: "inout_coinflip" },

  // ══════════════════════════════════════════════
  // Ninesgame - Color & Perya Games
  // ══════════════════════════════════════════════
  { name: "Color Game", img: "/images/casino/lucky7.webp", category: "instant", isHot: true, provider: "Ninesgame", gameId: "nines_color" },
  { name: "Perya", img: "/images/casino/roulette.webp", category: "instant", isHot: true, provider: "Ninesgame", gameId: "nines_perya" },
  { name: "Lucky 9", img: "/images/casino/29card.webp", category: "card", provider: "Ninesgame", gameId: "nines_lucky9" },
  { name: "Bingo Mania", img: "/images/casino/sicbo.webp", category: "instant", provider: "Ninesgame", gameId: "nines_bingo" },
  { name: "Drop Ball", img: "/images/casino/high-low.webp", category: "instant", isNew: true, provider: "Ninesgame", gameId: "nines_dropball" },
  { name: "Nines Jackpot", img: "/images/casino/super-over.webp", category: "instant", provider: "Ninesgame", gameId: "nines_jackpot" },
  { name: "Go Rush", img: "/images/casino/dragon-tiger.webp", category: "crash", isNew: true, provider: "Ninesgame", gameId: "nines_gorush" },
  { name: "Nines Color 2", img: "/images/casino/teenpatti.webp", category: "instant", provider: "Ninesgame", gameId: "nines_color2" },

  // ══════════════════════════════════════════════
  // Evolution - Live Casino Premium
  // ══════════════════════════════════════════════
  { name: "Lightning Roulette", img: "/images/casino/roulette.webp", category: "live", isHot: true, isLive: true, provider: "Evolution", gameId: "evo_lightning_roulette" },
  { name: "Crazy Time", img: "/images/casino/super-over.webp", category: "live", isHot: true, isLive: true, provider: "Evolution", gameId: "evo_crazy_time" },
  { name: "Mega Ball", img: "/images/casino/sicbo.webp", category: "live", isNew: true, isLive: true, provider: "Evolution", gameId: "evo_mega_ball" },
  { name: "Dream Catcher", img: "/images/casino/lucky7.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_dream_catcher" },
  { name: "Monopoly Live", img: "/images/casino/32cards.webp", category: "live", isHot: true, isLive: true, provider: "Evolution", gameId: "evo_monopoly" },
  { name: "Deal or No Deal", img: "/images/casino/poker.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_deal_nodeal" },
  { name: "Immersive Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_immersive_roulette" },
  { name: "Speed Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_speed_baccarat" },
  { name: "Lightning Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "Evolution", gameId: "evo_lightning_baccarat" },
  { name: "Cash or Crash", img: "/images/casino/super-over.webp", category: "live", isNew: true, isLive: true, provider: "Evolution", gameId: "evo_cash_crash" },
  { name: "Gonzo's Treasure Hunt", img: "/images/casino/29card.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_gonzo" },
  { name: "Football Studio", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_football" },
  { name: "First Person Roulette", img: "/images/casino/roulette.webp", category: "table", provider: "Evolution", gameId: "evo_fp_roulette" },
  { name: "First Person Blackjack", img: "/images/casino/32cards.webp", category: "table", provider: "Evolution", gameId: "evo_fp_blackjack" },
  { name: "First Person Baccarat", img: "/images/casino/baccarat.webp", category: "table", provider: "Evolution", gameId: "evo_fp_baccarat" },
  { name: "Instant Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_instant_roulette" },
  { name: "Funky Time", img: "/images/casino/lucky7.webp", category: "live", isNew: true, isLive: true, provider: "Evolution", gameId: "evo_funky_time" },
  { name: "XXXTreme Lightning Roulette", img: "/images/casino/roulette.webp", category: "live", isHot: true, isLive: true, provider: "Evolution", gameId: "evo_xxx_roulette" },
  { name: "Blackjack Party", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_bj_party" },
  { name: "Side Bet City", img: "/images/casino/poker.webp", category: "live", isLive: true, provider: "Evolution", gameId: "evo_side_bet" },

  // ══════════════════════════════════════════════
  // Ezugi - Live Casino
  // ══════════════════════════════════════════════
  { name: "Ezugi Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "Ezugi", gameId: "ezugi_roulette" },
  { name: "Ezugi Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "Ezugi", gameId: "ezugi_baccarat" },
  { name: "Ezugi Andar Bahar", img: "/images/casino/andar-bahar.webp", category: "live", isHot: true, isLive: true, provider: "Ezugi", gameId: "ezugi_andar_bahar" },
  { name: "Ezugi Teen Patti", img: "/images/casino/teenpatti.webp", category: "live", isHot: true, isLive: true, provider: "Ezugi", gameId: "ezugi_teen_patti" },
  { name: "Ezugi Blackjack", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "Ezugi", gameId: "ezugi_blackjack" },
  { name: "Ezugi Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "Ezugi", gameId: "ezugi_dragon_tiger" },
  { name: "Ezugi Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "Ezugi", gameId: "ezugi_sicbo" },
  { name: "Ezugi Casino Holdem", img: "/images/casino/poker.webp", category: "live", isLive: true, provider: "Ezugi", gameId: "ezugi_holdem" },
  { name: "Ezugi Ultimate Roulette", img: "/images/casino/roulette.webp", category: "live", isNew: true, isLive: true, provider: "Ezugi", gameId: "ezugi_ultimate_roulette" },
  { name: "Ezugi Lucky 7", img: "/images/casino/lucky7.webp", category: "live", isLive: true, provider: "Ezugi", gameId: "ezugi_lucky7" },

  // ══════════════════════════════════════════════
  // Pragmatic Play - Slots & Live
  // ══════════════════════════════════════════════
  { name: "Sweet Bonanza", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "Pragmatic", gameId: "sweet_bonanza" },
  { name: "Gates of Olympus", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "Pragmatic", gameId: "gates_of_olympus" },
  { name: "Starlight Princess", img: "/images/casino/baccarat.webp", category: "slots", isHot: true, provider: "Pragmatic", gameId: "starlight_princess" },
  { name: "Sugar Rush", img: "/images/casino/lucky7.webp", category: "slots", isNew: true, provider: "Pragmatic", gameId: "sugar_rush" },
  { name: "Big Bass Bonanza", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "Pragmatic", gameId: "big_bass" },
  { name: "The Dog House", img: "/images/casino/29card.webp", category: "slots", provider: "Pragmatic", gameId: "dog_house" },
  { name: "Aztec Gems", img: "/images/casino/teenpatti.webp", category: "slots", provider: "Pragmatic", gameId: "aztec_gems" },
  { name: "Wild West Gold", img: "/images/casino/32cards.webp", category: "slots", provider: "Pragmatic", gameId: "wild_west_gold" },
  { name: "Madame Destiny", img: "/images/casino/poker.webp", category: "slots", provider: "Pragmatic", gameId: "madame_destiny" },
  { name: "Fruit Party", img: "/images/casino/lucky7.webp", category: "slots", isNew: true, provider: "Pragmatic", gameId: "fruit_party" },
  { name: "Sweet Bonanza Xmas", img: "/images/casino/baccarat.webp", category: "slots", provider: "Pragmatic", gameId: "sweet_bonanza_xmas" },
  { name: "Gates of Olympus 1000", img: "/images/casino/super-over.webp", category: "slots", isNew: true, provider: "Pragmatic", gameId: "gates_1000" },
  { name: "Great Rhino Megaways", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "Pragmatic", gameId: "great_rhino" },
  { name: "Zeus vs Hades", img: "/images/casino/32cards.webp", category: "slots", isHot: true, provider: "Pragmatic", gameId: "zeus_hades" },
  { name: "Candy Stars", img: "/images/casino/lucky7.webp", category: "slots", provider: "Pragmatic", gameId: "candy_stars" },
  { name: "Pyramid Bonanza", img: "/images/casino/teenpatti.webp", category: "slots", provider: "Pragmatic", gameId: "pyramid_bonanza" },
  { name: "Wild Beach Party", img: "/images/casino/super-over.webp", category: "slots", provider: "Pragmatic", gameId: "wild_beach" },
  { name: "Floating Dragon", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "Pragmatic", gameId: "floating_dragon" },

  // ══════════════════════════════════════════════
  // PG Soft - Slots
  // ══════════════════════════════════════════════
  { name: "Fortune Tiger", img: "/images/casino/teenpatti.webp", category: "slots", isHot: true, provider: "PGSoft", gameId: "fortune_tiger" },
  { name: "Mahjong Ways", img: "/images/casino/32cards.webp", category: "slots", isHot: true, provider: "PGSoft", gameId: "mahjong_ways" },
  { name: "Fortune Ox", img: "/images/casino/29card.webp", category: "slots", isNew: true, provider: "PGSoft", gameId: "fortune_ox" },
  { name: "Mahjong Ways 2", img: "/images/casino/poker.webp", category: "slots", isHot: true, provider: "PGSoft", gameId: "mahjong_ways2" },
  { name: "Lucky Neko", img: "/images/casino/lucky7.webp", category: "slots", provider: "PGSoft", gameId: "lucky_neko" },
  { name: "Treasures of Aztec", img: "/images/casino/teenpatti.webp", category: "slots", provider: "PGSoft", gameId: "treasures_aztec" },
  { name: "Wild Bandito", img: "/images/casino/super-over.webp", category: "slots", isNew: true, provider: "PGSoft", gameId: "wild_bandito" },
  { name: "Ganesha Gold", img: "/images/casino/baccarat.webp", category: "slots", isHot: true, provider: "PGSoft", gameId: "ganesha_gold" },
  { name: "Caishen Wins", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "PGSoft", gameId: "caishen_wins" },
  { name: "Double Fortune", img: "/images/casino/32cards.webp", category: "slots", provider: "PGSoft", gameId: "double_fortune" },
  { name: "Fortune Rabbit", img: "/images/casino/29card.webp", category: "slots", isNew: true, provider: "PGSoft", gameId: "fortune_rabbit" },
  { name: "Ganesha Fortune", img: "/images/casino/baccarat.webp", category: "slots", provider: "PGSoft", gameId: "ganesha_fortune" },
  { name: "Fortune Mouse", img: "/images/casino/lucky7.webp", category: "slots", provider: "PGSoft", gameId: "pg_fortune_mouse" },
  { name: "Dragon Hatch", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "PGSoft", gameId: "dragon_hatch" },
  { name: "Butterfly Blossom", img: "/images/casino/teenpatti.webp", category: "slots", provider: "PGSoft", gameId: "butterfly_blossom" },

  // ══════════════════════════════════════════════
  // Turbo Games - Crash & Instant
  // ══════════════════════════════════════════════
  { name: "Crash X", img: "/images/casino/super-over.webp", category: "crash", isHot: true, provider: "Turbo", gameId: "crash_x" },
  { name: "Turbo Mines", img: "/images/casino/32cards.webp", category: "instant", provider: "Turbo", gameId: "turbo_mines" },
  { name: "Turbo Plinko", img: "/images/casino/high-low.webp", category: "instant", provider: "Turbo", gameId: "turbo_plinko" },
  { name: "Crash X Football", img: "/images/casino/super-over.webp", category: "crash", isNew: true, provider: "Turbo", gameId: "turbo_crash_football" },
  { name: "Turbo Dice", img: "/images/casino/sicbo.webp", category: "instant", provider: "Turbo", gameId: "turbo_dice" },
  { name: "Turbo Hilo", img: "/images/casino/high-low.webp", category: "instant", provider: "Turbo", gameId: "turbo_hilo" },
  { name: "Turbo Wheel", img: "/images/casino/roulette.webp", category: "instant", provider: "Turbo", gameId: "turbo_wheel" },
  { name: "Turbo Keno", img: "/images/casino/sicbo.webp", category: "instant", provider: "Turbo", gameId: "turbo_keno" },

  // ══════════════════════════════════════════════
  // SmartSoft - Crash Games
  // ══════════════════════════════════════════════
  { name: "JetX", img: "/images/casino/super-over.webp", category: "crash", isHot: true, provider: "SmartSoft", gameId: "jetx" },
  { name: "Balloon", img: "/images/casino/lucky7.webp", category: "crash", provider: "SmartSoft", gameId: "balloon" },
  { name: "JetX3", img: "/images/casino/dragon-tiger.webp", category: "crash", isNew: true, provider: "SmartSoft", gameId: "jetx3" },
  { name: "Cappadocia", img: "/images/casino/baccarat.webp", category: "crash", provider: "SmartSoft", gameId: "cappadocia" },
  { name: "SpinX", img: "/images/casino/roulette.webp", category: "instant", provider: "SmartSoft", gameId: "spinx" },
  { name: "ClassicDice", img: "/images/casino/sicbo.webp", category: "instant", provider: "SmartSoft", gameId: "classicdice" },

  // ══════════════════════════════════════════════
  // Bombay Live
  // ══════════════════════════════════════════════
  { name: "Bombay Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "Bombay", gameId: "bombay_roulette" },
  { name: "Bombay Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "Bombay", gameId: "bombay_dt" },
  { name: "Bombay Andar Bahar", img: "/images/casino/andar-bahar.webp", category: "live", isHot: true, isLive: true, provider: "Bombay", gameId: "bombay_ab" },
  { name: "Bombay Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "Bombay", gameId: "bombay_baccarat" },
  { name: "Bombay Teen Patti", img: "/images/casino/teenpatti.webp", category: "live", isLive: true, provider: "Bombay", gameId: "bombay_tp" },
  { name: "Bombay Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "Bombay", gameId: "bombay_sicbo" },

  // ══════════════════════════════════════════════
  // Kingmaker - Table & Instant
  // ══════════════════════════════════════════════
  { name: "7 Up 7 Down", img: "/images/casino/high-low.webp", category: "table", isHot: true, provider: "Kingmaker", gameId: "7up7down" },
  { name: "Coin Toss", img: "/images/casino/lucky7.webp", category: "instant", provider: "Kingmaker", gameId: "coin_toss" },
  { name: "KM Andar Bahar", img: "/images/casino/andar-bahar.webp", category: "card", isHot: true, provider: "Kingmaker", gameId: "km_ab" },
  { name: "KM Teen Patti", img: "/images/casino/teenpatti.webp", category: "card", isHot: true, provider: "Kingmaker", gameId: "km_tp" },
  { name: "KM Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "card", provider: "Kingmaker", gameId: "km_dt" },
  { name: "Ludo", img: "/images/casino/32cards.webp", category: "arcade", provider: "Kingmaker", gameId: "km_ludo" },
  { name: "Minesweeper", img: "/images/casino/32cards.webp", category: "instant", provider: "Kingmaker", gameId: "km_minesweeper" },
  { name: "KM Color Game", img: "/images/casino/lucky7.webp", category: "instant", isNew: true, provider: "Kingmaker", gameId: "km_color" },
  { name: "Thai Hi Lo", img: "/images/casino/high-low.webp", category: "table", provider: "Kingmaker", gameId: "km_thai_hilo" },
  { name: "KM Jhandi Munda", img: "/images/casino/sicbo.webp", category: "instant", provider: "Kingmaker", gameId: "km_jhandi" },

  // ══════════════════════════════════════════════
  // Popok Gaming
  // ══════════════════════════════════════════════
  { name: "Popok Keno", img: "/images/casino/sicbo.webp", category: "instant", provider: "Popok", gameId: "popok_keno" },
  { name: "Popok Wheel", img: "/images/casino/roulette.webp", category: "table", provider: "Popok", gameId: "popok_wheel" },
  { name: "Popok Crash", img: "/images/casino/super-over.webp", category: "crash", isNew: true, provider: "Popok", gameId: "popok_crash" },
  { name: "Popok Dice", img: "/images/casino/sicbo.webp", category: "instant", provider: "Popok", gameId: "popok_dice" },
  { name: "Popok Plinko", img: "/images/casino/high-low.webp", category: "instant", provider: "Popok", gameId: "popok_plinko" },

  // ══════════════════════════════════════════════
  // BetGames.TV - Live
  // ══════════════════════════════════════════════
  { name: "BetGames War", img: "/images/casino/poker.webp", category: "live", isLive: true, provider: "BetGames", gameId: "betgames_war" },
  { name: "BetGames Dice Duel", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "BetGames", gameId: "betgames_dice" },
  { name: "BetGames Lucky 5", img: "/images/casino/lucky7.webp", category: "live", isLive: true, provider: "BetGames", gameId: "betgames_lucky5" },
  { name: "BetGames Lucky 6", img: "/images/casino/29card.webp", category: "live", isLive: true, provider: "BetGames", gameId: "betgames_lucky6" },
  { name: "BetGames Lucky 7", img: "/images/casino/lucky7.webp", category: "live", isLive: true, provider: "BetGames", gameId: "betgames_lucky7" },
  { name: "BetGames Wheel", img: "/images/casino/roulette.webp", category: "live", isNew: true, isLive: true, provider: "BetGames", gameId: "betgames_wheel" },

  // ══════════════════════════════════════════════
  // SuperNowa - Live
  // ══════════════════════════════════════════════
  { name: "SuperNowa Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "SuperNowa", gameId: "supernowa_roulette" },
  { name: "SuperNowa Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "SuperNowa", gameId: "supernowa_baccarat" },
  { name: "SuperNowa Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "SuperNowa", gameId: "supernowa_dt" },
  { name: "SuperNowa Andar Bahar", img: "/images/casino/andar-bahar.webp", category: "live", isHot: true, isLive: true, provider: "SuperNowa", gameId: "supernowa_ab" },
  { name: "SuperNowa Teen Patti", img: "/images/casino/teenpatti.webp", category: "live", isLive: true, provider: "SuperNowa", gameId: "supernowa_tp" },

  // ══════════════════════════════════════════════
  // Royal Gaming - Card
  // ══════════════════════════════════════════════
  { name: "Royal Teen Patti", img: "/images/casino/teenpatti.webp", category: "card", isHot: true, provider: "RoyalGaming", gameId: "royal_teen_patti" },
  { name: "Royal Andar Bahar", img: "/images/casino/andar-bahar.webp", category: "card", isHot: true, provider: "RoyalGaming", gameId: "royal_andar_bahar" },
  { name: "Royal 3 Patti", img: "/images/casino/teenpatti.webp", category: "card", provider: "RoyalGaming", gameId: "royal_3patti" },
  { name: "Royal Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "card", provider: "RoyalGaming", gameId: "royal_dt" },
  { name: "Royal Rummy", img: "/images/casino/poker.webp", category: "card", provider: "RoyalGaming", gameId: "royal_rummy" },

  // ══════════════════════════════════════════════
  // FaChai - Slots & Fishing
  // ══════════════════════════════════════════════
  { name: "FaChai Treasure", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "FaChai", gameId: "fachai_treasure" },
  { name: "FaChai Dragon", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "FaChai", gameId: "fachai_dragon" },
  { name: "FaChai Lucky", img: "/images/casino/29card.webp", category: "slots", provider: "FaChai", gameId: "fachai_lucky" },
  { name: "FaChai Fishing", img: "/images/casino/super-over.webp", category: "fishing", isNew: true, provider: "FaChai", gameId: "fachai_fishing" },
  { name: "FaChai Gold", img: "/images/casino/baccarat.webp", category: "slots", provider: "FaChai", gameId: "fachai_gold" },
  { name: "FaChai Phoenix", img: "/images/casino/teenpatti.webp", category: "slots", provider: "FaChai", gameId: "fachai_phoenix" },

  // ══════════════════════════════════════════════
  // Rich88 - Slots & Card
  // ══════════════════════════════════════════════
  { name: "Rich88 Lucky Wheel", img: "/images/casino/roulette.webp", category: "instant", isHot: true, provider: "Rich88", gameId: "rich88_wheel" },
  { name: "Rich88 Baccarat", img: "/images/casino/baccarat.webp", category: "card", provider: "Rich88", gameId: "rich88_baccarat" },
  { name: "Rich88 Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "card", provider: "Rich88", gameId: "rich88_dt" },
  { name: "Rich88 Slots", img: "/images/casino/lucky7.webp", category: "slots", provider: "Rich88", gameId: "rich88_slots" },
  { name: "Rich88 Fishing", img: "/images/casino/super-over.webp", category: "fishing", provider: "Rich88", gameId: "rich88_fishing" },

  // ══════════════════════════════════════════════
  // Tada Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Tada Lucky Dice", img: "/images/casino/sicbo.webp", category: "instant", provider: "Tada", gameId: "tada_dice" },
  { name: "Tada Dragon Slots", img: "/images/casino/dragon-tiger.webp", category: "slots", isHot: true, provider: "Tada", gameId: "tada_dragon" },
  { name: "Tada Fishing", img: "/images/casino/super-over.webp", category: "fishing", provider: "Tada", gameId: "tada_fishing" },
  { name: "Tada Gold Rush", img: "/images/casino/lucky7.webp", category: "slots", isNew: true, provider: "Tada", gameId: "tada_gold" },
  { name: "Tada Treasure Hunt", img: "/images/casino/29card.webp", category: "slots", provider: "Tada", gameId: "tada_treasure" },

  // ══════════════════════════════════════════════
  // Habanero - Slots
  // ══════════════════════════════════════════════
  { name: "Hot Hot Fruit", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "Habanero", gameId: "hab_hot_fruit" },
  { name: "Koi Gate", img: "/images/casino/baccarat.webp", category: "slots", provider: "Habanero", gameId: "hab_koi_gate" },
  { name: "Fa Cai Shen Deluxe", img: "/images/casino/teenpatti.webp", category: "slots", isHot: true, provider: "Habanero", gameId: "hab_facai_deluxe" },
  { name: "5 Lucky Lions", img: "/images/casino/29card.webp", category: "slots", provider: "Habanero", gameId: "hab_5lions" },
  { name: "Candy Tower", img: "/images/casino/super-over.webp", category: "slots", isNew: true, provider: "Habanero", gameId: "hab_candy_tower" },
  { name: "Wealth Inn", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "Habanero", gameId: "hab_wealth_inn" },
  { name: "Egyptian Dreams", img: "/images/casino/poker.webp", category: "slots", provider: "Habanero", gameId: "hab_egyptian" },
  { name: "Presto!", img: "/images/casino/32cards.webp", category: "slots", provider: "Habanero", gameId: "hab_presto" },

  // ══════════════════════════════════════════════
  // BGaming - Slots & Crash
  // ══════════════════════════════════════════════
  { name: "Space XY", img: "/images/casino/super-over.webp", category: "crash", isHot: true, provider: "BGaming", gameId: "bg_space_xy" },
  { name: "Lucky Lady Moon", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "BGaming", gameId: "bg_lucky_lady" },
  { name: "Elvis Frog", img: "/images/casino/teenpatti.webp", category: "slots", provider: "BGaming", gameId: "bg_elvis_frog" },
  { name: "Aloha King Elvis", img: "/images/casino/29card.webp", category: "slots", isNew: true, provider: "BGaming", gameId: "bg_aloha_king" },
  { name: "Plinko", img: "/images/casino/high-low.webp", category: "instant", provider: "BGaming", gameId: "bg_plinko" },
  { name: "Dig Dig Digger", img: "/images/casino/32cards.webp", category: "slots", provider: "BGaming", gameId: "bg_dig_digger" },

  // ══════════════════════════════════════════════
  // Evoplay - Slots & Instant
  // ══════════════════════════════════════════════
  { name: "Lucky Crumbling", img: "/images/casino/super-over.webp", category: "crash", isHot: true, provider: "Evoplay", gameId: "evo_lucky_crumbling" },
  { name: "Fruit Super Nova", img: "/images/casino/lucky7.webp", category: "slots", provider: "Evoplay", gameId: "evo_fruit_nova" },
  { name: "Tree of Light", img: "/images/casino/teenpatti.webp", category: "slots", isNew: true, provider: "Evoplay", gameId: "evo_tree_light" },
  { name: "Elven Princesses", img: "/images/casino/baccarat.webp", category: "slots", provider: "Evoplay", gameId: "evo_elven" },
  { name: "Penalty Shoot Out", img: "/images/casino/dragon-tiger.webp", category: "instant", isHot: true, provider: "Evoplay", gameId: "evo_penalty" },
  { name: "Mine Field", img: "/images/casino/32cards.webp", category: "instant", provider: "Evoplay", gameId: "evo_mine_field" },

  // ══════════════════════════════════════════════
  // NoLimit City - Slots
  // ══════════════════════════════════════════════
  { name: "Mental", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "NoLimit", gameId: "nl_mental" },
  { name: "San Quentin", img: "/images/casino/32cards.webp", category: "slots", isHot: true, provider: "NoLimit", gameId: "nl_san_quentin" },
  { name: "Fire in the Hole", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "NoLimit", gameId: "nl_fire_hole" },
  { name: "Tombstone RIP", img: "/images/casino/poker.webp", category: "slots", provider: "NoLimit", gameId: "nl_tombstone" },
  { name: "Punk Rocker", img: "/images/casino/29card.webp", category: "slots", isNew: true, provider: "NoLimit", gameId: "nl_punk_rocker" },
  { name: "Book of Shadows", img: "/images/casino/baccarat.webp", category: "slots", provider: "NoLimit", gameId: "nl_book_shadows" },

  // ══════════════════════════════════════════════
  // Hacksaw Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Wanted Dead or Wild", img: "/images/casino/poker.webp", category: "slots", isHot: true, provider: "Hacksaw", gameId: "hw_wanted" },
  { name: "Chaos Crew", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "Hacksaw", gameId: "hw_chaos_crew" },
  { name: "Le Bandit", img: "/images/casino/dragon-tiger.webp", category: "slots", isNew: true, provider: "Hacksaw", gameId: "hw_le_bandit" },
  { name: "Itero", img: "/images/casino/32cards.webp", category: "slots", provider: "Hacksaw", gameId: "hw_itero" },
  { name: "RIP City", img: "/images/casino/29card.webp", category: "slots", provider: "Hacksaw", gameId: "hw_rip_city" },

  // ══════════════════════════════════════════════
  // Play'n GO - Slots
  // ══════════════════════════════════════════════
  { name: "Book of Dead", img: "/images/casino/baccarat.webp", category: "slots", isHot: true, provider: "PlaynGo", gameId: "png_book_dead" },
  { name: "Reactoonz", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "PlaynGo", gameId: "png_reactoonz" },
  { name: "Fire Joker", img: "/images/casino/teenpatti.webp", category: "slots", provider: "PlaynGo", gameId: "png_fire_joker" },
  { name: "Rise of Olympus", img: "/images/casino/super-over.webp", category: "slots", provider: "PlaynGo", gameId: "png_rise_olympus" },
  { name: "Legacy of Dead", img: "/images/casino/32cards.webp", category: "slots", isNew: true, provider: "PlaynGo", gameId: "png_legacy_dead" },
  { name: "Moon Princess", img: "/images/casino/29card.webp", category: "slots", provider: "PlaynGo", gameId: "png_moon_princess" },

  // ══════════════════════════════════════════════
  // NetEnt - Slots
  // ══════════════════════════════════════════════
  { name: "Starburst", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "NetEnt", gameId: "ne_starburst" },
  { name: "Gonzo's Quest", img: "/images/casino/teenpatti.webp", category: "slots", isHot: true, provider: "NetEnt", gameId: "ne_gonzo" },
  { name: "Dead or Alive 2", img: "/images/casino/poker.webp", category: "slots", provider: "NetEnt", gameId: "ne_dead_alive2" },
  { name: "Divine Fortune", img: "/images/casino/baccarat.webp", category: "slots", provider: "NetEnt", gameId: "ne_divine_fortune" },
  { name: "Twin Spin", img: "/images/casino/29card.webp", category: "slots", provider: "NetEnt", gameId: "ne_twin_spin" },
  { name: "Narcos", img: "/images/casino/dragon-tiger.webp", category: "slots", isNew: true, provider: "NetEnt", gameId: "ne_narcos" },

  // ══════════════════════════════════════════════
  // Red Tiger - Slots
  // ══════════════════════════════════════════════
  { name: "Bounty Raid", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "RedTiger", gameId: "rt_bounty_raid" },
  { name: "Cash Volt", img: "/images/casino/lucky7.webp", category: "slots", provider: "RedTiger", gameId: "rt_cash_volt" },
  { name: "Dragon's Luck", img: "/images/casino/dragon-tiger.webp", category: "slots", isHot: true, provider: "RedTiger", gameId: "rt_dragons_luck" },
  { name: "Gonzo's Quest Megaways", img: "/images/casino/teenpatti.webp", category: "slots", isNew: true, provider: "RedTiger", gameId: "rt_gonzo_mega" },
  { name: "Piggy Riches", img: "/images/casino/29card.webp", category: "slots", provider: "RedTiger", gameId: "rt_piggy_riches" },

  // ══════════════════════════════════════════════
  // Dragoon Soft - Slots & Fishing
  // ══════════════════════════════════════════════
  { name: "Dragoon Tiger", img: "/images/casino/dragon-tiger.webp", category: "card", isHot: true, provider: "Dragoon", gameId: "dragoon_tiger" },
  { name: "Dragoon Fishing", img: "/images/casino/super-over.webp", category: "fishing", provider: "Dragoon", gameId: "dragoon_fishing" },
  { name: "Dragoon Slots", img: "/images/casino/lucky7.webp", category: "slots", provider: "Dragoon", gameId: "dragoon_slots" },
  { name: "Dragoon Baccarat", img: "/images/casino/baccarat.webp", category: "card", provider: "Dragoon", gameId: "dragoon_baccarat" },
  { name: "Dragoon Rummy", img: "/images/casino/poker.webp", category: "card", isNew: true, provider: "Dragoon", gameId: "dragoon_rummy" },

  // ══════════════════════════════════════════════
  // SA Gaming - Live
  // ══════════════════════════════════════════════
  { name: "SA Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "SAGaming", gameId: "sa_baccarat" },
  { name: "SA Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "SAGaming", gameId: "sa_dt" },
  { name: "SA Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "SAGaming", gameId: "sa_roulette" },
  { name: "SA Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "SAGaming", gameId: "sa_sicbo" },
  { name: "SA Fan Tan", img: "/images/casino/teenpatti.webp", category: "live", isLive: true, provider: "SAGaming", gameId: "sa_fantan" },

  // ══════════════════════════════════════════════
  // WM Casino - Live
  // ══════════════════════════════════════════════
  { name: "WM Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "WMCasino", gameId: "wm_baccarat" },
  { name: "WM Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "WMCasino", gameId: "wm_dt" },
  { name: "WM Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "WMCasino", gameId: "wm_roulette" },
  { name: "WM Bull Bull", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "WMCasino", gameId: "wm_bullbull" },
  { name: "WM Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "WMCasino", gameId: "wm_sicbo" },

  // ══════════════════════════════════════════════
  // Dream Gaming - Live
  // ══════════════════════════════════════════════
  { name: "DG Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "DreamGaming", gameId: "dg_baccarat" },
  { name: "DG Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "DreamGaming", gameId: "dg_dt" },
  { name: "DG Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "DreamGaming", gameId: "dg_sicbo" },
  { name: "DG Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "DreamGaming", gameId: "dg_roulette" },

  // ══════════════════════════════════════════════
  // AllBet - Live
  // ══════════════════════════════════════════════
  { name: "AllBet Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "AllBet", gameId: "allbet_baccarat" },
  { name: "AllBet Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "AllBet", gameId: "allbet_dt" },
  { name: "AllBet Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "AllBet", gameId: "allbet_sicbo" },
  { name: "AllBet Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "AllBet", gameId: "allbet_roulette" },

  // ══════════════════════════════════════════════
  // Big Gaming - Live
  // ══════════════════════════════════════════════
  { name: "BG Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "BigGaming", gameId: "bigg_baccarat" },
  { name: "BG Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "BigGaming", gameId: "bigg_dt" },
  { name: "BG Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "BigGaming", gameId: "bigg_sicbo" },
  { name: "BG Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "BigGaming", gameId: "bigg_roulette" },
  { name: "BG Bull Bull", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "BigGaming", gameId: "bigg_bullbull" },

  // ══════════════════════════════════════════════
  // Micro Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Mega Moolah", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "MicroGaming", gameId: "mg_mega_moolah" },
  { name: "Thunderstruck II", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "MicroGaming", gameId: "mg_thunderstruck2" },
  { name: "Immortal Romance", img: "/images/casino/baccarat.webp", category: "slots", provider: "MicroGaming", gameId: "mg_immortal" },
  { name: "Break da Bank Again", img: "/images/casino/29card.webp", category: "slots", provider: "MicroGaming", gameId: "mg_break_bank" },
  { name: "Avalon", img: "/images/casino/poker.webp", category: "slots", provider: "MicroGaming", gameId: "mg_avalon" },

  // ══════════════════════════════════════════════
  // Playtech - Slots & Live
  // ══════════════════════════════════════════════
  { name: "Age of the Gods", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "Playtech", gameId: "pt_age_gods" },
  { name: "Buffalo Blitz", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "Playtech", gameId: "pt_buffalo_blitz" },
  { name: "Great Blue", img: "/images/casino/baccarat.webp", category: "slots", provider: "Playtech", gameId: "pt_great_blue" },
  { name: "Gladiator", img: "/images/casino/poker.webp", category: "slots", provider: "Playtech", gameId: "pt_gladiator" },
  { name: "PT Live Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "Playtech", gameId: "pt_live_baccarat" },
  { name: "PT Live Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "Playtech", gameId: "pt_live_roulette" },

  // ══════════════════════════════════════════════
  // Yggdrasil - Slots
  // ══════════════════════════════════════════════
  { name: "Vikings Go Berzerk", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "YGG", gameId: "ygg_vikings" },
  { name: "Valley of the Gods", img: "/images/casino/baccarat.webp", category: "slots", provider: "YGG", gameId: "ygg_valley" },
  { name: "Hades Gigablox", img: "/images/casino/dragon-tiger.webp", category: "slots", isNew: true, provider: "YGG", gameId: "ygg_hades" },
  { name: "Raptor Doublemax", img: "/images/casino/32cards.webp", category: "slots", provider: "YGG", gameId: "ygg_raptor" },

  // ══════════════════════════════════════════════
  // Relax Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Money Train 3", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "Relax", gameId: "relax_money_train3" },
  { name: "Dream Drop Jackpot", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "Relax", gameId: "relax_dream_drop" },
  { name: "Temple Tumble", img: "/images/casino/teenpatti.webp", category: "slots", provider: "Relax", gameId: "relax_temple" },
  { name: "Beast Mode", img: "/images/casino/32cards.webp", category: "slots", isNew: true, provider: "Relax", gameId: "relax_beast_mode" },

  // ══════════════════════════════════════════════
  // Big Time Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Bonanza Megaways", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "BigTimeGaming", gameId: "btg_bonanza" },
  { name: "Extra Chilli", img: "/images/casino/dragon-tiger.webp", category: "slots", isHot: true, provider: "BigTimeGaming", gameId: "btg_extra_chilli" },
  { name: "Who Wants to Be a Millionaire", img: "/images/casino/super-over.webp", category: "slots", provider: "BigTimeGaming", gameId: "btg_millionaire" },
  { name: "Opal Fruits", img: "/images/casino/29card.webp", category: "slots", provider: "BigTimeGaming", gameId: "btg_opal_fruits" },

  // ══════════════════════════════════════════════
  // Asia Gaming - Live
  // ══════════════════════════════════════════════
  { name: "AG Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "AsiaGaming", gameId: "ag_baccarat" },
  { name: "AG Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "AsiaGaming", gameId: "ag_dt" },
  { name: "AG Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "AsiaGaming", gameId: "ag_roulette" },
  { name: "AG Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "AsiaGaming", gameId: "ag_sicbo" },
  { name: "AG Bull Bull", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "AsiaGaming", gameId: "ag_bullbull" },

  // ══════════════════════════════════════════════
  // Vivo Gaming - Live
  // ══════════════════════════════════════════════
  { name: "Vivo Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "VivoGaming", gameId: "vivo_baccarat" },
  { name: "Vivo Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "VivoGaming", gameId: "vivo_roulette" },
  { name: "Vivo Blackjack", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "VivoGaming", gameId: "vivo_blackjack" },
  { name: "Vivo Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "VivoGaming", gameId: "vivo_dt" },

  // ══════════════════════════════════════════════
  // BetSoft - 3D Slots
  // ══════════════════════════════════════════════
  { name: "The Slotfather", img: "/images/casino/poker.webp", category: "slots", isHot: true, provider: "BetSoft", gameId: "bs_slotfather" },
  { name: "Good Girl Bad Girl", img: "/images/casino/baccarat.webp", category: "slots", provider: "BetSoft", gameId: "bs_ggbg" },
  { name: "Mr Vegas", img: "/images/casino/lucky7.webp", category: "slots", provider: "BetSoft", gameId: "bs_mr_vegas" },
  { name: "Sugar Pop", img: "/images/casino/teenpatti.webp", category: "slots", isNew: true, provider: "BetSoft", gameId: "bs_sugar_pop" },

  // ══════════════════════════════════════════════
  // Wazdan - Slots
  // ══════════════════════════════════════════════
  { name: "Power of Gods: Hades", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "Wazdan", gameId: "wz_power_hades" },
  { name: "Larry the Leprechaun", img: "/images/casino/lucky7.webp", category: "slots", provider: "Wazdan", gameId: "wz_larry" },
  { name: "9 Lions", img: "/images/casino/29card.webp", category: "slots", provider: "Wazdan", gameId: "wz_9lions" },
  { name: "Burning Stars 3", img: "/images/casino/dragon-tiger.webp", category: "slots", isNew: true, provider: "Wazdan", gameId: "wz_burning3" },

  // ══════════════════════════════════════════════
  // OneTouch - Table & Slots
  // ══════════════════════════════════════════════
  { name: "OT Blackjack", img: "/images/casino/32cards.webp", category: "table", isHot: true, provider: "OneTouch", gameId: "ot_blackjack" },
  { name: "OT Baccarat", img: "/images/casino/baccarat.webp", category: "table", provider: "OneTouch", gameId: "ot_baccarat" },
  { name: "OT Roulette", img: "/images/casino/roulette.webp", category: "table", provider: "OneTouch", gameId: "ot_roulette" },
  { name: "OT Sic Bo", img: "/images/casino/sicbo.webp", category: "table", provider: "OneTouch", gameId: "ot_sicbo" },
  { name: "OT Bombay Club", img: "/images/casino/poker.webp", category: "table", isNew: true, provider: "OneTouch", gameId: "ot_bombay" },

  // ══════════════════════════════════════════════
  // Quickspin - Slots
  // ══════════════════════════════════════════════
  { name: "Sakura Fortune", img: "/images/casino/teenpatti.webp", category: "slots", isHot: true, provider: "Quickspin", gameId: "qs_sakura" },
  { name: "Big Bad Wolf", img: "/images/casino/super-over.webp", category: "slots", provider: "Quickspin", gameId: "qs_big_bad_wolf" },
  { name: "Golden Glyph", img: "/images/casino/baccarat.webp", category: "slots", isNew: true, provider: "Quickspin", gameId: "qs_golden_glyph" },

  // ══════════════════════════════════════════════
  // Playson - Slots
  // ══════════════════════════════════════════════
  { name: "Solar Queen", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "Playson", gameId: "ps_solar_queen" },
  { name: "Legend of Cleopatra", img: "/images/casino/baccarat.webp", category: "slots", provider: "Playson", gameId: "ps_cleopatra" },
  { name: "Buffalo Power", img: "/images/casino/dragon-tiger.webp", category: "slots", isNew: true, provider: "Playson", gameId: "ps_buffalo" },

  // ══════════════════════════════════════════════
  // ELK Studios - Slots
  // ══════════════════════════════════════════════
  { name: "Kaiju", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "ELK", gameId: "elk_kaiju" },
  { name: "Cygnus", img: "/images/casino/baccarat.webp", category: "slots", provider: "ELK", gameId: "elk_cygnus" },
  { name: "Ecuador Gold", img: "/images/casino/lucky7.webp", category: "slots", isNew: true, provider: "ELK", gameId: "elk_ecuador" },

  // ══════════════════════════════════════════════
  // Thunderkick - Slots
  // ══════════════════════════════════════════════
  { name: "Esqueleto Explosivo", img: "/images/casino/teenpatti.webp", category: "slots", isHot: true, provider: "Thunderkick", gameId: "tk_esqueleto" },
  { name: "1429 Uncharted Seas", img: "/images/casino/baccarat.webp", category: "slots", provider: "Thunderkick", gameId: "tk_uncharted" },
  { name: "Barber Shop Uncut", img: "/images/casino/poker.webp", category: "slots", provider: "Thunderkick", gameId: "tk_barber" },

  // ══════════════════════════════════════════════
  // AE Sexy - Live
  // ══════════════════════════════════════════════
  { name: "AE Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "AESexy", gameId: "ae_baccarat" },
  { name: "AE Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "AESexy", gameId: "ae_dt" },
  { name: "AE Sic Bo", img: "/images/casino/sicbo.webp", category: "live", isLive: true, provider: "AESexy", gameId: "ae_sicbo" },
  { name: "AE Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "AESexy", gameId: "ae_roulette" },

  // ══════════════════════════════════════════════
  // Ho Gaming - Live
  // ══════════════════════════════════════════════
  { name: "HoGaming Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "HoGaming", gameId: "ho_baccarat" },
  { name: "HoGaming Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "HoGaming", gameId: "ho_dt" },
  { name: "HoGaming Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "HoGaming", gameId: "ho_roulette" },

  // ══════════════════════════════════════════════
  // PP Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "PP Golden Temple", img: "/images/casino/teenpatti.webp", category: "slots", isHot: true, provider: "PPGaming", gameId: "pp_golden_temple" },
  { name: "PP Dragon Fortune", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "PPGaming", gameId: "pp_dragon_fortune" },
  { name: "PP Lucky Cat", img: "/images/casino/lucky7.webp", category: "slots", isNew: true, provider: "PPGaming", gameId: "pp_lucky_cat" },
  { name: "PP Fishing", img: "/images/casino/super-over.webp", category: "fishing", provider: "PPGaming", gameId: "pp_fishing" },

  // ══════════════════════════════════════════════
  // KA Gaming - Slots & Fishing
  // ══════════════════════════════════════════════
  { name: "KA Triple Monkey", img: "/images/casino/29card.webp", category: "slots", isHot: true, provider: "KAGaming", gameId: "ka_triple_monkey" },
  { name: "KA Gold Rush", img: "/images/casino/lucky7.webp", category: "slots", provider: "KAGaming", gameId: "ka_gold_rush" },
  { name: "KA Fishing Master", img: "/images/casino/super-over.webp", category: "fishing", isNew: true, provider: "KAGaming", gameId: "ka_fishing" },
  { name: "KA Dragon vs Phoenix", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "KAGaming", gameId: "ka_dragon_phoenix" },

  // ══════════════════════════════════════════════
  // Booongo - Slots
  // ══════════════════════════════════════════════
  { name: "Sun of Egypt", img: "/images/casino/baccarat.webp", category: "slots", isHot: true, provider: "Booongo", gameId: "boo_sun_egypt" },
  { name: "15 Golden Eggs", img: "/images/casino/lucky7.webp", category: "slots", provider: "Booongo", gameId: "boo_15_eggs" },
  { name: "Wolf Night", img: "/images/casino/dragon-tiger.webp", category: "slots", isNew: true, provider: "Booongo", gameId: "boo_wolf_night" },

  // ══════════════════════════════════════════════
  // Pragmatic Live
  // ══════════════════════════════════════════════
  { name: "Pragmatic Speed Baccarat", img: "/images/casino/baccarat.webp", category: "live", isHot: true, isLive: true, provider: "PragmaticLive", gameId: "pl_speed_baccarat" },
  { name: "Pragmatic Mega Roulette", img: "/images/casino/roulette.webp", category: "live", isHot: true, isLive: true, provider: "PragmaticLive", gameId: "pl_mega_roulette" },
  { name: "Pragmatic Sweet Bonanza CL", img: "/images/casino/lucky7.webp", category: "live", isNew: true, isLive: true, provider: "PragmaticLive", gameId: "pl_sweet_bonanza_cl" },
  { name: "Pragmatic Mega Wheel", img: "/images/casino/super-over.webp", category: "live", isLive: true, provider: "PragmaticLive", gameId: "pl_mega_wheel" },
  { name: "Pragmatic Dragon Tiger", img: "/images/casino/dragon-tiger.webp", category: "live", isLive: true, provider: "PragmaticLive", gameId: "pl_dragon_tiger" },
  { name: "Pragmatic Andar Bahar", img: "/images/casino/andar-bahar.webp", category: "live", isHot: true, isLive: true, provider: "PragmaticLive", gameId: "pl_andar_bahar" },

  // ══════════════════════════════════════════════
  // 3 Oaks Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Book of Pyramids", img: "/images/casino/baccarat.webp", category: "slots", isHot: true, provider: "3Oaks", gameId: "3o_pyramids" },
  { name: "Gold Canyon", img: "/images/casino/lucky7.webp", category: "slots", provider: "3Oaks", gameId: "3o_gold_canyon" },
  { name: "Egyptian Fortunes", img: "/images/casino/teenpatti.webp", category: "slots", isNew: true, provider: "3Oaks", gameId: "3o_egyptian" },

  // ══════════════════════════════════════════════
  // TVBet - Live Lottery & Betting
  // ══════════════════════════════════════════════
  { name: "TVBet 1Bet", img: "/images/casino/lucky7.webp", category: "live", isLive: true, provider: "TVBet", gameId: "tvbet_1bet" },
  { name: "TVBet Lucky 6", img: "/images/casino/29card.webp", category: "live", isLive: true, provider: "TVBet", gameId: "tvbet_lucky6" },
  { name: "TVBet 5Bet", img: "/images/casino/super-over.webp", category: "live", isLive: true, provider: "TVBet", gameId: "tvbet_5bet" },
  { name: "TVBet Poker", img: "/images/casino/poker.webp", category: "live", isLive: true, provider: "TVBet", gameId: "tvbet_poker" },
  { name: "TVBet Wheel", img: "/images/casino/roulette.webp", category: "live", isNew: true, isLive: true, provider: "TVBet", gameId: "tvbet_wheel" },

  // ══════════════════════════════════════════════
  // Golden Race - Virtual Sports
  // ══════════════════════════════════════════════
  { name: "Virtual Football", img: "/images/casino/super-over.webp", category: "virtual", isHot: true, provider: "GoldenRace", gameId: "gr_football" },
  { name: "Virtual Horse Racing", img: "/images/casino/dragon-tiger.webp", category: "virtual", provider: "GoldenRace", gameId: "gr_horse" },
  { name: "Virtual Dog Racing", img: "/images/casino/29card.webp", category: "virtual", provider: "GoldenRace", gameId: "gr_dog" },
  { name: "Virtual Tennis", img: "/images/casino/poker.webp", category: "virtual", isNew: true, provider: "GoldenRace", gameId: "gr_tennis" },
  { name: "Virtual Cricket", img: "/images/casino/super-over.webp", category: "virtual", isHot: true, provider: "GoldenRace", gameId: "gr_cricket" },

  // ══════════════════════════════════════════════
  // Kiron Interactive - Virtual Sports
  // ══════════════════════════════════════════════
  { name: "Kiron Football", img: "/images/casino/super-over.webp", category: "virtual", provider: "Kiron", gameId: "kiron_football" },
  { name: "Kiron Horse Racing", img: "/images/casino/dragon-tiger.webp", category: "virtual", provider: "Kiron", gameId: "kiron_horse" },
  { name: "Kiron Greyhounds", img: "/images/casino/29card.webp", category: "virtual", provider: "Kiron", gameId: "kiron_greyhounds" },
  { name: "Kiron Cricket", img: "/images/casino/poker.webp", category: "virtual", isHot: true, provider: "Kiron", gameId: "kiron_cricket" },

  // ══════════════════════════════════════════════
  // Endorphina - Slots
  // ══════════════════════════════════════════════
  { name: "Satoshi's Secret", img: "/images/casino/32cards.webp", category: "slots", isHot: true, provider: "Endorphina", gameId: "end_satoshi" },
  { name: "Lucky Streak 3", img: "/images/casino/lucky7.webp", category: "slots", provider: "Endorphina", gameId: "end_lucky_streak" },
  { name: "Taboo", img: "/images/casino/baccarat.webp", category: "slots", provider: "Endorphina", gameId: "end_taboo" },

  // ══════════════════════════════════════════════
  // Spinomenal - Slots
  // ══════════════════════════════════════════════
  { name: "Book of Demi Gods", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "Spinomenal", gameId: "spin_demi_gods" },
  { name: "Majestic King", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "Spinomenal", gameId: "spin_majestic" },
  { name: "Demi Gods IV", img: "/images/casino/baccarat.webp", category: "slots", isNew: true, provider: "Spinomenal", gameId: "spin_demi4" },

  // ══════════════════════════════════════════════
  // 7 Mojos - Live
  // ══════════════════════════════════════════════
  { name: "7Mojos Andar Bahar", img: "/images/casino/andar-bahar.webp", category: "live", isHot: true, isLive: true, provider: "7Mojos", gameId: "7m_ab" },
  { name: "7Mojos Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "7Mojos", gameId: "7m_baccarat" },
  { name: "7Mojos Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "7Mojos", gameId: "7m_roulette" },
  { name: "7Mojos Blackjack", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "7Mojos", gameId: "7m_blackjack" },

  // ══════════════════════════════════════════════
  // Lucky Streak - Live
  // ══════════════════════════════════════════════
  { name: "LS Roulette", img: "/images/casino/roulette.webp", category: "live", isLive: true, provider: "LuckyStreak", gameId: "ls_roulette" },
  { name: "LS Baccarat", img: "/images/casino/baccarat.webp", category: "live", isLive: true, provider: "LuckyStreak", gameId: "ls_baccarat" },
  { name: "LS Blackjack", img: "/images/casino/32cards.webp", category: "live", isLive: true, provider: "LuckyStreak", gameId: "ls_blackjack" },

  // ══════════════════════════════════════════════
  // Upgaming - Slots & Crash
  // ══════════════════════════════════════════════
  { name: "UG Aviator", img: "/images/casino/super-over.webp", category: "crash", isHot: true, provider: "Upgaming", gameId: "ug_aviator" },
  { name: "UG Plinko", img: "/images/casino/high-low.webp", category: "instant", provider: "Upgaming", gameId: "ug_plinko" },
  { name: "UG Mines", img: "/images/casino/32cards.webp", category: "instant", provider: "Upgaming", gameId: "ug_mines" },
  { name: "UG Dice", img: "/images/casino/sicbo.webp", category: "instant", provider: "Upgaming", gameId: "ug_dice" },

  // ══════════════════════════════════════════════
  // Push Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Jammin' Jars", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "PushGaming", gameId: "push_jammin" },
  { name: "Razor Shark", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "PushGaming", gameId: "push_razor_shark" },
  { name: "Fat Rabbit", img: "/images/casino/29card.webp", category: "slots", provider: "PushGaming", gameId: "push_fat_rabbit" },

  // ══════════════════════════════════════════════
  // EGT - Slots
  // ══════════════════════════════════════════════
  { name: "40 Burning Hot", img: "/images/casino/dragon-tiger.webp", category: "slots", isHot: true, provider: "EGT", gameId: "egt_40burning" },
  { name: "Rise of Ra", img: "/images/casino/baccarat.webp", category: "slots", provider: "EGT", gameId: "egt_rise_ra" },
  { name: "Flaming Hot", img: "/images/casino/lucky7.webp", category: "slots", provider: "EGT", gameId: "egt_flaming" },

  // ══════════════════════════════════════════════
  // Blueprint Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Eye of Horus", img: "/images/casino/baccarat.webp", category: "slots", isHot: true, provider: "Blueprint", gameId: "bp_eye_horus" },
  { name: "Fishin Frenzy", img: "/images/casino/super-over.webp", category: "slots", provider: "Blueprint", gameId: "bp_fishin_frenzy" },
  { name: "Genie Jackpots", img: "/images/casino/lucky7.webp", category: "slots", isNew: true, provider: "Blueprint", gameId: "bp_genie" },

  // ══════════════════════════════════════════════
  // Caleta Gaming - Bingo & Slots
  // ══════════════════════════════════════════════
  { name: "Caleta Bingo", img: "/images/casino/sicbo.webp", category: "instant", isHot: true, provider: "Caleta", gameId: "caleta_bingo" },
  { name: "Caleta Keno", img: "/images/casino/29card.webp", category: "instant", provider: "Caleta", gameId: "caleta_keno" },
  { name: "Caleta Slots", img: "/images/casino/lucky7.webp", category: "slots", provider: "Caleta", gameId: "caleta_slots" },

  // ══════════════════════════════════════════════
  // Booming Games - Slots
  // ══════════════════════════════════════════════
  { name: "Gold Vein", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "Booming", gameId: "boom_gold_vein" },
  { name: "Wild Shark", img: "/images/casino/super-over.webp", category: "slots", provider: "Booming", gameId: "boom_wild_shark" },
  { name: "Buffalo Hold n Win", img: "/images/casino/dragon-tiger.webp", category: "slots", isNew: true, provider: "Booming", gameId: "boom_buffalo" },

  // ══════════════════════════════════════════════
  // GameArt - Slots
  // ══════════════════════════════════════════════
  { name: "Lady Luck", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "GameArt", gameId: "ga_lady_luck" },
  { name: "King of Coins", img: "/images/casino/29card.webp", category: "slots", provider: "GameArt", gameId: "ga_king_coins" },
  { name: "Egyptian Rise", img: "/images/casino/baccarat.webp", category: "slots", provider: "GameArt", gameId: "ga_egyptian" },

  // ══════════════════════════════════════════════
  // Stakelogic - Slots
  // ══════════════════════════════════════════════
  { name: "Book of Adventure", img: "/images/casino/super-over.webp", category: "slots", isHot: true, provider: "Stakelogic", gameId: "sl_book_adventure" },
  { name: "Runner Runner", img: "/images/casino/32cards.webp", category: "slots", provider: "Stakelogic", gameId: "sl_runner" },
  { name: "El Patron", img: "/images/casino/dragon-tiger.webp", category: "slots", isNew: true, provider: "Stakelogic", gameId: "sl_patron" },

  // ══════════════════════════════════════════════
  // Platipus Gaming - Slots
  // ══════════════════════════════════════════════
  { name: "Jackpot Lab", img: "/images/casino/lucky7.webp", category: "slots", isHot: true, provider: "Platipus", gameId: "plat_jackpot_lab" },
  { name: "Royal Lotus", img: "/images/casino/teenpatti.webp", category: "slots", provider: "Platipus", gameId: "plat_royal_lotus" },
  { name: "Ninja", img: "/images/casino/dragon-tiger.webp", category: "slots", provider: "Platipus", gameId: "plat_ninja" },
];
