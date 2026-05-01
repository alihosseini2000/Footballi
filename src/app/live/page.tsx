import { getLiveFixtures } from "@/lib/api";
import { LiveSection } from "@/components/shared/LiveSection";

export const revalidate = 30;

export default async function LivePage() {
  const liveMatches = await getLiveFixtures();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
          🔴 نتایج زنده
        </h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          به‌روزرسانی خودکار هر ۳۰ ثانیه
        </p>
      </div>
      <LiveSection initialMatches={liveMatches} />
    </div>
  );
}
