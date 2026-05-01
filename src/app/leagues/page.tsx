
import { getLeagues, getStandings } from "@/lib/api";
import { LeagueTable } from "@/components/league/LeagueTable";
import { Trophy } from "lucide-react";
import LeagueLogo from "@/components/league/LeagueLogo";

export const revalidate = 3600;

const FEATURED_LEAGUES = [39, 140, 78, 135, 61, 2];

export default async function LeaguesPage() {
  const allLeagues = await getLeagues();

  // Filter to featured leagues
  const featured = allLeagues.filter((l) => FEATURED_LEAGUES.includes(l.league.id));

  // Fetch standings for top leagues
  const standingsData = await Promise.all(
    featured.slice(0, 4).map(async (l) => {
      const standings = await getStandings(l.league.id);
      return { league: l, standings };
    })
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      <div className="flex items-center gap-3 mb-2">
        <Trophy size={24} className="text-amber-400" />
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>رقابت‌ها</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>لیگ‌ها و جداول رده‌بندی</p>
        </div>
      </div>

      {/* League cards */}
      <div>
        <h2 className="text-base font-semibold mb-4" style={{ color: "var(--text-secondary)" }}>لیگ‌های برتر</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {featured.map((l) => (
            <a
              key={l.league.id}
              href={`#league-${l.league.id}`}
              className="rounded-xl p-4 text-center transition-all hover:-translate-y-1 hover:border-blue-500/50"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
            >
              <div className="w-12 h-12 mx-auto mb-2 relative">
                <LeagueLogo
                  src={l.league.logo}
                  alt={l.league.name}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <p className="text-xs font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
                {l.league.name}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                {l.country.name}
              </p>
            </a>
          ))}
        </div>
      </div>

      {/* Standings */}
      {standingsData.map(({ league, standings }) => (
        <div key={league.league.id} id={`league-${league.league.id}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 relative flex-shrink-0">
              <LeagueLogo
                src={league.league.logo}
                alt={league.league.name}
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div>
              <h2 className="font-bold" style={{ color: "var(--text-primary)" }}>{league.league.name}</h2>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{league.country.name}</p>
            </div>
          </div>
          <LeagueTable standings={standings} />
        </div>
      ))}
    </div>
  );
}
