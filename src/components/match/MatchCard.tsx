import Link from "next/link";
import { MatchData } from "@/types/api";
import { formatMatchTime, getStatusColor } from "@/lib/utils";
import { cn } from "@/lib/utils";
import TeamLogo from "./TeamLogo";
import LeagueLogo from "../league/LeagueLogo";

interface Props { match: MatchData; locale: string; compact?: boolean }

function Logo({ src, name }: { src: string; name: string }) {
  return (
    <div className="w-8 h-8 relative flex-shrink-0">
      <TeamLogo
        src={src}
        alt={name}
        width={32}
        height={32}
        className="object-contain"
      />
    </div>
  );
}

function StatusBadge({ short, elapsed, locale }: { short: string; elapsed: number | null; locale: string }) {
  const color = getStatusColor(short);
  const isLive = ["1H", "2H", "ET", "P", "HT"].includes(short);
  const labels: Record<string, [string, string]> = {
    "NS": ["شروع نشده", "Not Started"], "1H": ["نیمه اول", "1st Half"],
    "HT": ["نیم وقت", "Half Time"], "2H": ["نیمه دوم", "2nd Half"],
    "ET": ["وقت اضافه", "Extra Time"], "P": ["پنالتی", "Penalty"],
    "FT": ["پایان", "Full Time"], "AET": ["پایان (و.ا)", "AET"],
    "PEN": ["پایان (پن)", "Penalties"], "PST": ["تعویق", "Postponed"],
    "CANC": ["لغو شده", "Cancelled"], "SUSP": ["تعلیق", "Suspended"],
  };
  const [fa, en] = labels[short] ?? [short, short];
  return (
    <div className={cn("flex items-center gap-1 text-xs px-2 py-0.5 rounded-full mt-1", `status-${color}`)}>
      {isLive && <span className="live-dot w-1.5 h-1.5 rounded-full bg-green-500" />}
      <span>{isLive && elapsed ? `${elapsed}'` : (locale === "fa" ? fa : en)}</span>
    </div>
  );
}

export function MatchCard({ match, locale, compact = false }: Props) {
  const { fixture, teams, goals, league } = match;
  const isNS = fixture.status.short === "NS";
  const homeWin = teams.home.winner === true;
  const awayWin = teams.away.winner === true;

  return (
    <Link href={`/${locale}/match/${fixture.id}`}>
      <div className="match-card rounded-xl p-3.5 cursor-pointer">
        {!compact && (
          <div className="flex items-center gap-2 mb-3">
            <div className="w-4 h-4 relative">
              <LeagueLogo
                src={league.logo}
                alt={league.name}
                width={16}
                height={16}
                className="object-contain"
              />
            </div>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{league.name} · {league.country}</span>
            <span className="text-xs mr-auto" style={{ color: "var(--text-muted)" }}>{league.round}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          {/* Home */}
          <div className="flex items-center gap-2 flex-1 justify-end">
            <span className={cn("text-xs sm:text-sm font-semibold text-right line-clamp-1", homeWin && "text-green-400")}
              style={{ color: homeWin ? undefined : "var(--text-primary)" }}>
              {teams.home.name}
            </span>
            <Logo src={teams.home.logo} name={teams.home.name} />
          </div>

          {/* Score */}
          <div className="flex flex-col items-center min-w-[72px]">
            {isNS ? (
              <>
                <span className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
                  {formatMatchTime(fixture.date)}
                </span>
                <StatusBadge short={fixture.status.short} elapsed={null} locale={locale} />
              </>
            ) : (
              <>
                <div className="flex items-center gap-1">
                  <span className={cn("text-xl font-extrabold tabular-nums", homeWin ? "text-green-400" : undefined)}
                    style={{ color: homeWin ? undefined : "var(--text-primary)" }}>
                    {goals.home ?? "-"}
                  </span>
                  <span className="text-sm" style={{ color: "var(--text-muted)" }}>:</span>
                  <span className={cn("text-xl font-extrabold tabular-nums", awayWin ? "text-green-400" : undefined)}
                    style={{ color: awayWin ? undefined : "var(--text-primary)" }}>
                    {goals.away ?? "-"}
                  </span>
                </div>
                <StatusBadge short={fixture.status.short} elapsed={fixture.status.elapsed} locale={locale} />
              </>
            )}
          </div>

          {/* Away */}
          <div className="flex items-center gap-2 flex-1">
            <Logo src={teams.away.logo} name={teams.away.name} />
            <span className={cn("text-xs sm:text-sm font-semibold line-clamp-1", awayWin && "text-green-400")}
              style={{ color: awayWin ? undefined : "var(--text-primary)" }}>
              {teams.away.name}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function MatchCardSkeleton() {
  return (
    <div className="rounded-xl p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
      <div className="flex items-center gap-2 mb-3">
        <div className="skeleton w-4 h-4 rounded" /><div className="skeleton w-32 h-3 rounded" />
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 flex-1 justify-end">
          <div className="skeleton w-20 h-4 rounded" /><div className="skeleton w-8 h-8 rounded-full" />
        </div>
        <div className="skeleton w-18 h-10 rounded-lg" />
        <div className="flex items-center gap-2 flex-1">
          <div className="skeleton w-8 h-8 rounded-full" /><div className="skeleton w-20 h-4 rounded" />
        </div>
      </div>
    </div>
  );
}
