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

const COMPLETED_THROUGH = "2026-12-07";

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
  gamesPlayed: 188,
  totalGames: 300,
  summary:
    "大和証券Mリーグ2026-27は12月7日終了時点で188試合を消化。HIRO柴田、鈴木大介、高宮まり、鈴木たろうが同日のトップを獲得し、KADOKAWAサクラナイツが405.3ptで暫定首位に立った。",
  standings: [
    { rank: 1, teamSlug: "sakura-knights", points: 405.3, gamesPlayed: 76, gamesTotal: 120, firsts: 27, bestScore: 72100 },
    { rank: 2, teamSlug: "drivens", points: 375.9, gamesPlayed: 74, gamesTotal: 120, firsts: 25, bestScore: 84800 },
    { rank: 3, teamSlug: "phoenix", points: 274.0, gamesPlayed: 74, gamesTotal: 120, firsts: 17, bestScore: 86700 },
    { rank: 4, teamSlug: "raiden", points: 133.5, gamesPlayed: 76, gamesTotal: 120, firsts: 20, bestScore: 81900 },
    { rank: 5, teamSlug: "earth-jets", points: 116.3, gamesPlayed: 76, gamesTotal: 120, firsts: 20, bestScore: 80700 },
    { rank: 6, teamSlug: "konami", points: -0.8, gamesPlayed: 76, gamesTotal: 120, firsts: 22, bestScore: 64400 },
    { rank: 7, teamSlug: "pirates", points: -155.6, gamesPlayed: 74, gamesTotal: 120, firsts: 13, bestScore: 80500 },
    { rank: 8, teamSlug: "furinkazan", points: -172.2, gamesPlayed: 74, gamesTotal: 120, firsts: 16, bestScore: 97900 },
    { rank: 9, teamSlug: "beast-x", points: -362.4, gamesPlayed: 76, gamesTotal: 120, firsts: 16, bestScore: 86000 },
    { rank: 10, teamSlug: "abemas", points: -614.0, gamesPlayed: 76, gamesTotal: 120, firsts: 13, bestScore: 81600 },
  ] satisfies RegularSeasonStanding[],
  playerStats: [
    { playerId: "setokuma", teamSlug: "raiden", games: 20, firsts: 9, seconds: 4, thirds: 7, fourths: 0, points: 498.7, bestScore: 81900 },
    { playerId: "honda", teamSlug: "raiden", games: 22, firsts: 9, seconds: 6, thirds: 6, fourths: 1, points: 473.7, bestScore: 62300 },
    { playerId: "okada", teamSlug: "sakura-knights", games: 17, firsts: 9, seconds: 1, thirds: 1, fourths: 6, points: 212.8, bestScore: 62800 },
    { playerId: "shirinashihama_wataru", teamSlug: "sakura-knights", games: 20, firsts: 7, seconds: 5, thirds: 4, fourths: 4, points: 273.7, bestScore: 72100 },
    { playerId: "hiro-shibata", teamSlug: "earth-jets", games: 24, firsts: 10, seconds: 5, thirds: 7, fourths: 2, points: 421.4, bestScore: 70200 },
    { playerId: "hori", teamSlug: "sakura-knights", games: 21, firsts: 9, seconds: 2, thirds: 2, fourths: 8, points: 133.4, bestScore: 65200 },
    { playerId: "watanabe", teamSlug: "drivens", games: 21, firsts: 10, seconds: 4, thirds: 2, fourths: 5, points: 321.1, bestScore: 55800 },
    { playerId: "daigo", teamSlug: "phoenix", games: 21, firsts: 6, seconds: 8, thirds: 5, fourths: 2, points: 275.0, bestScore: 86700 },
    { playerId: "sasaki", teamSlug: "konami", games: 23, firsts: 8, seconds: 2, thirds: 6, fourths: 7, points: 38.2, bestScore: 62200 },
    { playerId: "takizawa", teamSlug: "konami", games: 20, firsts: 6, seconds: 4, thirds: 2, fourths: 8, points: -114.3, bestScore: 59500 },
    { playerId: "tojo", teamSlug: "beast-x", games: 20, firsts: 4, seconds: 5, thirds: 7, fourths: 4, points: 41.0, bestScore: 86000 },
    { playerId: "sano_hinako", teamSlug: "phoenix", games: 14, firsts: 6, seconds: 2, thirds: 3, fourths: 3, points: 207.1, bestScore: 62400 },
    { playerId: "matsumoto", teamSlug: "abemas", games: 23, firsts: 4, seconds: 11, thirds: 3, fourths: 5, points: -35.3, bestScore: 58200 },
    { playerId: "takamiya", teamSlug: "konami", games: 16, firsts: 4, seconds: 4, thirds: 7, fourths: 1, points: 89.6, bestScore: 64400 },
    { playerId: "taii", teamSlug: "abemas", games: 22, firsts: 5, seconds: 3, thirds: 9, fourths: 5, points: -58.0, bestScore: 81600 },
    { playerId: "nakabayashi", teamSlug: "pirates", games: 19, firsts: 6, seconds: 6, thirds: 3, fourths: 4, points: 138.3, bestScore: 48700 },
    { playerId: "asami", teamSlug: "drivens", games: 14, firsts: 4, seconds: 4, thirds: 3, fourths: 3, points: 45.1, bestScore: 50800 },
    { playerId: "suzuki-t", teamSlug: "drivens", games: 18, firsts: 6, seconds: 2, thirds: 6, fourths: 4, points: 110.0, bestScore: 66500 },
    { playerId: "nikaido-a", teamSlug: "furinkazan", games: 17, firsts: 4, seconds: 3, thirds: 7, fourths: 3, points: -63.1, bestScore: 74700 },
    { playerId: "katsumata", teamSlug: "furinkazan", games: 21, firsts: 7, seconds: 7, thirds: 5, fourths: 2, points: 319.1, bestScore: 97900 },
    { playerId: "kayamori", teamSlug: "phoenix", games: 18, firsts: 4, seconds: 4, thirds: 5, fourths: 5, points: -56.2, bestScore: 51100 },
    { playerId: "suzuki-d", teamSlug: "beast-x", games: 19, firsts: 5, seconds: 5, thirds: 5, fourths: 4, points: 107.3, bestScore: 65200 },
    { playerId: "suzuki-y", teamSlug: "pirates", games: 20, firsts: 2, seconds: 12, thirds: 1, fourths: 5, points: -49.1, bestScore: 54200 },
    { playerId: "shiratori", teamSlug: "abemas", games: 17, firsts: 2, seconds: 6, thirds: 3, fourths: 6, points: -224.8, bestScore: 39300 },
    { playerId: "aikawa", teamSlug: "earth-jets", games: 18, firsts: 3, seconds: 6, thirds: 8, fourths: 1, points: -27.7, bestScore: 45000 },
    { playerId: "nakata", teamSlug: "beast-x", games: 18, firsts: 4, seconds: 2, thirds: 3, fourths: 9, points: -268.5, bestScore: 69300 },
    { playerId: "date", teamSlug: "konami", games: 17, firsts: 4, seconds: 6, thirds: 1, fourths: 6, points: -14.3, bestScore: 56600 },
    { playerId: "asakura_koshin", teamSlug: "pirates", games: 19, firsts: 5, seconds: 4, thirds: 5, fourths: 5, points: -64.2, bestScore: 80500 },
    { playerId: "miura", teamSlug: "earth-jets", games: 15, firsts: 3, seconds: 4, thirds: 4, fourths: 4, points: -82.3, bestScore: 80700 },
    { playerId: "takeuchi", teamSlug: "phoenix", games: 21, firsts: 1, seconds: 9, thirds: 8, fourths: 3, points: -151.9, bestScore: 53500 },
    { playerId: "akutsu", teamSlug: "sakura-knights", games: 18, firsts: 2, seconds: 6, thirds: 4, fourths: 6, points: -214.6, bestScore: 62700 },
    { playerId: "uchikawa", teamSlug: "furinkazan", games: 18, firsts: 3, seconds: 6, thirds: 3, fourths: 6, points: -150.3, bestScore: 68100 },
    { playerId: "nagai", teamSlug: "furinkazan", games: 18, firsts: 2, seconds: 4, thirds: 6, fourths: 6, points: -277.9, bestScore: 54600 },
    { playerId: "mizuhara", teamSlug: "pirates", games: 16, firsts: 0, seconds: 7, thirds: 7, fourths: 2, points: -180.6, bestScore: 37400 },
    { playerId: "kurosawa", teamSlug: "raiden", games: 17, firsts: 2, seconds: 4, thirds: 6, fourths: 5, points: -246.1, bestScore: 42500 },
    { playerId: "shimoishi", teamSlug: "beast-x", games: 19, firsts: 3, seconds: 5, thirds: 3, fourths: 8, points: -242.2, bestScore: 51100 },
    { playerId: "sonoda", teamSlug: "drivens", games: 21, firsts: 5, seconds: 2, thirds: 7, fourths: 7, points: -100.3, bestScore: 84800 },
    { playerId: "ishii", teamSlug: "earth-jets", games: 19, firsts: 4, seconds: 4, thirds: 4, fourths: 7, points: -195.1, bestScore: 63500 },
    { playerId: "hinata", teamSlug: "abemas", games: 14, firsts: 2, seconds: 0, thirds: 7, fourths: 5, points: -295.9, bestScore: 66800 },
    { playerId: "hagiwara", teamSlug: "raiden", games: 17, firsts: 0, seconds: 4, thirds: 3, fourths: 10, points: -592.8, bestScore: 54200 },
  ] satisfies RegularSeasonPlayerStats[],
  openingResults: [
    { game: 1, winnerId: "aikawa", winnerTeamSlug: "earth-jets", points: 58.0 },
    { game: 2, winnerId: "asakura_koshin", winnerTeamSlug: "pirates", points: 54.7 },
  ] satisfies RegularSeasonMatchResult[],
  latestResults: [
    { game: 1, winnerId: "hiro-shibata", winnerTeamSlug: "earth-jets", points: 70.2 },
    { game: 2, winnerId: "takamiya", winnerTeamSlug: "konami", points: 64.4 },
    { game: 3, winnerId: "suzuki-d", winnerTeamSlug: "beast-x", points: 65.2 },
    { game: 4, winnerId: "suzuki-t", winnerTeamSlug: "drivens", points: 62.7 },
  ] satisfies RegularSeasonMatchResult[],
  upcomingMatches,
} as const;

export function getRegularPlayerStats(playerId: string): RegularSeasonPlayerStats | undefined {
  return REGULAR_2026_27.playerStats.find((stats) => stats.playerId === playerId);
}
