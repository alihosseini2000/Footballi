import { getLiveFixtures, getTodayFixtures, isApiConfigured } from "@/lib/api";
import { MatchCard } from "@/components/match/MatchCard";
import { LiveSection } from "@/components/shared/LiveSection";
import { AlertCircle, Calendar, Trophy, Newspaper, TrendingUp } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export const revalidate = 60;

interface Props { params: Promise<{ locale: string }> }

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("home");
  const isFa = locale === "fa";

  const [liveMatches, todayMatches] = await Promise.all([getLiveFixtures(), getTodayFixtures()]);
  const notLive = todayMatches.filter(m => !["1H","2H","HT","ET","P"].includes(m.fixture.status.short));

  const quickNav = [
    { icon: <Trophy size={20} />, label: isFa ? "رقابت‌ها" : "Competitions", href: `/${locale}/leagues` },
    { icon: <Calendar size={20} />, label: isFa ? "بازی‌ها" : "Fixtures", href: `/${locale}/fixtures` },
    { icon: <Newspaper size={20} />, label: isFa ? "اخبار" : "News", href: `/${locale}/news` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      {/* Hero */}
      <div className="text-center space-y-3 py-4">
        <div className="text-6xl">⚽</div>
        <h1 className="text-3xl md:text-4xl font-extrabold gradient-text">{t("hero_title")}</h1>
        <p className="text-lg" style={{ color: "var(--text-secondary)" }}>{t("hero_sub")}</p>
      </div>

      {/* Quick nav */}
      <div className="grid grid-cols-3 gap-4">
        {quickNav.map(item => (
          <Link key={item.href} href={item.href}
            className="rounded-xl p-4 text-center transition-all hover:-translate-y-1 hover:border-blue-500/40"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <div className="text-blue-400 flex justify-center mb-2">{item.icon}</div>
            <div className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{item.label}</div>
          </Link>
        ))}
      </div>

      {/* Demo notice */}
      {!isApiConfigured() && (
        <div className="flex items-start gap-3 rounded-xl p-4"
          style={{ background: "rgba(245,158,11,.1)", border: "1px solid rgba(245,158,11,.3)" }}>
          <AlertCircle size={20} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-400">{t("demo_title")}</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>{t("demo_desc")}</p>
          </div>
        </div>
      )}

      {/* Live */}
      <LiveSection initialMatches={liveMatches} locale={locale} />

      {/* Today */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={18} className="text-blue-400" />
          <h2 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{t("today_matches")}</h2>
          <span className="text-xs px-2 py-0.5 rounded-full status-upcoming">{notLive.length}</span>
        </div>
        {notLive.length === 0 ? (
          <div className="rounded-xl p-8 text-center" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <p style={{ color: "var(--text-muted)" }}>{t("no_today")}</p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {notLive.map(m => <MatchCard key={m.fixture.id} match={m} locale={locale} />)}
          </div>
        )}
      </div>
    </div>
  );
}
