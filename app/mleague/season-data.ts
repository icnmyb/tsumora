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

const COMPLETED_THROUGH = "2026-12-22";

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
  gamesPlayed: 224,
  totalGames: 300,
  summary:
    "大和証券Mリーグ2026-27は12月22日終了時点で224試合を消化。竹内元太、松本吉弘、三浦智博、瑞原明奈が同日のトップを獲得し、赤坂ドリブンズが515.1ptで暫定首位に立った。",
  standings: [
    { rank: 1, teamSlug: "drivens", points: 515.1, gamesPlayed: 88, gamesTotal: 120, firsts: 29, bestScore: 84800 },
    { rank: 2, teamSlug: "phoenix", points: 403.8, gamesPlayed: 90, gamesTotal: 120, firsts: 22, bestScore: 86700 },
    { rank: 3, teamSlug: "sakura-knights", points: 252.6, gamesPlayed: 90, gamesTotal: 120, firsts: 30, bestScore: 72100 },
    { rank: 4, teamSlug: "raiden", points: 212.4, gamesPlayed: 90, gamesTotal: 120, firsts: 24, bestScore: 98500 },
    { rank: 5, teamSlug: "earth-jets", points: 113.2, gamesPlayed: 90, gamesTotal: 120, firsts: 24, bestScore: 94800 },
    { rank: 6, teamSlug: "konami", points: -35.2, gamesPlayed: 90, gamesTotal: 120, firsts: 24, bestScore: 100900 },
    { rank: 7, teamSlug: "pirates", points: -132.4, gamesPlayed: 90, gamesTotal: 120, firsts: 18, bestScore: 88000 },
    { rank: 8, teamSlug: "beast-x", points: -271.9, gamesPlayed: 90, gamesTotal: 120, firsts: 19, bestScore: 86000 },
    { rank: 9, teamSlug: "furinkazan", points: -331.5, gamesPlayed: 88, gamesTotal: 120, firsts: 18, bestScore: 97900 },
    { rank: 10, teamSlug: "abemas", points: -726.1, gamesPlayed: 90, gamesTotal: 120, firsts: 17, bestScore: 99000 },
  ] satisfies RegularSeasonStanding[],
  playerStats: [
    { playerId: "setokuma", teamSlug: "raiden", games: 24, firsts: 10, seconds: 5, thirds: 8, fourths: 1, points: 485.4, bestScore: 81900 },
    { playerId: "honda", teamSlug: "raiden", games: 26, firsts: 11, seconds: 6, thirds: 8, fourths: 1, points: 583.4, bestScore: 98500 },
    { playerId: "okada", teamSlug: "sakura-knights", games: 20, firsts: 9, seconds: 1, thirds: 1, fourths: 9, points: 52.6, bestScore: 62800 },
    { playerId: "shirinashihama_wataru", teamSlug: "sakura-knights", games: 24, firsts: 8, seconds: 6, thirds: 5, fourths: 5, points: 278.6, bestScore: 72100 },
    { playerId: "hiro-shibata", teamSlug: "earth-jets", games: 29, firsts: 11, seconds: 5, thirds: 10, fourths: 3, points: 375.8, bestScore: 70200 },
    { playerId: "hori", teamSlug: "sakura-knights", games: 26, firsts: 11, seconds: 3, thirds: 3, fourths: 9, points: 182.5, bestScore: 65200 },
    { playerId: "watanabe", teamSlug: "drivens", games: 26, firsts: 12, seconds: 6, thirds: 3, fourths: 5, points: 456.4, bestScore: 59300 },
    { playerId: "daigo", teamSlug: "phoenix", games: 26, firsts: 7, seconds: 9, thirds: 7, fourths: 3, points: 248.2, bestScore: 86700 },
    { playerId: "sasaki", teamSlug: "konami", games: 27, firsts: 9, seconds: 3, thirds: 6, fourths: 9, points: 16.8, bestScore: 100900 },
    { playerId: "takizawa", teamSlug: "konami", games: 24, firsts: 7, seconds: 6, thirds: 3, fourths: 8, points: -63.3, bestScore: 59500 },
    { playerId: "tojo", teamSlug: "beast-x", games: 23, firsts: 6, seconds: 5, thirds: 8, fourths: 4, points: 144.4, bestScore: 86000 },
    { playerId: "sano_hinako", teamSlug: "phoenix", games: 18, firsts: 7, seconds: 3, thirds: 4, fourths: 4, points: 198.2, bestScore: 62400 },
    { playerId: "matsumoto", teamSlug: "abemas", games: 26, firsts: 5, seconds: 11, thirds: 4, fourths: 6, points: -24.8, bestScore: 58200 },
    { playerId: "takamiya", teamSlug: "konami", games: 18, firsts: 4, seconds: 5, thirds: 8, fourths: 1, points: 82.4, bestScore: 64400 },
    { playerId: "taii", teamSlug: "abemas", games: 26, firsts: 6, seconds: 3, thirds: 11, fourths: 6, points: -97.7, bestScore: 99000 },
    { playerId: "nakabayashi", teamSlug: "pirates", games: 24, firsts: 9, seconds: 6, thirds: 3, fourths: 6, points: 192.4, bestScore: 88000 },
    { playerId: "asami", teamSlug: "drivens", games: 17, firsts: 4, seconds: 5, thirds: 4, fourths: 4, points: -40.3, bestScore: 50800 },
    { playerId: "suzuki-t", teamSlug: "drivens", games: 22, firsts: 7, seconds: 4, thirds: 7, fourths: 4, points: 137.6, bestScore: 66500 },
    { playerId: "nikaido-a", teamSlug: "furinkazan", games: 20, firsts: 4, seconds: 4, thirds: 8, fourths: 4, points: -115.9, bestScore: 74700 },
    { playerId: "katsumata", teamSlug: "furinkazan", games: 25, firsts: 8, seconds: 8, thirds: 6, fourths: 3, points: 316.9, bestScore: 97900 },
    { playerId: "kayamori", teamSlug: "phoenix", games: 21, firsts: 4, seconds: 5, thirds: 6, fourths: 6, points: -117.6, bestScore: 51100 },
    { playerId: "suzuki-d", teamSlug: "beast-x", games: 23, firsts: 6, seconds: 6, thirds: 6, fourths: 5, points: 105.6, bestScore: 65200 },
    { playerId: "suzuki-y", teamSlug: "pirates", games: 24, firsts: 2, seconds: 13, thirds: 2, fourths: 7, points: -158.8, bestScore: 54200 },
    { playerId: "shiratori", teamSlug: "abemas", games: 21, firsts: 3, seconds: 6, thirds: 4, fourths: 8, points: -286.0, bestScore: 65900 },
    { playerId: "aikawa", teamSlug: "earth-jets", games: 21, firsts: 4, seconds: 7, thirds: 9, fourths: 1, points: 32.5, bestScore: 94800 },
    { playerId: "nakata", teamSlug: "beast-x", games: 21, firsts: 4, seconds: 3, thirds: 4, fourths: 10, points: -307.7, bestScore: 69300 },
    { playerId: "date", teamSlug: "konami", games: 21, firsts: 4, seconds: 8, thirds: 2, fourths: 7, points: -71.1, bestScore: 56600 },
    { playerId: "asakura_koshin", teamSlug: "pirates", games: 22, firsts: 5, seconds: 6, thirds: 5, fourths: 6, points: -94.6, bestScore: 80500 },
    { playerId: "miura", teamSlug: "earth-jets", games: 19, firsts: 5, seconds: 5, thirds: 4, fourths: 5, points: -18.2, bestScore: 80700 },
    { playerId: "takeuchi", teamSlug: "phoenix", games: 25, firsts: 4, seconds: 10, thirds: 8, fourths: 3, points: 75.0, bestScore: 72300 },
    { playerId: "akutsu", teamSlug: "sakura-knights", games: 20, firsts: 2, seconds: 7, thirds: 4, fourths: 7, points: -261.1, bestScore: 62700 },
    { playerId: "uchikawa", teamSlug: "furinkazan", games: 23, firsts: 4, seconds: 7, thirds: 5, fourths: 7, points: -164.1, bestScore: 76700 },
    { playerId: "nagai", teamSlug: "furinkazan", games: 20, firsts: 2, seconds: 4, thirds: 6, fourths: 8, points: -368.4, bestScore: 54600 },
    { playerId: "mizuhara", teamSlug: "pirates", games: 20, firsts: 2, seconds: 7, thirds: 9, fourths: 2, points: -71.4, bestScore: 72100 },
    { playerId: "kurosawa", teamSlug: "raiden", games: 19, firsts: 2, seconds: 5, thirds: 6, fourths: 6, points: -289.8, bestScore: 42500 },
    { playerId: "shimoishi", teamSlug: "beast-x", games: 23, firsts: 3, seconds: 7, thirds: 5, fourths: 8, points: -214.2, bestScore: 51100 },
    { playerId: "sonoda", teamSlug: "drivens", games: 23, firsts: 6, seconds: 3, thirds: 7, fourths: 7, points: -38.6, bestScore: 84800 },
    { playerId: "ishii", teamSlug: "earth-jets", games: 21, firsts: 4, seconds: 4, thirds: 5, fourths: 8, points: -276.9, bestScore: 63500 },
    { playerId: "hinata", teamSlug: "abemas", games: 17, firsts: 3, seconds: 0, thirds: 7, fourths: 7, points: -317.6, bestScore: 84600 },
    { playerId: "hagiwara", teamSlug: "raiden", games: 21, firsts: 1, seconds: 5, thirds: 5, fourths: 10, points: -566.6, bestScore: 54200 },
  ] satisfies RegularSeasonPlayerStats[],
  openingResults: [
    { game: 1, winnerId: "aikawa", winnerTeamSlug: "earth-jets", points: 58.0 },
    { game: 2, winnerId: "asakura_koshin", winnerTeamSlug: "pirates", points: 54.7 },
  ] satisfies RegularSeasonMatchResult[],
  latestResults: [
    { game: 1, winnerId: "takeuchi", winnerTeamSlug: "phoenix", points: 58.0 },
    { game: 2, winnerId: "matsumoto", winnerTeamSlug: "abemas", points: 61.1 },
    { game: 3, winnerId: "miura", winnerTeamSlug: "earth-jets", points: 58.4 },
    { game: 4, winnerId: "mizuhara", winnerTeamSlug: "pirates", points: 76.6 },
  ] satisfies RegularSeasonMatchResult[],
  upcomingMatches,
} as const;

export function getRegularPlayerStats(playerId: string): RegularSeasonPlayerStats | undefined {
  return REGULAR_2026_27.playerStats.find((stats) => stats.playerId === playerId);
}
