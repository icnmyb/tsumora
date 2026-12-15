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

const COMPLETED_THROUGH = "2026-12-14";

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
  gamesPlayed: 204,
  totalGames: 300,
  summary:
    "大和証券Mリーグ2026-27は12月14日終了時点で204試合を消化。滝沢和典、HIRO柴田、堀慎吾、白鳥翔が同日のトップを獲得し、赤坂ドリブンズが496.4ptで暫定首位に立った。",
  standings: [
    { rank: 1, teamSlug: "drivens", points: 496.4, gamesPlayed: 82, gamesTotal: 120, firsts: 29, bestScore: 84800 },
    { rank: 2, teamSlug: "sakura-knights", points: 390.7, gamesPlayed: 82, gamesTotal: 120, firsts: 29, bestScore: 72100 },
    { rank: 3, teamSlug: "phoenix", points: 235.9, gamesPlayed: 82, gamesTotal: 120, firsts: 19, bestScore: 86700 },
    { rank: 4, teamSlug: "raiden", points: 116.1, gamesPlayed: 80, gamesTotal: 120, firsts: 21, bestScore: 98500 },
    { rank: 5, teamSlug: "earth-jets", points: 98.0, gamesPlayed: 82, gamesTotal: 120, firsts: 21, bestScore: 80700 },
    { rank: 6, teamSlug: "konami", points: -24.6, gamesPlayed: 82, gamesTotal: 120, firsts: 23, bestScore: 64400 },
    { rank: 7, teamSlug: "pirates", points: -140.5, gamesPlayed: 82, gamesTotal: 120, firsts: 15, bestScore: 80500 },
    { rank: 8, teamSlug: "furinkazan", points: -185.4, gamesPlayed: 80, gamesTotal: 120, firsts: 17, bestScore: 97900 },
    { rank: 9, teamSlug: "beast-x", points: -395.9, gamesPlayed: 82, gamesTotal: 120, firsts: 16, bestScore: 86000 },
    { rank: 10, teamSlug: "abemas", points: -590.7, gamesPlayed: 82, gamesTotal: 120, firsts: 15, bestScore: 84600 },
  ] satisfies RegularSeasonStanding[],
  playerStats: [
    { playerId: "setokuma", teamSlug: "raiden", games: 21, firsts: 9, seconds: 4, thirds: 7, fourths: 1, points: 431.7, bestScore: 81900 },
    { playerId: "honda", teamSlug: "raiden", games: 23, firsts: 10, seconds: 6, thirds: 6, fourths: 1, points: 572.2, bestScore: 98500 },
    { playerId: "okada", teamSlug: "sakura-knights", games: 18, firsts: 9, seconds: 1, thirds: 1, fourths: 7, points: 159.4, bestScore: 62800 },
    { playerId: "shirinashihama_wataru", teamSlug: "sakura-knights", games: 22, firsts: 7, seconds: 6, thirds: 5, fourths: 4, points: 264.0, bestScore: 72100 },
    { playerId: "hiro-shibata", teamSlug: "earth-jets", games: 26, firsts: 11, seconds: 5, thirds: 8, fourths: 2, points: 468.1, bestScore: 70200 },
    { playerId: "hori", teamSlug: "sakura-knights", games: 23, firsts: 11, seconds: 2, thirds: 2, fourths: 8, points: 238.8, bestScore: 65200 },
    { playerId: "watanabe", teamSlug: "drivens", games: 23, firsts: 12, seconds: 4, thirds: 2, fourths: 5, points: 450.4, bestScore: 59300 },
    { playerId: "daigo", teamSlug: "phoenix", games: 24, firsts: 7, seconds: 8, thirds: 6, fourths: 3, points: 262.1, bestScore: 86700 },
    { playerId: "sasaki", teamSlug: "konami", games: 25, firsts: 8, seconds: 3, thirds: 6, fourths: 8, points: 6.1, bestScore: 62200 },
    { playerId: "takizawa", teamSlug: "konami", games: 22, firsts: 7, seconds: 5, thirds: 2, fourths: 8, points: -51.6, bestScore: 59500 },
    { playerId: "tojo", teamSlug: "beast-x", games: 21, firsts: 4, seconds: 5, thirds: 8, fourths: 4, points: 16.7, bestScore: 86000 },
    { playerId: "sano_hinako", teamSlug: "phoenix", games: 17, firsts: 7, seconds: 2, thirds: 4, fourths: 4, points: 189.8, bestScore: 62400 },
    { playerId: "matsumoto", teamSlug: "abemas", games: 24, firsts: 4, seconds: 11, thirds: 4, fourths: 5, points: -29.0, bestScore: 58200 },
    { playerId: "takamiya", teamSlug: "konami", games: 17, firsts: 4, seconds: 5, thirds: 7, fourths: 1, points: 98.4, bestScore: 64400 },
    { playerId: "taii", teamSlug: "abemas", games: 23, firsts: 5, seconds: 3, thirds: 9, fourths: 6, points: -114.1, bestScore: 81600 },
    { playerId: "nakabayashi", teamSlug: "pirates", games: 21, firsts: 7, seconds: 6, thirds: 3, fourths: 5, points: 147.8, bestScore: 64800 },
    { playerId: "asami", teamSlug: "drivens", games: 16, firsts: 4, seconds: 4, thirds: 4, fourths: 4, points: -44.7, bestScore: 50800 },
    { playerId: "suzuki-t", teamSlug: "drivens", games: 21, firsts: 7, seconds: 3, thirds: 7, fourths: 4, points: 139.6, bestScore: 66500 },
    { playerId: "nikaido-a", teamSlug: "furinkazan", games: 18, firsts: 4, seconds: 3, thirds: 8, fourths: 3, points: -84.9, bestScore: 74700 },
    { playerId: "katsumata", teamSlug: "furinkazan", games: 23, firsts: 7, seconds: 8, thirds: 6, fourths: 2, points: 317.2, bestScore: 97900 },
    { playerId: "kayamori", teamSlug: "phoenix", games: 19, firsts: 4, seconds: 4, thirds: 6, fourths: 5, points: -74.9, bestScore: 51100 },
    { playerId: "suzuki-d", teamSlug: "beast-x", games: 20, firsts: 5, seconds: 5, thirds: 6, fourths: 4, points: 99.9, bestScore: 65200 },
    { playerId: "suzuki-y", teamSlug: "pirates", games: 22, firsts: 2, seconds: 13, thirds: 1, fourths: 6, points: -86.9, bestScore: 54200 },
    { playerId: "shiratori", teamSlug: "abemas", games: 19, firsts: 3, seconds: 6, thirds: 4, fourths: 6, points: -189.2, bestScore: 65900 },
    { playerId: "aikawa", teamSlug: "earth-jets", games: 19, firsts: 3, seconds: 7, thirds: 8, fourths: 1, points: -17.3, bestScore: 45000 },
    { playerId: "nakata", teamSlug: "beast-x", games: 20, firsts: 4, seconds: 3, thirds: 3, fourths: 10, points: -294.2, bestScore: 69300 },
    { playerId: "date", teamSlug: "konami", games: 18, firsts: 4, seconds: 6, thirds: 1, fourths: 7, points: -77.5, bestScore: 56600 },
    { playerId: "asakura_koshin", teamSlug: "pirates", games: 20, firsts: 5, seconds: 5, thirds: 5, fourths: 5, points: -53.4, bestScore: 80500 },
    { playerId: "miura", teamSlug: "earth-jets", games: 16, firsts: 3, seconds: 5, thirds: 4, fourths: 4, points: -75.9, bestScore: 80700 },
    { playerId: "takeuchi", teamSlug: "phoenix", games: 22, firsts: 1, seconds: 10, thirds: 8, fourths: 3, points: -141.1, bestScore: 53500 },
    { playerId: "akutsu", teamSlug: "sakura-knights", games: 19, firsts: 2, seconds: 6, thirds: 4, fourths: 7, points: -271.5, bestScore: 62700 },
    { playerId: "uchikawa", teamSlug: "furinkazan", games: 20, firsts: 4, seconds: 6, thirds: 4, fourths: 6, points: -99.6, bestScore: 76700 },
    { playerId: "nagai", teamSlug: "furinkazan", games: 19, firsts: 2, seconds: 4, thirds: 6, fourths: 7, points: -318.1, bestScore: 54600 },
    { playerId: "mizuhara", teamSlug: "pirates", games: 19, firsts: 1, seconds: 7, thirds: 9, fourths: 2, points: -148.0, bestScore: 72100 },
    { playerId: "kurosawa", teamSlug: "raiden", games: 18, firsts: 2, seconds: 4, thirds: 6, fourths: 6, points: -304.8, bestScore: 42500 },
    { playerId: "shimoishi", teamSlug: "beast-x", games: 21, firsts: 3, seconds: 6, thirds: 4, fourths: 8, points: -218.3, bestScore: 51100 },
    { playerId: "sonoda", teamSlug: "drivens", games: 22, firsts: 6, seconds: 2, thirds: 7, fourths: 7, points: -48.9, bestScore: 84800 },
    { playerId: "ishii", teamSlug: "earth-jets", games: 21, firsts: 4, seconds: 4, thirds: 5, fourths: 8, points: -276.9, bestScore: 63500 },
    { playerId: "hinata", teamSlug: "abemas", games: 16, firsts: 3, seconds: 0, thirds: 7, fourths: 6, points: -258.4, bestScore: 84600 },
    { playerId: "hagiwara", teamSlug: "raiden", games: 18, firsts: 0, seconds: 5, thirds: 3, fourths: 10, points: -583.0, bestScore: 54200 },
  ] satisfies RegularSeasonPlayerStats[],
  openingResults: [
    { game: 1, winnerId: "aikawa", winnerTeamSlug: "earth-jets", points: 58.0 },
    { game: 2, winnerId: "asakura_koshin", winnerTeamSlug: "pirates", points: 54.7 },
  ] satisfies RegularSeasonMatchResult[],
  latestResults: [
    { game: 1, winnerId: "takizawa", winnerTeamSlug: "konami", points: 59.0 },
    { game: 2, winnerId: "hiro-shibata", winnerTeamSlug: "earth-jets", points: 61.1 },
    { game: 3, winnerId: "hori", winnerTeamSlug: "sakura-knights", points: 55.8 },
    { game: 4, winnerId: "shiratori", winnerTeamSlug: "abemas", points: 65.9 },
  ] satisfies RegularSeasonMatchResult[],
  upcomingMatches,
} as const;

export function getRegularPlayerStats(playerId: string): RegularSeasonPlayerStats | undefined {
  return REGULAR_2026_27.playerStats.find((stats) => stats.playerId === playerId);
}
