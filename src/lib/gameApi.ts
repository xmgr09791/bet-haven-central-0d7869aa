/**
 * THRVEX iGaming Platform - Game Launch API
 * Uses edge function to securely launch games via https://live.thrvex.site/v9095/beta
 */

// Game UID mapping for THRVEX platform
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

export function getGameUid(gameName: string): string {
  return GAME_UID_MAP[gameName] || gameName.toLowerCase().replace(/\s+/g, "_");
}

export { GAME_UID_MAP };
