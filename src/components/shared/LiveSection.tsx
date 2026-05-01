"use client";
import { useEffect, useState, useCallback } from "react";
import { MatchData } from "@/types/api";
import { MatchCard } from "@/components/match/MatchCard";
import { Radio, RefreshCw } from "lucide-react";

interface Props { initialMatches: MatchData[]; locale: string }

export function LiveSection({ initialMatches, locale }: Props) {
  const [matches, setMatches] = useState(initialMatches);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const isFa = locale === "fa";

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/football?endpoint=fixtures&live=all");
      if (res.ok) {
        const data = await res.json();
        if (data.response?.length) setMatches(data.response);
      }
    } catch { /* keep existing */ } finally {
      setLoading(false);
      setLastUpdate(new Date());
    }
  }, []);

  useEffect(() => {
    const id = setInterval(refresh, 45000);
    return () => clearInterval(id);
  }, [refresh]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Radio size={18} className="text-green-500" />
          <h2 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
            {isFa ? "بازی‌های زنده" : "Live Matches"}
          </h2>
          {matches.length > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full status-live font-medium">{matches.length}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs hidden sm:block" style={{ color: "var(--text-muted)" }}>
            {isFa ? "آخرین به‌روزرسانی" : "Updated"}: {lastUpdate.toLocaleTimeString(isFa ? "fa-IR" : "en-US", { hour: "2-digit", minute: "2-digit" })}
          </span>
          <button onClick={refresh} disabled={loading} className="p-1.5 rounded-lg hover:bg-white/10 transition-all" style={{ color: "var(--text-muted)" }}>
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {matches.length === 0 ? (
        <div className="rounded-xl p-8 text-center" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <Radio size={32} className="mx-auto mb-2 opacity-30" style={{ color: "var(--text-muted)" }} />
          <p style={{ color: "var(--text-muted)" }}>{isFa ? "در حال حاضر بازی زنده‌ای در جریان نیست" : "No live matches at the moment"}</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map(m => <MatchCard key={m.fixture.id} match={m} locale={locale} />)}
        </div>
      )}
    </div>
  );
}
