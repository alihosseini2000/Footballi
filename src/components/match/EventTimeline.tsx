import { FixtureEvent } from "@/types/api";

interface Props { events: FixtureEvent[]; homeTeamId: number; locale: string }

function EventIcon({ type, detail }: { type: string; detail: string }) {
  if (type === "Goal") {
    if (detail.includes("Penalty")) return <span title="Penalty">🥅</span>;
    if (detail.includes("Own Goal")) return <span title="Own Goal">😬</span>;
    return <span title="Goal">⚽</span>;
  }
  if (type === "Card") {
    if (detail.includes("Red") || detail.includes("Second Yellow")) return <span>🟥</span>;
    return <span>🟨</span>;
  }
  if (type === "subst") return <span>🔄</span>;
  if (type === "Var") return <span>📺</span>;
  return <span>📌</span>;
}

export function EventTimeline({ events, homeTeamId, locale }: Props) {
  const isFa = locale === "fa";
  if (!events?.length) {
    return (
      <div className="text-center py-8" style={{ color: "var(--text-muted)" }}>
        {isFa ? "رویدادی ثبت نشده" : "No events recorded"}
      </div>
    );
  }

  return (
    <div className="space-y-0.5">
      {events.map((ev, i) => {
        const isHome = ev.team.id === homeTeamId;
        const isGoal = ev.type === "Goal";
        const isRed = ev.type === "Card" && (ev.detail.includes("Red") || ev.detail.includes("Second Yellow"));

        return (
          <div key={i} className={`flex items-center gap-2 py-2 px-3 rounded-lg transition-colors hover:bg-white/5 ${isGoal ? "bg-green-500/5" : ""} ${isRed ? "bg-red-500/5" : ""}`}>
            {/* Home side */}
            <div className="flex-1 flex justify-end">
              {isHome && (
                <div className="text-right">
                  <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{ev.player.name}</p>
                  {ev.type === "subst" && ev.assist.name && (
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>↑ {ev.assist.name}</p>
                  )}
                  {ev.type === "Goal" && ev.assist.name && (
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {isFa ? "پاس: " : "Assist: "}{ev.assist.name}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Center */}
            <div className="flex flex-col items-center gap-0.5 min-w-[52px]">
              <span className="text-xs font-bold text-blue-400">{ev.time.elapsed}'</span>
              <span className="text-lg"><EventIcon type={ev.type} detail={ev.detail} /></span>
            </div>

            {/* Away side */}
            <div className="flex-1 flex justify-start">
              {!isHome && (
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{ev.player.name}</p>
                  {ev.type === "subst" && ev.assist.name && (
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>↑ {ev.assist.name}</p>
                  )}
                  {ev.type === "Goal" && ev.assist.name && (
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {isFa ? "پاس: " : "Assist: "}{ev.assist.name}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
