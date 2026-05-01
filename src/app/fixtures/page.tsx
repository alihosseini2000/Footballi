import { getFixturesByDate } from "@/lib/api";
import { MatchCard } from "@/components/match/MatchCard";
import { FixturesFilter } from "./FixturesFilter";
import { Calendar } from "lucide-react";

export const revalidate = 60;

interface Props {
  searchParams: Promise<{ date?: string }>;
}

function getDateLabel(dateStr: string): string {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  if (dateStr === today) return "امروز";
  if (dateStr === tomorrow) return "فردا";
  if (dateStr === yesterday) return "دیروز";

  return new Date(dateStr).toLocaleDateString("fa-IR", {
    weekday: "long", month: "long", day: "numeric",
  });
}

export default async function FixturesPage({ searchParams }: Props) {
  const params = await searchParams;
  const today = new Date().toISOString().split("T")[0];
  const selectedDate = params.date || today;

  const fixtures = await getFixturesByDate(selectedDate);

  // Group by league
  const byLeague = fixtures.reduce<Record<string, typeof fixtures>>((acc, m) => {
    const key = `${m.league.id}-${m.league.name}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Calendar size={24} className="text-blue-400" />
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>بازی‌ها</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {getDateLabel(selectedDate)} — {fixtures.length} بازی
          </p>
        </div>
      </div>

      {/* Date filter */}
      <FixturesFilter selectedDate={selectedDate} />

      {/* Fixtures grouped by league */}
      {fixtures.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center mt-6"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
        >
          <p className="text-4xl mb-3">📅</p>
          <p className="font-medium" style={{ color: "var(--text-secondary)" }}>بازی‌ای برای این تاریخ یافت نشد</p>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {Object.entries(byLeague).map(([key, matches]) => {
            const league = matches[0].league;
            return (
              <div key={key}>
                <div className="flex items-center gap-2 mb-3">
                  {league.flag && (
                    <span className="text-base">{/* Flag emoji placeholder */}</span>
                  )}
                  <span className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>
                    {league.name}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    · {league.country}
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {matches.map((m) => (
                    <MatchCard key={m.fixture.id} match={m} compact />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
