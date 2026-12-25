// Mリーグ2026-27 レギュラーシーズンの確定済みデータ。
// 出典: https://m-league.jp/ および https://m-league.jp/games/

import {
  MLEAGUE_REGULAR_2026_27_TABLES,
  type MLeagueTeamId,
} from "@/app/schedule/mleague-2026-27";

export interface RegularSeasonStanding {
  rank: number;
  teamSlug: string;
  points: number;
  gamesPlayed: number;
  gamesTotal: number;
  firsts: number;
  bestScore?: number;
}

export interface RegularSeasonPlayerStats {
  playerId: string;
  teamSlug: string;
  games: number;
  firsts: number;
  seconds: number;
  thirds: number;
  fourths: number;
  points: number;
  bestScore: number;
}

export interface RegularSeasonMatchResult {
  game: number;
  winnerId: string;
  winnerTeamSlug: string;
  points: number;
}

export interface RegularSeasonMatch {
  date: string;
  startTimeJst: string;
  teamSlugs: string[];
}

const SCHEDULE_TEAM_SLUGS: Record<MLeagueTeamId, string> = {
  jets: "earth-jets",
  drivens: "drivens",
  furinkazan: "furinkazan",
  sakura: "sakura-knights",
  konami: "konami",
  abemas: "abemas",
  phoenix: "phoenix",
  raiden: "raiden",
  beast: "beast-x",
  pirates: "pirates",
};

const COMPLETED_THROUGH = "2026-12-25";

const upcomingMatches: RegularSeasonMatch[] = MLEAGUE_REGULAR_2026_27_TABLES
  .filter(([date]) => date > COMPLETED_THROUGH)
  .map(([date, ...teamIds]) => ({
    date,
    startTimeJst: "19:00",
    teamSlugs: teamIds.map((teamId) => SCHEDULE_TEAM_SLUGS[teamId]),
  }));

export const REGULAR_2026_27 = {
  season: "2026-27",
  startDate: "2026-09-14",
  asOf: COMPLETED_THROUGH,
  gamesPlayed: 232,
  totalGames: 300,
  summary:
    "大和証券Mリーグ2026-27は12月25日終了時点で232試合を消化。鈴木優、竹内元太、朝倉康心、松本吉弘が同日のトップを獲得し、セガサミーフェニックスが500.9ptで暫定首位に立った。",
  standings: [
    { rank: 1, teamSlug: "phoenix", points: 500.9, gamesPlayed: 92, gamesTotal: 120, firsts: 23, bestScore: 86700 },
    { rank: 2, teamSlug: "drivens", points: 388.2, gamesPlayed: 92, gamesTotal: 120, firsts: 29, bestScore: 84800 },
    { rank: 3, teamSlug: "sakura-knights", points: 270.9, gamesPlayed: 92, gamesTotal: 120, firsts: 30, bestScore: 72100 },
    { rank: 4, teamSlug: "raiden", points: 186.9, gamesPlayed: 92, gamesTotal: 120, firsts: 24, bestScore: 98500 },
    { rank: 5, teamSlug: "konami", points: -2.2, gamesPlayed: 92, gamesTotal: 120, firsts: 25, bestScore: 100900 },
    { rank: 6, teamSlug: "pirates", points: -4.6, gamesPlayed: 94, gamesTotal: 120, firsts: 20, bestScore: 88000 },
    { rank: 7, teamSlug: "earth-jets", points: -32.4, gamesPlayed: 94, gamesTotal: 120, firsts: 24, bestScore: 94800 },
    { rank: 8, teamSlug: "beast-x", points: -308.2, gamesPlayed: 94, gamesTotal: 120, firsts: 20, bestScore: 86000 },
    { rank: 9, teamSlug: "furinkazan", points: -327.9, gamesPlayed: 92, gamesTotal: 120, firsts: 19, bestScore: 97900 },
    { rank: 10, teamSlug: "abemas", points: -671.6, gamesPlayed: 94, gamesTotal: 120, firsts: 19, bestScore: 99000 },
  ] satisfies RegularSeasonStanding[],
  playerStats: [
    { playerId: "setokuma", teamSlug: "raiden", games: 24, firsts: 10, seconds: 5, thirds: 8, fourths: 1, points: 485.4, bestScore: 81900 },
    { playerId: "honda", teamSlug: "raiden", games: 26, firsts: 11, seconds: 6, thirds: 8, fourths: 1, points: 583.4, bestScore: 98500 },
    { playerId: "okada", teamSlug: "sakura-knights", games: 20, firsts: 9, seconds: 1, thirds: 1, fourths: 9, points: 52.6, bestScore: 62800 },
    { playerId: "shirinashihama_wataru", teamSlug: "sakura-knights", games: 25, firsts: 8, seconds: 7, thirds: 5, fourths: 5, points: 286.3, bestScore: 72100 },
    { playerId: "hiro-shibata", teamSlug: "earth-jets", games: 30, firsts: 11, seconds: 5, thirds: 11, fourths: 3, points: 349.5, bestScore: 70200 },
    { playerId: "hori", teamSlug: "sakura-knights", games: 27, firsts: 11, seconds: 4, thirds: 3, fourths: 9, points: 193.1, bestScore: 65200 },
    { playerId: "watanabe", teamSlug: "drivens", games: 27, firsts: 12, seconds: 7, thirds: 3, fourths: 5, points: 467.2, bestScore: 59300 },
    { playerId: "daigo", teamSlug: "phoenix", games: 26, firsts: 7, seconds: 9, thirds: 7, fourths: 3, points: 248.2, bestScore: 86700 },
    { playerId: "sasaki", teamSlug: "konami", games: 28, firsts: 10, seconds: 3, thirds: 6, fourths: 9, points: 91.2, bestScore: 100900 },
    { playerId: "takizawa", teamSlug: "konami", games: 24, firsts: 7, seconds: 6, thirds: 3, fourths: 8, points: -63.3, bestScore: 59500 },
    { playerId: "tojo", teamSlug: "beast-x", games: 24, firsts: 6, seconds: 5, thirds: 9, fourths: 4, points: 123.8, bestScore: 86000 },
    { playerId: "sano_hinako", teamSlug: "phoenix", games: 19, firsts: 7, seconds: 4, thirds: 4, fourths: 4, points: 203.1, bestScore: 62400 },
    { playerId: "matsumoto", teamSlug: "abemas", games: 28, firsts: 7, seconds: 11, thirds: 4, fourths: 6, points: 79.4, bestScore: 58200 },
    { playerId: "takamiya", teamSlug: "konami", games: 19, firsts: 4, seconds: 5, thirds: 8, fourths: 2, points: 41.0, bestScore: 64400 },
    { playerId: "taii", teamSlug: "abemas", games: 26, firsts: 6, seconds: 3, thirds: 11, fourths: 6, points: -97.7, bestScore: 99000 },
    { playerId: "nakabayashi", teamSlug: "pirates", games: 25, firsts: 9, seconds: 7, thirds: 3, fourths: 6, points: 197.8, bestScore: 88000 },
    { playerId: "asami", teamSlug: "drivens", games: 18, firsts: 4, seconds: 5, thirds: 4, fourths: 5, points: -94.8, bestScore: 50800 },
    { playerId: "suzuki-t", teamSlug: "drivens", games: 23, firsts: 7, seconds: 4, thirds: 7, fourths: 5, points: 95.9, bestScore: 66500 },
    { playerId: "nikaido-a", teamSlug: "furinkazan", games: 21, firsts: 4, seconds: 4, thirds: 9, fourths: 4, points: -131.3, bestScore: 74700 },
    { playerId: "katsumata", teamSlug: "furinkazan", games: 27, firsts: 9, seconds: 9, thirds: 6, fourths: 3, points: 385.6, bestScore: 97900 },
    { playerId: "kayamori", teamSlug: "phoenix", games: 21, firsts: 4, seconds: 5, thirds: 6, fourths: 6, points: -117.6, bestScore: 51100 },
    { playerId: "suzuki-d", teamSlug: "beast-x", games: 24, firsts: 6, seconds: 6, thirds: 6, fourths: 6, points: 58.9, bestScore: 65200 },
    { playerId: "suzuki-y", teamSlug: "pirates", games: 25, firsts: 3, seconds: 13, thirds: 2, fourths: 7, points: -93.9, bestScore: 54200 },
    { playerId: "shiratori", teamSlug: "abemas", games: 22, firsts: 3, seconds: 6, thirds: 5, fourths: 8, points: -307.4, bestScore: 65900 },
    { playerId: "aikawa", teamSlug: "earth-jets", games: 21, firsts: 4, seconds: 7, thirds: 9, fourths: 1, points: 32.5, bestScore: 94800 },
    { playerId: "nakata", teamSlug: "beast-x", games: 22, firsts: 4, seconds: 3, thirds: 5, fourths: 10, points: -333.7, bestScore: 69300 },
    { playerId: "date", teamSlug: "konami", games: 21, firsts: 4, seconds: 8, thirds: 2, fourths: 7, points: -71.1, bestScore: 56600 },
    { playerId: "asakura_koshin", teamSlug: "pirates", games: 23, firsts: 6, seconds: 6, thirds: 5, fourths: 6, points: -35.7, bestScore: 80500 },
    { playerId: "miura", teamSlug: "earth-jets", games: 20, firsts: 5, seconds: 5, thirds: 4, fourths: 6, points: -58.3, bestScore: 80700 },
    { playerId: "takeuchi", teamSlug: "phoenix", games: 26, firsts: 5, seconds: 10, thirds: 8, fourths: 3, points: 167.2, bestScore: 72300 },
    { playerId: "akutsu", teamSlug: "sakura-knights", games: 20, firsts: 2, seconds: 7, thirds: 4, fourths: 7, points: -261.1, bestScore: 62700 },
    { playerId: "uchikawa", teamSlug: "furinkazan", games: 24, firsts: 4, seconds: 7, thirds: 5, fourths: 8, points: -213.8, bestScore: 76700 },
    { playerId: "nagai", teamSlug: "furinkazan", games: 20, firsts: 2, seconds: 4, thirds: 6, fourths: 8, points: -368.4, bestScore: 54600 },
    { playerId: "mizuhara", teamSlug: "pirates", games: 21, firsts: 2, seconds: 8, thirds: 9, fourths: 2, points: -72.8, bestScore: 72100 },
    { playerId: "kurosawa", teamSlug: "raiden", games: 20, firsts: 2, seconds: 6, thirds: 6, fourths: 6, points: -295.5, bestScore: 42500 },
    { playerId: "shimoishi", teamSlug: "beast-x", games: 24, firsts: 4, seconds: 7, thirds: 5, fourths: 8, points: -157.2, bestScore: 51100 },
    { playerId: "sonoda", teamSlug: "drivens", games: 24, firsts: 6, seconds: 3, thirds: 7, fourths: 8, points: -80.1, bestScore: 84800 },
    { playerId: "ishii", teamSlug: "earth-jets", games: 23, firsts: 4, seconds: 4, thirds: 6, fourths: 9, points: -356.1, bestScore: 63500 },
    { playerId: "hinata", teamSlug: "abemas", games: 18, firsts: 3, seconds: 0, thirds: 8, fourths: 7, points: -345.9, bestScore: 84600 },
    { playerId: "hagiwara", teamSlug: "raiden", games: 22, firsts: 1, seconds: 5, thirds: 6, fourths: 10, points: -586.4, bestScore: 54200 },
  ] satisfies RegularSeasonPlayerStats[],
  openingResults: [
    { game: 1, winnerId: "aikawa", winnerTeamSlug: "earth-jets", points: 58.0 },
    { game: 2, winnerId: "asakura_koshin", winnerTeamSlug: "pirates", points: 54.7 },
  ] satisfies RegularSeasonMatchResult[],
  latestResults: [
    { game: 1, winnerId: "suzuki-y", winnerTeamSlug: "pirates", points: 64.9 },
    { game: 2, winnerId: "takeuchi", winnerTeamSlug: "phoenix", points: 92.2 },
    { game: 3, winnerId: "asakura_koshin", winnerTeamSlug: "pirates", points: 58.9 },
    { game: 4, winnerId: "matsumoto", winnerTeamSlug: "abemas", points: 55.0 },
  ] satisfies RegularSeasonMatchResult[],
  upcomingMatches,
} as const;

export function getRegularPlayerStats(playerId: string): RegularSeasonPlayerStats | undefined {
  return REGULAR_2026_27.playerStats.find((stats) => stats.playerId === playerId);
}
