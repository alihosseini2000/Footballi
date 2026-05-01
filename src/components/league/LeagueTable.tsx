import { Standing } from "@/types/api";
import { useTranslations } from "next-intl";
import TeamLogo from "../match/TeamLogo";

interface Props { standings: Standing[]; locale: string }

function Form({ result }: { result: string }) {
  const c = { W: "bg-green-500", D: "bg-yellow-500", L: "bg-red-500" }[result] ?? "bg-gray-500";
  return <span className={`w-5 h-5 rounded-full text-xs text-white font-bold flex items-center justify-center ${c}`}>{result}</span>;
}

export function LeagueTable({ standings, locale }: Props) {
  const isFa = locale === "fa";
  const headers = {
    rank: isFa ? "#" : "#",
    team: isFa ? "تیم" : "Team",
    played: isFa ? "بازی" : "P",
    won: isFa ? "برد" : "W",
    draw: isFa ? "مساوی" : "D",
    lost: isFa ? "باخت" : "L",
    gf: isFa ? "GZ" : "GF",
    ga: isFa ? "GK" : "GA",
    gd: isFa ? "TD" : "GD",
    form: isFa ? "فرم" : "Form",
    points: isFa ? "امتیاز" : "Pts",
  };

  return (
    <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-secondary)" }}>
              <th className="text-center px-3 py-2.5 font-medium w-8" style={{ color: "var(--text-muted)" }}>{headers.rank}</th>
              <th className={`${isFa ? "text-right" : "text-left"} px-3 py-2.5 font-medium`} style={{ color: "var(--text-muted)" }}>{headers.team}</th>
              <th className="text-center px-2 py-2.5 font-medium hidden sm:table-cell" style={{ color: "var(--text-muted)" }}>{headers.played}</th>
              <th className="text-center px-2 py-2.5 font-medium hidden md:table-cell" style={{ color: "var(--text-muted)" }}>{headers.won}</th>
              <th className="text-center px-2 py-2.5 font-medium hidden md:table-cell" style={{ color: "var(--text-muted)" }}>{headers.draw}</th>
              <th className="text-center px-2 py-2.5 font-medium hidden md:table-cell" style={{ color: "var(--text-muted)" }}>{headers.lost}</th>
              <th className="text-center px-2 py-2.5 font-medium hidden sm:table-cell" style={{ color: "var(--text-muted)" }}>{headers.gf}</th>
              <th className="text-center px-2 py-2.5 font-medium hidden sm:table-cell" style={{ color: "var(--text-muted)" }}>{headers.ga}</th>
              <th className="text-center px-2 py-2.5 font-medium hidden sm:table-cell" style={{ color: "var(--text-muted)" }}>{headers.gd}</th>
              <th className="text-center px-2 py-2.5 font-medium hidden lg:table-cell" style={{ color: "var(--text-muted)" }}>{headers.form}</th>
              <th className="text-center px-3 py-2.5 font-bold" style={{ color: "var(--text-primary)" }}>{headers.points}</th>
            </tr>
          </thead>
          <tbody>
            {standings?.map((row, i) => {
              const rankStyle =
                i < 4 ? "bg-blue-500/20 text-blue-400" :
                  i === 4 ? "bg-orange-500/20 text-orange-400" :
                    i >= standings.length - 3 ? "bg-red-500/20 text-red-400" : "";
              return (
                <tr key={row.team.id} className="border-b transition-colors hover:bg-white/3" style={{ borderColor: "var(--border)" }}>
                  <td className="px-3 py-3">
                    <span className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full ${rankStyle}`}
                      style={!rankStyle ? { color: "var(--text-muted)" } : undefined}>
                      {row.rank}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <div className={`flex items-center gap-2 ${isFa ? "" : ""}`}>
                      <div className="w-5 h-5 relative flex-shrink-0">
                        <TeamLogo
                          src={row.team.logo}
                          alt={row.team.name}
                          width={20}
                          height={20}
                          className="object-contain"
                        />
                      </div>
                      <span className="font-medium text-xs sm:text-sm" style={{ color: "var(--text-primary)" }}>{row.team.name}</span>
                    </div>
                  </td>
                  <td className="text-center px-2 py-3 hidden sm:table-cell" style={{ color: "var(--text-secondary)" }}>{row.all.played}</td>
                  <td className="text-center px-2 py-3 hidden md:table-cell text-green-400">{row.all.win}</td>
                  <td className="text-center px-2 py-3 hidden md:table-cell" style={{ color: "var(--text-secondary)" }}>{row.all.draw}</td>
                  <td className="text-center px-2 py-3 hidden md:table-cell text-red-400">{row.all.lose}</td>
                  <td className="text-center px-2 py-3 hidden sm:table-cell" style={{ color: "var(--text-secondary)" }}>{row.all.goals.for}</td>
                  <td className="text-center px-2 py-3 hidden sm:table-cell" style={{ color: "var(--text-secondary)" }}>{row.all.goals.against}</td>
                  <td className="text-center px-2 py-3 hidden sm:table-cell font-medium"
                    style={{ color: row.goalsDiff > 0 ? "#22c55e" : row.goalsDiff < 0 ? "#ef4444" : "var(--text-secondary)" }}>
                    {row.goalsDiff > 0 ? `+${row.goalsDiff}` : row.goalsDiff}
                  </td>
                  <td className="px-2 py-3 hidden lg:table-cell">
                    <div className="flex gap-0.5 justify-center">
                      {(row.form ?? "").split("").slice(-5).map((r, j) => <Form key={j} result={r} />)}
                    </div>
                  </td>
                  <td className="text-center px-3 py-3">
                    <span className="font-bold text-base" style={{ color: "var(--text-primary)" }}>{row.points}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
