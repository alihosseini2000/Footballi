import { getFixturesByDate } from "@/lib/api";
import { MatchCard } from "@/components/match/MatchCard";
import { DateFilter } from "./DateFilter";
import { Calendar } from "lucide-react";

export const revalidate = 120;

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ date?: string }>;
}

export default async function FixturesPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  const isFa = locale === "fa";

  const today = new Date().toISOString().split("T")[0];
  const selectedDate = sp.date || today;

  const fixtures = await getFixturesByDate(selectedDate);

  // Group by league
  const byLeague = fixtures.reduce<Record<string, typeof fixtures>>((acc, m) => {
    const key = `${m.league.id}__${m.league.name}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});

  // Date label
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  let dateLabel = new Date(selectedDate).toLocaleDateString(isFa ? "fa-IR" : "en-US", { weekday: "long", month: "long", day: "numeric" });
  if (selectedDate === today) dateLabel = isFa ? "امروز" : "Today";
  else if (selectedDate === tomorrow) dateLabel = isFa ? "فردا" : "Tomorrow";
  else if (selectedDate === yesterday) dateLabel = isFa ? "دیروز" : "Yesterday";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Calendar size={24} className="text-blue-400" />
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
            {isFa ? "بازی‌ها" : "Fixtures & Results"}
          </h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {dateLabel} — {fixtures.length} {isFa ? "بازی" : "matches"}
          </p>
        </div>
      </div>

      {/* 15-day date slider: 7 past + today + 7 future */}
      <DateFilter selectedDate={selectedDate} locale={locale} />

      {/* Fixtures grouped by league */}
      {fixtures.length === 0 ? (
        <div className="rounded-xl p-12 text-center mt-6"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <p className="text-4xl mb-3">📅</p>
          <p className="font-medium" style={{ color: "var(--text-secondary)" }}>
            {isFa ? "بازی‌ای برای این تاریخ یافت نشد" : "No fixtures found for this date"}
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-8">
          {Object.entries(byLeague).map(([key, matches]) => {
            const league = matches[0].league;
            return (
              <div key={key}>
                <div className="flex items-center gap-2 mb-3 pb-2 border-b" style={{ borderColor: "var(--border)" }}>
                  <span className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{league.name}</span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>· {league.country}</span>
                  <span className="text-xs mr-auto" style={{ color: "var(--text-muted)" }}>{league.round}</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {matches.map(m => <MatchCard key={m.fixture.id} match={m} locale={locale} compact />)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
