import { MatchData, FixtureEvent, FixtureStatistic, Standing, LeagueInfo, LineupTeam, KnockoutFixture } from "@/types/api";
import { mockMatches, mockLiveMatches, mockEvents, mockStats, mockStandings, mockLeagues, mockKnockout } from "./mockData";

const BASE_URL = "https://v3.football.api-sports.io";
const API_KEY = process.env.NEXT_PUBLIC_API_FOOTBALL_KEY || "";

/** Detect current season — if month >= August use current year, else previous year */
export function getCurrentSeason(): number {
  const now = new Date();
  return now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
}

async function apiFetch<T>(endpoint: string, revalidate = 60): Promise<T | null> {
  if (!API_KEY) return null;
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { "x-apisports-key": API_KEY },
      next: { revalidate },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.errors && Object.keys(data.errors).length > 0) return null;
    return data.response ?? null;
  } catch {
    return null;
  }
}

export async function getLiveFixtures(): Promise<MatchData[]> {
  const data = await apiFetch<MatchData[]>("/fixtures?live=all", 30);
  return data ?? mockLiveMatches;
}

export async function getTodayFixtures(): Promise<MatchData[]> {
  const today = new Date().toISOString().split("T")[0];
  const data = await apiFetch<MatchData[]>(`/fixtures?date=${today}`, 120);
  return data ?? mockMatches;
}

export async function getFixturesByDate(date: string): Promise<MatchData[]> {
  const data = await apiFetch<MatchData[]>(`/fixtures?date=${date}`, 120);
  return data ?? mockMatches.filter(() => true); // return all mock for any date
}

export async function getFixturesByDateRange(from: string, to: string): Promise<MatchData[]> {
  // API-Football supports from/to params
  const data = await apiFetch<MatchData[]>(`/fixtures?from=${from}&to=${to}&timezone=UTC`, 300);
  return data ?? mockMatches;
}

export async function getFixtureById(id: number): Promise<MatchData | null> {
  const data = await apiFetch<MatchData[]>(`/fixtures?id=${id}`, 30);
  return data?.[0] ?? mockMatches.find(m => m.fixture.id === id) ?? mockMatches[0];
}

export async function getFixtureEvents(fixtureId: number): Promise<FixtureEvent[]> {
  const data = await apiFetch<FixtureEvent[]>(`/fixtures/events?fixture=${fixtureId}`, 30);
  return data ?? mockEvents;
}

export async function getFixtureStatistics(fixtureId: number): Promise<FixtureStatistic[]> {
  const data = await apiFetch<FixtureStatistic[]>(`/fixtures/statistics?fixture=${fixtureId}`, 60);
  return data ?? mockStats;
}

export async function getFixtureLineups(fixtureId: number): Promise<LineupTeam[]> {
  const data = await apiFetch<LineupTeam[]>(`/fixtures/lineups?fixture=${fixtureId}`, 60);
  return data ?? [];
}

export async function getLeagues(): Promise<LeagueInfo[]> {
  const data = await apiFetch<LeagueInfo[]>("/leagues?current=true", 3600);
  return data ?? mockLeagues;
}

export async function getStandings(leagueId: number): Promise<Standing[]> {
  const season = getCurrentSeason();
  // Try current season first, fallback to previous
  let data = await apiFetch<Array<{ league: { standings: Standing[][] } }>>(
    `/standings?league=${leagueId}&season=${season}`, 3600
  );
  if (!data || data.length === 0) {
    data = await apiFetch<Array<{ league: { standings: Standing[][] } }>>(
      `/standings?league=${leagueId}&season=${season - 1}`, 3600
    );
  }
  return data?.[0]?.league?.standings?.[0] ?? mockStandings;
}

export async function getKnockoutFixtures(leagueId: number): Promise<KnockoutFixture[]> {
  const season = getCurrentSeason();
  const rounds = ["Round of 16", "Quarter-finals", "Semi-finals", "Final"];
  const allFixtures: MatchData[] = [];

  for (const round of rounds) {
    const data = await apiFetch<MatchData[]>(
      `/fixtures?league=${leagueId}&season=${season}&round=${encodeURIComponent(round)}`, 3600
    );
    if (data) allFixtures.push(...data);
  }

  if (allFixtures.length === 0) return mockKnockout;

  return allFixtures.map(m => ({
    round: m.league.round,
    home: m.teams.home,
    away: m.teams.away,
    homeScore: m.goals.home,
    awayScore: m.goals.away,
    date: m.fixture.date,
    status: m.fixture.status.short,
    fixtureId: m.fixture.id,
  }));
}

export function isApiConfigured(): boolean {
  return !!API_KEY;
}
