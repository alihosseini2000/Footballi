import { LineupTeam } from "@/types/api";

interface Props { lineups: LineupTeam[]; locale: string }

const POSITIONS: Record<string, [string, string]> = {
  G: ["دروازه‌بان", "Goalkeeper"],
  D: ["مدافع", "Defender"],
  M: ["هافبک", "Midfielder"],
  F: ["مهاجم", "Forward"],
};

export function Lineups({ lineups, locale }: Props) {
  const isFa = locale === "fa";
  if (!lineups?.length) {
    return (
      <div className="text-center py-8" style={{ color: "var(--text-muted)" }}>
        {isFa ? "ترکیب تیم‌ها اعلام نشده" : "Lineups not announced yet"}
      </div>
    );
  }
  const [home, away] = lineups;

  return (
    <div className="space-y-6">
      {[home, away].map((lineup, li) => (
        lineup && (
          <div key={li}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-bold" style={{ color: "var(--text-primary)" }}>{lineup.team.name}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {isFa ? "آرایش" : "Formation"}: {lineup.formation}
                  {lineup.coach?.name && ` · ${isFa ? "مربی" : "Coach"}: ${lineup.coach.name}`}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              {lineup.startXI?.map(({ player }) => (
                <div key={player.id} className="flex items-center gap-2 px-2 py-1.5 rounded-lg" style={{ background: "var(--bg-secondary)" }}>
                  <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {player.number}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate" style={{ color: "var(--text-primary)" }}>{player.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {isFa ? POSITIONS[player.pos]?.[0] : POSITIONS[player.pos]?.[1]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {lineup.substitutes?.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-semibold mb-2" style={{ color: "var(--text-muted)" }}>
                  {isFa ? "ذخیره‌ها" : "Substitutes"}
                </p>
                <div className="flex flex-wrap gap-1">
                  {lineup.substitutes.map(({ player }) => (
                    <span key={player.id} className="text-xs px-2 py-1 rounded" style={{ background: "var(--bg-secondary)", color: "var(--text-secondary)" }}>
                      #{player.number} {player.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )
      ))}
    </div>
  );
}
