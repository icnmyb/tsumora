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

const COMPLETED_THROUGH = "2026-12-17";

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
  gamesPlayed: 212,
  totalGames: 300,
  summary:
    "大和証券Mリーグ2026-27は12月17日終了時点で212試合を消化。東城りお、仲林圭、竹内元太、瀬戸熊直樹が同日のトップを獲得し、赤坂ドリブンズが514.0ptで暫定首位に立った。",
  standings: [
    { rank: 1, teamSlug: "drivens", points: 514.0, gamesPlayed: 84, gamesTotal: 120, firsts: 29, bestScore: 84800 },
    { rank: 2, teamSlug: "sakura-knights", points: 389.7, gamesPlayed: 86, gamesTotal: 120, firsts: 30, bestScore: 72100 },
    { rank: 3, teamSlug: "phoenix", points: 299.6, gamesPlayed: 86, gamesTotal: 120, firsts: 20, bestScore: 86700 },
    { rank: 4, teamSlug: "raiden", points: 202.2, gamesPlayed: 84, gamesTotal: 120, firsts: 23, bestScore: 98500 },
    { rank: 5, teamSlug: "earth-jets", points: -3.9, gamesPlayed: 84, gamesTotal: 120, firsts: 21, bestScore: 80700 },
    { rank: 6, teamSlug: "konami", points: -29.3, gamesPlayed: 84, gamesTotal: 120, firsts: 23, bestScore: 64400 },
    { rank: 7, teamSlug: "pirates", points: -74.7, gamesPlayed: 84, gamesTotal: 120, firsts: 16, bestScore: 80500 },
    { rank: 8, teamSlug: "furinkazan", points: -226.7, gamesPlayed: 84, gamesTotal: 120, firsts: 18, bestScore: 97900 },
    { rank: 9, teamSlug: "beast-x", points: -291.0, gamesPlayed: 86, gamesTotal: 120, firsts: 18, bestScore: 86000 },
    { rank: 10, teamSlug: "abemas", points: -779.9, gamesPlayed: 86, gamesTotal: 120, firsts: 15, bestScore: 84600 },
  ] satisfies RegularSeasonStanding[],
  playerStats: [
    { playerId: "setokuma", teamSlug: "raiden", games: 22, firsts: 10, seconds: 4, thirds: 7, fourths: 1, points: 495.1, bestScore: 81900 },
    { playerId: "honda", teamSlug: "raiden", games: 24, firsts: 10, seconds: 6, thirds: 7, fourths: 1, points: 551.6, bestScore: 98500 },
    { playerId: "okada", teamSlug: "sakura-knights", games: 19, firsts: 9, seconds: 1, thirds: 1, fourths: 8, points: 99.1, bestScore: 62800 },
    { playerId: "shirinashihama_wataru", teamSlug: "sakura-knights", games: 23, firsts: 8, seconds: 6, thirds: 5, fourths: 4, points: 331.2, bestScore: 72100 },
    { playerId: "hiro-shibata", teamSlug: "earth-jets", games: 27, firsts: 11, seconds: 5, thirds: 8, fourths: 3, points: 418.6, bestScore: 70200 },
    { playerId: "hori", teamSlug: "sakura-knights", games: 24, firsts: 11, seconds: 2, thirds: 3, fourths: 8, points: 220.5, bestScore: 65200 },
    { playerId: "watanabe", teamSlug: "drivens", games: 24, firsts: 12, seconds: 5, thirds: 2, fourths: 5, points: 463.6, bestScore: 59300 },
    { playerId: "daigo", teamSlug: "phoenix", games: 25, firsts: 7, seconds: 8, thirds: 7, fourths: 3, points: 241.5, bestScore: 86700 },
    { playerId: "sasaki", teamSlug: "konami", games: 25, firsts: 8, seconds: 3, thirds: 6, fourths: 8, points: 6.1, bestScore: 62200 },
    { playerId: "takizawa", teamSlug: "konami", games: 23, firsts: 7, seconds: 5, thirds: 3, fourths: 8, points: -72.6, bestScore: 59500 },
    { playerId: "tojo", teamSlug: "beast-x", games: 22, firsts: 5, seconds: 5, thirds: 8, fourths: 4, points: 88.4, bestScore: 86000 },
    { playerId: "sano_hinako", teamSlug: "phoenix", games: 18, firsts: 7, seconds: 3, thirds: 4, fourths: 4, points: 198.2, bestScore: 62400 },
    { playerId: "matsumoto", teamSlug: "abemas", games: 25, firsts: 4, seconds: 11, thirds: 4, fourths: 6, points: -85.9, bestScore: 58200 },
    { playerId: "takamiya", teamSlug: "konami", games: 17, firsts: 4, seconds: 5, thirds: 7, fourths: 1, points: 98.4, bestScore: 64400 },
    { playerId: "taii", teamSlug: "abemas", games: 24, firsts: 5, seconds: 3, thirds: 10, fourths: 6, points: -136.2, bestScore: 81600 },
    { playerId: "nakabayashi", teamSlug: "pirates", games: 22, firsts: 8, seconds: 6, thirds: 3, fourths: 5, points: 210.1, bestScore: 64800 },
    { playerId: "asami", teamSlug: "drivens", games: 17, firsts: 4, seconds: 5, thirds: 4, fourths: 4, points: -40.3, bestScore: 50800 },
    { playerId: "suzuki-t", teamSlug: "drivens", games: 21, firsts: 7, seconds: 3, thirds: 7, fourths: 4, points: 139.6, bestScore: 66500 },
    { playerId: "nikaido-a", teamSlug: "furinkazan", games: 18, firsts: 4, seconds: 3, thirds: 8, fourths: 3, points: -84.9, bestScore: 74700 },
    { playerId: "katsumata", teamSlug: "furinkazan", games: 25, firsts: 8, seconds: 8, thirds: 6, fourths: 3, points: 316.9, bestScore: 97900 },
    { playerId: "kayamori", teamSlug: "phoenix", games: 20, firsts: 4, seconds: 5, thirds: 6, fourths: 5, points: -64.8, bestScore: 51100 },
    { playerId: "suzuki-d", teamSlug: "beast-x", games: 21, firsts: 6, seconds: 5, thirds: 6, fourths: 4, points: 160.2, bestScore: 65200 },
    { playerId: "suzuki-y", teamSlug: "pirates", games: 22, firsts: 2, seconds: 13, thirds: 1, fourths: 6, points: -86.9, bestScore: 54200 },
    { playerId: "shiratori", teamSlug: "abemas", games: 20, firsts: 3, seconds: 6, thirds: 4, fourths: 7, points: -240.2, bestScore: 65900 },
    { playerId: "aikawa", teamSlug: "earth-jets", games: 19, firsts: 3, seconds: 7, thirds: 8, fourths: 1, points: -17.3, bestScore: 45000 },
    { playerId: "nakata", teamSlug: "beast-x", games: 21, firsts: 4, seconds: 3, thirds: 4, fourths: 10, points: -307.7, bestScore: 69300 },
    { playerId: "date", teamSlug: "konami", games: 19, firsts: 4, seconds: 7, thirds: 1, fourths: 7, points: -61.2, bestScore: 56600 },
    { playerId: "asakura_koshin", teamSlug: "pirates", games: 21, firsts: 5, seconds: 6, thirds: 5, fourths: 5, points: -49.9, bestScore: 80500 },
    { playerId: "miura", teamSlug: "earth-jets", games: 17, firsts: 3, seconds: 5, thirds: 4, fourths: 5, points: -128.3, bestScore: 80700 },
    { playerId: "takeuchi", teamSlug: "phoenix", games: 23, firsts: 2, seconds: 10, thirds: 8, fourths: 3, points: -75.3, bestScore: 53500 },
    { playerId: "akutsu", teamSlug: "sakura-knights", games: 20, firsts: 2, seconds: 7, thirds: 4, fourths: 7, points: -261.1, bestScore: 62700 },
    { playerId: "uchikawa", teamSlug: "furinkazan", games: 22, firsts: 4, seconds: 7, thirds: 4, fourths: 7, points: -140.6, bestScore: 76700 },
    { playerId: "nagai", teamSlug: "furinkazan", games: 19, firsts: 2, seconds: 4, thirds: 6, fourths: 7, points: -318.1, bestScore: 54600 },
    { playerId: "mizuhara", teamSlug: "pirates", games: 19, firsts: 1, seconds: 7, thirds: 9, fourths: 2, points: -148.0, bestScore: 72100 },
    { playerId: "kurosawa", teamSlug: "raiden", games: 18, firsts: 2, seconds: 4, thirds: 6, fourths: 6, points: -304.8, bestScore: 42500 },
    { playerId: "shimoishi", teamSlug: "beast-x", games: 22, firsts: 3, seconds: 6, thirds: 5, fourths: 8, points: -231.9, bestScore: 51100 },
    { playerId: "sonoda", teamSlug: "drivens", games: 22, firsts: 6, seconds: 2, thirds: 7, fourths: 7, points: -48.9, bestScore: 84800 },
    { playerId: "ishii", teamSlug: "earth-jets", games: 21, firsts: 4, seconds: 4, thirds: 5, fourths: 8, points: -276.9, bestScore: 63500 },
    { playerId: "hinata", teamSlug: "abemas", games: 17, firsts: 3, seconds: 0, thirds: 7, fourths: 7, points: -317.6, bestScore: 84600 },
    { playerId: "hagiwara", teamSlug: "raiden", games: 20, firsts: 1, seconds: 5, thirds: 4, fourths: 10, points: -539.7, bestScore: 54200 },
  ] satisfies RegularSeasonPlayerStats[],
  openingResults: [
    { game: 1, winnerId: "aikawa", winnerTeamSlug: "earth-jets", points: 58.0 },
    { game: 2, winnerId: "asakura_koshin", winnerTeamSlug: "pirates", points: 54.7 },
  ] satisfies RegularSeasonMatchResult[],
  latestResults: [
    { game: 1, winnerId: "tojo", winnerTeamSlug: "beast-x", points: 71.7 },
    { game: 2, winnerId: "nakabayashi", winnerTeamSlug: "pirates", points: 62.3 },
    { game: 3, winnerId: "takeuchi", winnerTeamSlug: "phoenix", points: 65.8 },
    { game: 4, winnerId: "setokuma", winnerTeamSlug: "raiden", points: 63.4 },
  ] satisfies RegularSeasonMatchResult[],
  upcomingMatches,
} as const;

export function getRegularPlayerStats(playerId: string): RegularSeasonPlayerStats | undefined {
  return REGULAR_2026_27.playerStats.find((stats) => stats.playerId === playerId);
}
