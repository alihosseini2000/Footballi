import { getLeagues, getStandings, getKnockoutFixtures } from "@/lib/api";
import { LeagueTable } from "@/components/league/LeagueTable";
import { KnockoutBracket } from "@/components/league/KnockoutBracket";
import { Trophy } from "lucide-react";
import LeagueLogo from "@/components/league/LeagueLogo";

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }> }

// Leagues: show standings. Cups: show knockout bracket
const LEAGUE_IDS = [39, 140, 78, 135, 61];
const CUP_IDS = [2]; // UCL

export default async function LeaguesPage({ params }: Props) {
  const { locale } = await params;
  const isFa = locale === "fa";

  const allLeagues = await getLeagues();
  const featured = allLeagues.filter(l => [...LEAGUE_IDS, ...CUP_IDS].includes(l.league.id));

  // Fetch league standings
  const standingsData = await Promise.all(
    LEAGUE_IDS.slice(0, 4).map(async id => {
      const league = featured.find(l => l.league.id === id);
      if (!league) return null;
      const standings = await getStandings(id);
      return { league, standings };
    })
  );

  // Fetch knockout for UCL
  const knockoutData = await Promise.all(
    CUP_IDS.map(async id => {
      const league = featured.find(l => l.league.id === id);
      if (!league) return null;
      const fixtures = await getKnockoutFixtures(id);
      return { league, fixtures };
    })
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Trophy size={24} className="text-amber-400" />
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
            {isFa ? "رقابت‌ها" : "Competitions"}
          </h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {isFa ? "لیگ‌ها و جام‌های بین‌المللی" : "Leagues & International Cups"}
          </p>
        </div>
      </div>

      {/* League pills */}
      <div>
        <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>
          {isFa ? "لیگ‌های برتر" : "Top Leagues"}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {featured.map(l => (
            <a key={l.league.id} href={`#league-${l.league.id}`}
              className="rounded-xl p-3 text-center transition-all hover:-translate-y-1 hover:border-blue-500/50"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              <div className="w-10 h-10 mx-auto mb-2 relative">
                <LeagueLogo
                  src={l.league.logo}
                  alt={l.league.name}
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <p className="text-xs font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>{l.league.name}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{l.country.name}</p>
            </a>
          ))}
        </div>
      </div>

      {/* League standings */}
      {standingsData.filter(Boolean).map(item => item && (
        <div key={item.league.league.id} id={`league-${item.league.league.id}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 relative flex-shrink-0">
              <LeagueLogo
                src={item.league.league.logo}
                alt={item.league.league.name}
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div>
              <h2 className="font-bold" style={{ color: "var(--text-primary)" }}>{item.league.league.name}</h2>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {item.league.country.name} · {isFa ? "فصل ۲۴/۲۵" : "Season 2024/25"}
              </p>
            </div>
          </div>
          {item.standings && (
            <LeagueTable standings={item.standings} locale={locale} />
          )}          {/* Legend */}
          <div className="flex gap-4 mt-2 flex-wrap">
            {[
              { color: "bg-blue-500/20 text-blue-400", label: isFa ? "لیگ قهرمانان" : "Champions League" },
              { color: "bg-orange-500/20 text-orange-400", label: isFa ? "لیگ اروپا" : "Europa League" },
              { color: "bg-red-500/20 text-red-400", label: isFa ? "سقوط" : "Relegation" },
            ].map(leg => (
              <div key={leg.label} className="flex items-center gap-1.5">
                <span className={`w-3 h-3 rounded-sm ${leg.color}`} />
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{leg.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Knockout brackets */}
      {knockoutData.filter(Boolean).map(item => item && (
        <div key={item.league.league.id} id={`league-${item.league.league.id}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 relative flex-shrink-0">
              <LeagueLogo
                src={item.league.league.logo}
                alt={item.league.league.name}
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div>
              <h2 className="font-bold" style={{ color: "var(--text-primary)" }}>{item.league.league.name}</h2>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {isFa ? "مرحله حذفی" : "Knockout Stage"}
              </p>
            </div>
          </div>
          <div className="rounded-xl p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <KnockoutBracket fixtures={item.fixtures} locale={locale} />
          </div>
        </div>
      ))}
    </div>
  );
}
