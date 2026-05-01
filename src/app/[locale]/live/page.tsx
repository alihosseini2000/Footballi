import { getLiveFixtures } from "@/lib/api";
import { LiveSection } from "@/components/shared/LiveSection";
import { getTranslations } from "next-intl/server";

export const revalidate = 30;

interface Props { params: Promise<{ locale: string }> }

export default async function LivePage({ params }: Props) {
  const { locale } = await params;
  const isFa = locale === "fa";
  const liveMatches = await getLiveFixtures();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
          🔴 {isFa ? "نتایج زنده" : "Live Scores"}
        </h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {isFa ? "به‌روزرسانی خودکار هر ۴۵ ثانیه" : "Auto-refreshes every 45 seconds"}
        </p>
      </div>
      <LiveSection initialMatches={liveMatches} locale={locale} />
    </div>
  );
}
