import { getFixtureById, getFixtureEvents, getFixtureStatistics, getFixtureLineups } from "@/lib/api";
import { EventTimeline } from "@/components/match/EventTimeline";
import { MatchStatistics } from "@/components/match/MatchStatistics";
import { Lineups } from "@/components/match/Lineups";
import { notFound } from "next/navigation";
import { formatDate, getStatusColor } from "@/lib/utils";
import { ArrowRight, ArrowLeft, MapPin, User } from "lucide-react";
import Link from "next/link";
import LeagueLogo from "@/components/league/LeagueLogo";
import TeamLogo from "@/components/match/TeamLogo";

export const revalidate = 30;

interface Props { params: Promise<{ locale: string; id: string }> }

type TabKey = "events" | "stats" | "lineups";

export default async function MatchPage({ params }: Props) {
  const { locale, id } = await params;
  const matchId = parseInt(id, 10);
  if (isNaN(matchId)) notFound();

  const isFa = locale === "fa";

  const [match, events, statistics, lineups] = await Promise.all([
    getFixtureById(matchId),
    getFixtureEvents(matchId),
    getFixtureStatistics(matchId),
    getFixtureLineups(matchId),
  ]);

  if (!match) notFound();

  const { fixture, teams, goals, score, league } = match;
  const statusColor = getStatusColor(fixture.status.short);
  const isLive = ["1H", "2H", "ET", "P", "HT", "BT"].includes(fixture.status.short);
  const isFinished = ["FT", "AET", "PEN"].includes(fixture.status.short);

  const statusLabels: Record<string, [string, string]> = {
    "NS": ["شروع نشده", "Not Started"], "1H": ["نیمه اول", "1st Half"],
    "HT": ["نیم وقت", "Half Time"], "2H": ["نیمه دوم", "2nd Half"],
    "ET": ["وقت اضافه", "Extra Time"], "P": ["پنالتی", "Penalty"],
    "FT": ["پایان", "Full Time"], "AET": ["پایان (و.ا)", "AET"],
    "PEN": ["پایان (پن)", "Penalties"], "PST": ["تعویق", "Postponed"],
    "CANC": ["لغو شده", "Cancelled"],
  };
  const [faStatus, enStatus] = statusLabels[fixture.status.short] ?? [fixture.status.short, fixture.status.short];
  const statusLabel = isLive && fixture.status.elapsed
    ? `${fixture.status.elapsed}'`
    : (isFa ? faStatus : enStatus);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "events", label: isFa ? "رویدادها" : "Events" },
    { key: "stats", label: isFa ? "آمار" : "Stats" },
    { key: "lineups", label: isFa ? "ترکیب‌ها" : "Lineups" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Back */}
      <Link href={`/${locale}/fixtures`}
        className="flex items-center gap-1 text-sm w-fit hover:text-blue-400 transition-colors"
        style={{ color: "var(--text-muted)" }}>
        {isFa ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
        {isFa ? "بازگشت" : "Back"}
      </Link>

      {/* League bar */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 relative">
          <LeagueLogo
            src={league.logo}
            alt={league.name}
            width={28}
            height={28}
            className="object-contain"
          />
        </div>
        <div>
          <p className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{league.name}</p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{league.country} · {league.round}</p>
        </div>
        <div className={`mr-auto flex items-center gap-1.5 text-xs px-3 py-1 rounded-full status-${statusColor}`}>
          {isLive && <span className="live-dot w-2 h-2 rounded-full bg-green-500" />}
          {statusLabel}
        </div>
      </div>

      {/* Score card */}
      <div className="rounded-2xl p-6 md:p-10 text-center"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
        <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>
          {formatDate(fixture.date, locale)}
          {fixture.venue.name && ` · ${fixture.venue.name}`}
          {fixture.venue.city && `, ${fixture.venue.city}`}
        </p>

        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Home */}
          <div className="flex-1 flex flex-col items-center gap-3">
            <div className="w-20 h-20 md:w-24 md:h-24 relative">
              <TeamLogo
                src={teams.home.logo}
                alt={teams.home.name}
                width={96}
                height={96}
                className="object-contain"
              />
            </div>
            <p className="font-bold text-sm md:text-base text-center leading-tight"
              style={{ color: teams.home.winner ? "#22c55e" : "var(--text-primary)" }}>
              {teams.home.name}
            </p>
            {teams.home.winner && (
              <span className="text-xs text-green-400 font-semibold">{isFa ? "برنده" : "Winner"}</span>
            )}
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-2 min-w-[100px]">
            {fixture.status.short === "NS" ? (
              <div className="text-3xl font-bold" style={{ color: "var(--text-muted)" }}>
                {new Date(fixture.date).toLocaleTimeString(isFa ? "fa-IR" : "en-US", { hour: "2-digit", minute: "2-digit", hour12: false })}
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <span className="text-5xl md:text-6xl font-extrabold tabular-nums"
                    style={{ color: teams.home.winner ? "#22c55e" : "var(--text-primary)" }}>
                    {goals.home ?? "-"}
                  </span>
                  <span className="text-3xl" style={{ color: "var(--text-muted)" }}>:</span>
                  <span className="text-5xl md:text-6xl font-extrabold tabular-nums"
                    style={{ color: teams.away.winner ? "#22c55e" : "var(--text-primary)" }}>
                    {goals.away ?? "-"}
                  </span>
                </div>
                {isFinished && score.halftime.home !== null && (
                  <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                    {isFa ? "نیمه اول" : "HT"}: {score.halftime.home} - {score.halftime.away}
                  </span>
                )}
                {score.penalty.home !== null && (
                  <span className="text-sm text-amber-400">
                    {isFa ? "پنالتی" : "Pen"}: {score.penalty.home} - {score.penalty.away}
                  </span>
                )}
              </>
            )}
          </div>

          {/* Away */}
          <div className="flex-1 flex flex-col items-center gap-3">
            <div className="w-20 h-20 md:w-24 md:h-24 relative">
              <TeamLogo
                src={teams.away.logo}
                alt={teams.away.name}
                width={96}
                height={96}
                className="object-contain"
              />
            </div>
            <p className="font-bold text-sm md:text-base text-center leading-tight"
              style={{ color: teams.away.winner ? "#22c55e" : "var(--text-primary)" }}>
              {teams.away.name}
            </p>
            {teams.away.winner && (
              <span className="text-xs text-green-400 font-semibold">{isFa ? "برنده" : "Winner"}</span>
            )}
          </div>
        </div>

        {/* Meta info */}
        <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
          {fixture.referee && (
            <div className="flex items-center gap-1.5">
              <User size={13} style={{ color: "var(--text-muted)" }} />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {isFa ? "داور:" : "Referee:"} {fixture.referee}
              </span>
            </div>
          )}
          {fixture.venue.name && (
            <div className="flex items-center gap-1.5">
              <MapPin size={13} style={{ color: "var(--text-muted)" }} />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {fixture.venue.name}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Tabs: Events | Stats | Lineups */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Events */}
        <div className="md:col-span-1 rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
            <h3 className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
              ⚡ {isFa ? "رویدادهای بازی" : "Match Events"}
            </h3>
            <div className="flex justify-between mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
              <span>{teams.home.name}</span>
              <span>{teams.away.name}</span>
            </div>
          </div>
          <div className="p-2 max-h-[500px] overflow-y-auto">
            <EventTimeline events={events} homeTeamId={teams.home.id} locale={locale} />
          </div>
        </div>

        {/* Stats + Lineups stacked */}
        <div className="md:col-span-2 space-y-4">
          {/* Statistics */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
              <h3 className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
                📊 {isFa ? "آمار بازی" : "Match Statistics"}
              </h3>
            </div>
            <div className="p-4">
              <MatchStatistics statistics={statistics} locale={locale} />
            </div>
          </div>

          {/* Lineups */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
              <h3 className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
                👥 {isFa ? "ترکیب تیم‌ها" : "Lineups"}
              </h3>
            </div>
            <div className="p-4">
              <Lineups lineups={lineups} locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
