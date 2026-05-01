import Link from "next/link";
import { KnockoutFixture } from "@/types/api";
import { formatShortDate } from "@/lib/utils";
import TeamLogo from "../match/TeamLogo";

interface Props { fixtures: KnockoutFixture[]; locale: string }

const ROUND_ORDER = ["Round of 16", "Quarter-finals", "Semi-finals", "Final"];
const ROUND_LABELS: Record<string, [string, string]> = {
  "Round of 16": ["یک‌شانزدهم", "Round of 16"],
  "Quarter-finals": ["یک‌چهارم نهایی", "Quarter-finals"],
  "Semi-finals": ["نیمه‌نهایی", "Semi-finals"],
  "Final": ["فینال", "Final"],
};

function KnockoutCard({ fx, locale }: { fx: KnockoutFixture; locale: string }) {
  const isFa = locale === "fa";
  const isNS = fx.status === "NS";
  const homeWin = !isNS && fx.homeScore !== null && fx.awayScore !== null && fx.homeScore > fx.awayScore;
  const awayWin = !isNS && fx.homeScore !== null && fx.awayScore !== null && fx.awayScore > fx.homeScore;
  const isTbd = fx.home.id === 0;

  return (
    <Link href={isTbd ? "#" : `/${locale}/match/${fx.fixtureId}`}>
      <div className="rounded-xl p-3 transition-all hover:-translate-y-0.5 cursor-pointer"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
        <div className="space-y-2">
          {/* Home team */}
          <div className={`flex items-center gap-2 ${homeWin ? "opacity-100" : awayWin ? "opacity-50" : ""}`}>
            {!isTbd && (
              <div className="w-5 h-5 relative flex-shrink-0">
                <TeamLogo
                  src={fx.home.logo}
                  alt={fx.home.name}
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
            )}
            <span className={`flex-1 text-xs font-semibold truncate ${homeWin ? "text-green-400" : ""}`}
              style={{ color: homeWin ? undefined : "var(--text-primary)" }}>
              {isTbd ? (isFa ? "تعیین نشده" : "TBD") : fx.home.name}
            </span>
            <span className={`text-sm font-bold tabular-nums ${homeWin ? "text-green-400" : ""}`}
              style={{ color: homeWin ? undefined : "var(--text-secondary)" }}>
              {fx.homeScore ?? "-"}
            </span>
          </div>

          {/* Divider */}
          <div className="border-t" style={{ borderColor: "var(--border)" }} />

          {/* Away team */}
          <div className={`flex items-center gap-2 ${awayWin ? "opacity-100" : homeWin ? "opacity-50" : ""}`}>
            {!isTbd && (
              <div className="w-5 h-5 relative flex-shrink-0">
                <TeamLogo
                  src={fx.away.logo}
                  alt={fx.away.name}
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
            )}
            <span className={`flex-1 text-xs font-semibold truncate ${awayWin ? "text-green-400" : ""}`}
              style={{ color: awayWin ? undefined : "var(--text-primary)" }}>
              {isTbd ? (isFa ? "تعیین نشده" : "TBD") : fx.away.name}
            </span>
            <span className={`text-sm font-bold tabular-nums ${awayWin ? "text-green-400" : ""}`}
              style={{ color: awayWin ? undefined : "var(--text-secondary)" }}>
              {fx.awayScore ?? "-"}
            </span>
          </div>
        </div>
        <p className="text-xs mt-2 text-center" style={{ color: "var(--text-muted)" }}>
          {formatShortDate(fx.date, locale)}
        </p>
      </div>
    </Link>
  );
}

export function KnockoutBracket({ fixtures, locale }: Props) {
  const isFa = locale === "fa";
  const byRound = ROUND_ORDER.reduce<Record<string, KnockoutFixture[]>>((acc, round) => {
    acc[round] = fixtures.filter(f => f.round === round);
    return acc;
  }, {});

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-6 min-w-max">
        {ROUND_ORDER.map(round => {
          const matches = byRound[round];
          if (!matches?.length) return null;
          const [faLabel, enLabel] = ROUND_LABELS[round] ?? [round, round];
          return (
            <div key={round} className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-center px-2" style={{ color: "var(--text-secondary)" }}>
                {isFa ? faLabel : enLabel}
              </h4>
              <div className="flex flex-col justify-around gap-4 flex-1">
                {matches.map((fx) => (
                  <KnockoutCard key={fx.fixtureId} fx={fx} locale={locale} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
