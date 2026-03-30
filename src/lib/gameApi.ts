/**
 * THRVEX iGaming Platform - Game Launch API
 * Constructs launch URLs for betapi.space game engine
 */

export interface GameLaunchConfig {
  agentId: string;
  agentKey: string;
  callbackUrl: string;
  currency: string;
}

// Default config - agents should override these in admin settings
const DEFAULT_CONFIG: GameLaunchConfig = {
  agentId: "GD007",
  agentKey: "YOUR_SECRET_KEY",
  callbackUrl: "https://your-domain.com/callback.php",
  currency: "INR",
};

// Game UID mapping for betapi.space
const GAME_UID_MAP: Record<string, string> = {
  "Dragon Tiger": "dragon_tiger",
  "20-20 D.T": "dt_2020",
  "DT 1 Day": "dt_1day",
  "Baccarat": "baccarat",
  "Baccarat 1 Day": "baccarat_1day",
  "29 Card Battle": "29card",
  "Sicbo": "sicbo",
  "Roulette": "roulette",
  "20-20 Poker": "poker_2020",
  "Poker 1 Day": "poker_1day",
  "Lucky 7": "lucky7",
  "Andar Bahar": "andar_bahar",
  "Teen Patti": "teen_patti",
  "32 Cards": "32cards",
  "Super Over": "super_over",
  "Hi-Lo": "high_low",
};

export function getGameLaunchUrl(
  gameName: string,
  playerId: string,
  config: Partial<GameLaunchConfig> = {}
): string {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const gameId = GAME_UID_MAP[gameName] || gameName.toLowerCase().replace(/\s+/g, "_");

  const params = new URLSearchParams({
    agentid: cfg.agentId,
    agentkey: cfg.agentKey,
    userid: playerId,
    gameid: gameId,
    callbackurl: cfg.callbackUrl,
    currency: cfg.currency,
  });

  return `https://betapi.space/v1001/beta?${params.toString()}`;
}

export function getGameUid(gameName: string): string {
  return GAME_UID_MAP[gameName] || gameName.toLowerCase().replace(/\s+/g, "_");
}

export { DEFAULT_CONFIG, GAME_UID_MAP };
