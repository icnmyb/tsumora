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

const COMPLETED_THROUGH = "2026-12-03";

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
  gamesPlayed: 180,
  totalGames: 300,
  summary:
    "大和証券Mリーグ2026-27は12月3日終了時点で180試合を消化。勝又健志、渡辺太、尻無濱航、佐野ひなこが同日のトップを獲得し、KADOKAWAサクラナイツが528.5ptで暫定首位に立った。",
  standings: [
    { rank: 1, teamSlug: "sakura-knights", points: 528.5, gamesPlayed: 72, gamesTotal: 120, firsts: 27, bestScore: 65200 },
    { rank: 2, teamSlug: "drivens", points: 374.0, gamesPlayed: 72, gamesTotal: 120, firsts: 24, bestScore: 84800 },
    { rank: 3, teamSlug: "phoenix", points: 347.6, gamesPlayed: 72, gamesTotal: 120, firsts: 17, bestScore: 86700 },
    { rank: 4, teamSlug: "raiden", points: 159.5, gamesPlayed: 72, gamesTotal: 120, firsts: 20, bestScore: 81900 },
    { rank: 5, teamSlug: "earth-jets", points: 37.4, gamesPlayed: 72, gamesTotal: 120, firsts: 18, bestScore: 80700 },
    { rank: 6, teamSlug: "konami", points: -14.6, gamesPlayed: 72, gamesTotal: 120, firsts: 21, bestScore: 62200 },
    { rank: 7, teamSlug: "pirates", points: -244.7, gamesPlayed: 72, gamesTotal: 120, firsts: 12, bestScore: 80500 },
    { rank: 8, teamSlug: "beast-x", points: -368.7, gamesPlayed: 72, gamesTotal: 120, firsts: 15, bestScore: 86000 },
    { rank: 9, teamSlug: "furinkazan", points: -338.2, gamesPlayed: 72, gamesTotal: 120, firsts: 14, bestScore: 74700 },
    { rank: 10, teamSlug: "abemas", points: -480.8, gamesPlayed: 72, gamesTotal: 120, firsts: 13, bestScore: 81600 },
  ] satisfies RegularSeasonStanding[],
  playerStats: [
    { playerId: "setokuma", teamSlug: "raiden", games: 18, firsts: 9, seconds: 3, thirds: 6, fourths: 0, points: 505.8, bestScore: 81900 },
    { playerId: "honda", teamSlug: "raiden", games: 21, firsts: 9, seconds: 5, thirds: 6, fourths: 1, points: 454.5, bestScore: 62300 },
    { playerId: "okada", teamSlug: "sakura-knights", games: 16, firsts: 9, seconds: 1, thirds: 1, fourths: 5, points: 274.6, bestScore: 62800 },
    { playerId: "shirinashihama_wataru", teamSlug: "sakura-knights", games: 19, firsts: 7, seconds: 5, thirds: 3, fourths: 4, points: 297.3, bestScore: 72100 },
    { playerId: "hiro-shibata", teamSlug: "earth-jets", games: 23, firsts: 9, seconds: 5, thirds: 7, fourths: 2, points: 351.2, bestScore: 61800 },
    { playerId: "hori", teamSlug: "sakura-knights", games: 19, firsts: 9, seconds: 1, thirds: 2, fourths: 7, points: 171.2, bestScore: 65200 },
    { playerId: "watanabe", teamSlug: "drivens", games: 21, firsts: 10, seconds: 4, thirds: 2, fourths: 5, points: 321.1, bestScore: 55800 },
    { playerId: "daigo", teamSlug: "phoenix", games: 20, firsts: 6, seconds: 8, thirds: 4, fourths: 2, points: 298.5, bestScore: 86700 },
    { playerId: "sasaki", teamSlug: "konami", games: 22, firsts: 8, seconds: 2, thirds: 5, fourths: 7, points: 48.4, bestScore: 62200 },
    { playerId: "takizawa", teamSlug: "konami", games: 19, firsts: 6, seconds: 4, thirds: 2, fourths: 7, points: -55.8, bestScore: 59500 },
    { playerId: "tojo", teamSlug: "beast-x", games: 19, firsts: 4, seconds: 5, thirds: 6, fourths: 4, points: 64.5, bestScore: 86000 },
    { playerId: "sano_hinako", teamSlug: "phoenix", games: 14, firsts: 6, seconds: 2, thirds: 3, fourths: 3, points: 207.1, bestScore: 62400 },
    { playerId: "matsumoto", teamSlug: "abemas", games: 22, firsts: 4, seconds: 11, thirds: 3, fourths: 4, points: 65.4, bestScore: 58200 },
    { playerId: "takamiya", teamSlug: "konami", games: 15, firsts: 3, seconds: 4, thirds: 7, fourths: 1, points: 25.2, bestScore: 40100 },
    { playerId: "taii", teamSlug: "abemas", games: 19, firsts: 5, seconds: 2, thirds: 7, fourths: 5, points: -25.5, bestScore: 81600 },
    { playerId: "nakabayashi", teamSlug: "pirates", games: 18, firsts: 5, seconds: 6, thirds: 3, fourths: 4, points: 64.3, bestScore: 48700 },
    { playerId: "asami", teamSlug: "drivens", games: 14, firsts: 4, seconds: 4, thirds: 3, fourths: 3, points: 45.1, bestScore: 50800 },
    { playerId: "suzuki-t", teamSlug: "drivens", games: 17, firsts: 5, seconds: 2, thirds: 6, fourths: 4, points: 47.3, bestScore: 66500 },
    { playerId: "nikaido-a", teamSlug: "furinkazan", games: 17, firsts: 4, seconds: 3, thirds: 7, fourths: 3, points: -63.1, bestScore: 74700 },
    { playerId: "katsumata", teamSlug: "furinkazan", games: 20, firsts: 6, seconds: 7, thirds: 5, fourths: 2, points: 221.2, bestScore: 74400 },
    { playerId: "kayamori", teamSlug: "phoenix", games: 17, firsts: 4, seconds: 4, thirds: 5, fourths: 4, points: -6.1, bestScore: 51100 },
    { playerId: "suzuki-d", teamSlug: "beast-x", games: 18, firsts: 4, seconds: 5, thirds: 5, fourths: 4, points: 42.1, bestScore: 64700 },
    { playerId: "suzuki-y", teamSlug: "pirates", games: 19, firsts: 2, seconds: 11, thirds: 1, fourths: 5, points: -64.2, bestScore: 54200 },
    { playerId: "shiratori", teamSlug: "abemas", games: 17, firsts: 2, seconds: 6, thirds: 3, fourths: 6, points: -224.8, bestScore: 39300 },
    { playerId: "aikawa", teamSlug: "earth-jets", games: 17, firsts: 3, seconds: 5, thirds: 8, fourths: 1, points: -33.3, bestScore: 45000 },
    { playerId: "nakata", teamSlug: "beast-x", games: 17, firsts: 4, seconds: 2, thirds: 3, fourths: 8, points: -208.6, bestScore: 69300 },
    { playerId: "date", teamSlug: "konami", games: 16, firsts: 4, seconds: 5, thirds: 1, fourths: 6, points: -32.4, bestScore: 56600 },
    { playerId: "asakura_koshin", teamSlug: "pirates", games: 19, firsts: 5, seconds: 4, thirds: 5, fourths: 5, points: -64.2, bestScore: 80500 },
    { playerId: "miura", teamSlug: "earth-jets", games: 14, firsts: 3, seconds: 4, thirds: 4, fourths: 3, points: -21.9, bestScore: 80700 },
    { playerId: "takeuchi", teamSlug: "phoenix", games: 21, firsts: 1, seconds: 9, thirds: 8, fourths: 3, points: -151.9, bestScore: 53500 },
    { playerId: "akutsu", teamSlug: "sakura-knights", games: 18, firsts: 2, seconds: 6, thirds: 4, fourths: 6, points: -214.6, bestScore: 62700 },
    { playerId: "uchikawa", teamSlug: "furinkazan", games: 17, firsts: 2, seconds: 6, thirds: 3, fourths: 6, points: -218.4, bestScore: 46300 },
    { playerId: "nagai", teamSlug: "furinkazan", games: 18, firsts: 2, seconds: 4, thirds: 6, fourths: 6, points: -277.9, bestScore: 54600 },
    { playerId: "mizuhara", teamSlug: "pirates", games: 16, firsts: 0, seconds: 7, thirds: 7, fourths: 2, points: -180.6, bestScore: 37400 },
    { playerId: "kurosawa", teamSlug: "raiden", games: 17, firsts: 2, seconds: 4, thirds: 6, fourths: 5, points: -246.1, bestScore: 42500 },
    { playerId: "shimoishi", teamSlug: "beast-x", games: 18, firsts: 3, seconds: 4, thirds: 3, fourths: 8, points: -266.7, bestScore: 51100 },
    { playerId: "sonoda", teamSlug: "drivens", games: 20, firsts: 5, seconds: 2, thirds: 7, fourths: 6, points: -39.5, bestScore: 84800 },
    { playerId: "ishii", teamSlug: "earth-jets", games: 18, firsts: 3, seconds: 4, thirds: 4, fourths: 7, points: -258.6, bestScore: 42100 },
    { playerId: "hinata", teamSlug: "abemas", games: 14, firsts: 2, seconds: 0, thirds: 7, fourths: 5, points: -295.9, bestScore: 66800 },
    { playerId: "hagiwara", teamSlug: "raiden", games: 16, firsts: 0, seconds: 4, thirds: 2, fourths: 10, points: -554.7, bestScore: 54200 },
  ] satisfies RegularSeasonPlayerStats[],
  openingResults: [
    { game: 1, winnerId: "aikawa", winnerTeamSlug: "earth-jets", points: 58.0 },
    { game: 2, winnerId: "asakura_koshin", winnerTeamSlug: "pirates", points: 54.7 },
  ] satisfies RegularSeasonMatchResult[],
  latestResults: [
    { game: 1, winnerId: "katsumata", winnerTeamSlug: "furinkazan", points: 74.4 },
    { game: 2, winnerId: "watanabe", winnerTeamSlug: "drivens", points: 55.8 },
    { game: 3, winnerId: "shirinashihama_wataru", winnerTeamSlug: "sakura-knights", points: 72.1 },
    { game: 4, winnerId: "sano_hinako", winnerTeamSlug: "phoenix", points: 62.4 },
  ] satisfies RegularSeasonMatchResult[],
  upcomingMatches,
} as const;

export function getRegularPlayerStats(playerId: string): RegularSeasonPlayerStats | undefined {
  return REGULAR_2026_27.playerStats.find((stats) => stats.playerId === playerId);
}
