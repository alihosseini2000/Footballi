export interface Team {
  id: number;
  name: string;
  logo: string;
  winner?: boolean | null;
}

export interface Goals {
  home: number | null;
  away: number | null;
}

export interface Score {
  halftime: Goals;
  fulltime: Goals;
  extratime: Goals;
  penalty: Goals;
}

export interface Fixture {
  id: number;
  referee: string | null;
  timezone: string;
  date: string;
  timestamp: number;
  status: { long: string; short: string; elapsed: number | null };
  venue: { id: number | null; name: string | null; city: string | null };
}

export interface League {
  id: number;
  name: string;
  country: string;
  logo: string;
  flag: string | null;
  season: number;
  round: string;
}

export interface MatchData {
  fixture: Fixture;
  league: League;
  teams: { home: Team; away: Team };
  goals: Goals;
  score: Score;
}

export interface FixtureEvent {
  time: { elapsed: number; extra: number | null };
  team: { id: number; name: string; logo: string };
  player: { id: number; name: string };
  assist: { id: number | null; name: string | null };
  type: string;
  detail: string;
  comments: string | null;
}

export interface TeamStatistic {
  type: string;
  value: string | number | null;
}

export interface FixtureStatistic {
  team: { id: number; name: string; logo: string };
  statistics: TeamStatistic[];
}

export interface Standing {
  rank: number;
  team: { id: number; name: string; logo: string };
  points: number;
  goalsDiff: number;
  group: string;
  form: string;
  status: string;
  description: string | null;
  all: { played: number; win: number; draw: number; lose: number; goals: { for: number; against: number } };
  home: { played: number; win: number; draw: number; lose: number; goals: { for: number; against: number } };
  away: { played: number; win: number; draw: number; lose: number; goals: { for: number; against: number } };
  update: string;
}

export interface LeagueInfo {
  league: { id: number; name: string; type: string; logo: string };
  country: { name: string; code: string | null; flag: string | null };
  seasons: Array<{ year: number; start: string; end: string; current: boolean; coverage: object }>;
}

export interface Player {
  id: number;
  name: string;
  number: number;
  pos: string;
  grid: string | null;
}

export interface LineupTeam {
  team: { id: number; name: string; logo: string; colors: object | null };
  coach: { id: number; name: string; photo: string };
  formation: string;
  startXI: Array<{ player: Player }>;
  substitutes: Array<{ player: Player }>;
}

export interface KnockoutFixture {
  round: string;
  home: { id: number; name: string; logo: string };
  away: { id: number; name: string; logo: string };
  homeScore: number | null;
  awayScore: number | null;
  date: string;
  status: string;
  fixtureId: number;
}

export interface NewsItem {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  date: string;
  league: string;
  leagueEn: string;
  emoji: string;
  tag: string;
  tagEn: string;
}
