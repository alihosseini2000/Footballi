import { FixtureStatistic } from "@/types/api";

interface Props { statistics: FixtureStatistic[]; locale: string }

const STAT_LABELS: Record<string, [string, string]> = {
  "Ball Possession": ["مالکیت توپ", "Ball Possession"],
  "Total Shots": ["کل شوت‌ها", "Total Shots"],
  "Shots on Goal": ["شوت در چارچوب", "Shots on Target"],
  "Shots off Goal": ["شوت بیرون", "Shots off Target"],
  "Blocked Shots": ["شوت بلوک شده", "Blocked Shots"],
  "Corner Kicks": ["کرنر", "Corner Kicks"],
  "Fouls": ["خطا", "Fouls"],
  "Offsides": ["آفساید", "Offsides"],
  "Yellow Cards": ["کارت زرد", "Yellow Cards"],
  "Red Cards": ["کارت قرمز", "Red Cards"],
  "Total passes": ["کل پاس‌ها", "Total Passes"],
  "Passes accurate": ["پاس دقیق", "Accurate Passes"],
  "Passes %": ["دقت پاس", "Pass Accuracy"],
  "Goalkeeper Saves": ["سیو", "Goalkeeper Saves"],
};

function parsePct(v: string | number | null): number {
  if (v === null || v === undefined) return 0;
  if (typeof v === "number") return v;
  return parseInt(v.replace("%", ""), 10) || 0;
}

function StatRow({ type, home, away, locale }: { type: string; home: string | number | null; away: string | number | null; locale: string }) {
  const [faLabel, enLabel] = STAT_LABELS[type] ?? [type, type];
  const label = locale === "fa" ? faLabel : enLabel;
  const hv = parsePct(home);
  const av = parsePct(away);
  const total = hv + av || 1;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold" style={{ color: "var(--text-primary)" }}>{home ?? 0}</span>
        <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}</span>
        <span className="font-semibold" style={{ color: "var(--text-primary)" }}>{away ?? 0}</span>
      </div>
      <div className="flex gap-1 stat-bar">
        <div className="stat-fill bg-blue-500" style={{ width: `${(hv / total) * 100}%` }} />
        <div className="stat-fill bg-red-400" style={{ width: `${(av / total) * 100}%` }} />
      </div>
    </div>
  );
}

export function MatchStatistics({ statistics, locale }: Props) {
  const isFa = locale === "fa";
  if (!statistics || statistics.length < 2) {
    return <div className="text-center py-8" style={{ color: "var(--text-muted)" }}>{isFa ? "آماری موجود نیست" : "No statistics available"}</div>;
  }
  const [home, away] = statistics;
  const homeMap = Object.fromEntries(home.statistics.map(s => [s.type, s.value]));
  const types = home.statistics.map(s => s.type);
  const awayMap = Object.fromEntries(away.statistics.map(s => [s.type, s.value]));

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm font-semibold mb-2">
        <span className="text-blue-400">{home.team.name}</span>
        <span className="text-red-400">{away.team.name}</span>
      </div>
      {types.map(type => (
        <StatRow key={type} type={type} home={homeMap[type] ?? null} away={awayMap[type] ?? null} locale={locale} />
      ))}
    </div>
  );
}
