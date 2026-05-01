import { getTodayFixtures, getLiveFixtures, isApiConfigured } from "@/lib/api";
import { MatchCard } from "@/components/match/MatchCard";
import { LiveSection } from "@/components/shared/LiveSection";
import { AlertCircle, Calendar, TrendingUp, Trophy } from "lucide-react";
import Link from "next/link";

export const revalidate = 60;

export default async function HomePage() {
  const [liveMatches, todayMatches] = await Promise.all([
    getLiveFixtures(),
    getTodayFixtures(),
  ]);

  const notLive = todayMatches.filter(
    (m) => !["1H", "2H", "HT", "ET", "P"].includes(m.fixture.status.short)
  );

  const featured = [
    { icon: <Trophy size={20} />, label: "رقابت‌ها", href: "/leagues", desc: "جداول و لیگ‌ها" },
    { icon: <Calendar size={20} />, label: "بازی‌ها", href: "/fixtures", desc: "برنامه کامل" },
    { icon: <TrendingUp size={20} />, label: "اخبار", href: "/news", desc: "آخرین اخبار" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      {/* Hero */}
      <div className="text-center space-y-3 py-4">
        <div className="text-6xl animate-bounce">⚽</div>
        <h1 className="text-3xl md:text-4xl font-extrabold gradient-text">فوتبالی‌کو</h1>
        <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
          نتایج زنده، جداول لیگ‌ها و اخبار فوتبال جهان
        </p>
      </div>

      {/* Quick Nav */}
      <div className="grid grid-cols-3 gap-4">
        {featured.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl p-4 text-center transition-all hover:-translate-y-1"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div className="text-blue-400 flex justify-center mb-2">{item.icon}</div>
            <div className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{item.label}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{item.desc}</div>
          </Link>
        ))}
      </div>

      {/* API Notice */}
      {!isApiConfigured() && (
        <div
          className="flex items-start gap-3 rounded-xl p-4"
          style={{ background: "rgba(245, 158, 11, 0.1)", border: "1px solid rgba(245, 158, 11, 0.3)" }}
        >
          <AlertCircle size={20} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-400">حالت نمایشی (Demo Mode)</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
              کلید API تنظیم نشده. داده‌های نمونه نمایش داده می‌شود.{" "}
              <a href="/README.md" className="text-blue-400 hover:underline">راهنمای تنظیم</a>
            </p>
          </div>
        </div>
      )}

      {/* Live Section */}
      <LiveSection initialMatches={liveMatches} />

      {/* Today's Matches */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={18} className="text-blue-400" />
          <h2 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>بازی‌های امروز</h2>
          <span className="text-xs px-2 py-0.5 rounded-full status-upcoming">{notLive.length} بازی</span>
        </div>
        {notLive.length === 0 ? (
          <div
            className="rounded-xl p-8 text-center"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <p style={{ color: "var(--text-muted)" }}>بازی دیگری امروز نیست</p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {notLive.map((m) => (
              <MatchCard key={m.fixture.id} match={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
