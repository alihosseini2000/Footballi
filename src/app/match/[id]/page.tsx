
import { getFixtureById, getFixtureEvents, getFixtureStatistics, getFixtureLineups } from "@/lib/api";
import { EventTimeline } from "@/components/match/EventTimeline";
import { MatchStatistics } from "@/components/match/MatchStatistics";
import { notFound } from "next/navigation";
import { formatDate, getStatusLabel, getStatusColor } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import TeamLogo from "@/components/match/TeamLogo";

export const revalidate = 30;

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MatchPage({ params }: Props) {
  const { id } = await params;
  const matchId = parseInt(id, 10);

  if (isNaN(matchId)) notFound();

  const [match, events, statistics] = await Promise.all([
    getFixtureById(matchId),
    getFixtureEvents(matchId),
    getFixtureStatistics(matchId),
  ]);

  if (!match) notFound();

  const { fixture, teams, goals, score, league } = match;
  const statusColor = getStatusColor(fixture.status.short);
  const isLive = ["1H", "2H", "ET", "P", "HT", "BT"].includes(fixture.status.short);
  const isFinished = ["FT", "AET", "PEN"].includes(fixture.status.short);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Back */}
      <Link href="/fixtures" className="flex items-center gap-1 text-sm hover:text-blue-400 transition-colors" style={{ color: "var(--text-muted)" }}>
        <ArrowRight size={16} />
        بازگشت
      </Link>

      {/* League header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 relative">
          <TeamLogo
            src={league.logo}
            alt={league.name}
            width={32}
            height={32}
            className="object-contain"
          />
        </div>
        <div>
          <p className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{league.name}</p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{league.country} · {league.round}</p>
        </div>
        <span className={`mr-auto text-xs px-3 py-1 rounded-full status-${statusColor} flex items-center gap-1.5`}>
          {isLive && <span className="live-dot w-2 h-2 rounded-full bg-green-500 inline-block" />}
          {isLive && fixture.status.elapsed ? `${fixture.status.elapsed}'` : getStatusLabel(fixture.status.short)}
        </span>
      </div>

      {/* Main score card */}
      <div
        className="rounded-2xl p-6 md:p-10 text-center"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
      >
        <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>
          {formatDate(fixture.date)}
          {fixture.venue.name && ` · ${fixture.venue.name}`}
        </p>

        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Home Team */}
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
            {teams.home.winner === true && (
              <span className="text-xs text-green-400 font-medium">برنده</span>
            )}
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-2">
            {fixture.status.short === "NS" ? (
              <div className="text-3xl font-bold" style={{ color: "var(--text-muted)" }}>vs</div>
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
                    نیمه اول: {score.halftime.home} - {score.halftime.away}
                  </span>
                )}
                {score.penalty.home !== null && (
                  <span className="text-sm text-amber-400">
                    پنالتی: {score.penalty.home} - {score.penalty.away}
                  </span>
                )}
              </>
            )}
          </div>

          {/* Away Team */}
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
            {teams.away.winner === true && (
              <span className="text-xs text-green-400 font-medium">برنده</span>
            )}
          </div>
        </div>

        {/* Referee */}
        {fixture.referee && (
          <p className="text-xs mt-6" style={{ color: "var(--text-muted)" }}>
            داور: {fixture.referee}
          </p>
        )}
      </div>

      {/* Events & Stats */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Timeline */}
        <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
            <h3 className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>رویدادهای بازی</h3>
            <div className="flex items-center justify-between mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
              <span>{teams.home.name}</span>
              <span>{teams.away.name}</span>
            </div>
          </div>
          <div className="p-3">
            <EventTimeline events={events} homeTeamId={teams.home.id} />
          </div>
        </div>

        {/* Statistics */}
        <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
            <h3 className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>آمار بازی</h3>
          </div>
          <div className="p-4">
            <MatchStatistics statistics={statistics} />
          </div>
        </div>
      </div>
    </div>
  );
}
