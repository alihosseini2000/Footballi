import { mockNews } from "@/lib/mockData";
import { relativeTime } from "@/lib/utils";
import { Newspaper } from "lucide-react";

export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  const isFa = locale === "fa";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Newspaper size={24} className="text-blue-400" />
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
            {isFa ? "اخبار فوتبال" : "Football News"}
          </h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {isFa ? "آخرین اخبار از دنیای فوتبال" : "Latest from the world of football"}
          </p>
        </div>
      </div>

      {/* Featured large card */}
      <div
        className="rounded-2xl p-6 mb-6 cursor-pointer transition-all hover:-translate-y-1"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
      >
        <div className="flex flex-col md:flex-row gap-5">
          <div className="text-6xl md:text-7xl flex-shrink-0 flex items-center justify-center w-full md:w-32 h-32 rounded-xl"
            style={{ background: "var(--bg-secondary)" }}>
            {mockNews[0].emoji}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs px-2 py-0.5 rounded-full font-semibold status-upcoming">
                {isFa ? mockNews[0].league : mockNews[0].leagueEn}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "var(--bg-secondary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                {isFa ? mockNews[0].tag : mockNews[0].tagEn}
              </span>
            </div>
            <h2 className="text-xl font-bold mb-2 leading-relaxed" style={{ color: "var(--text-primary)" }}>
              {isFa ? mockNews[0].title : mockNews[0].titleEn}
            </h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
              {isFa ? mockNews[0].description : mockNews[0].descriptionEn}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {relativeTime(mockNews[0].date, locale)}
              </span>
              <button className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                {isFa ? "ادامه مطلب ←" : "Read more →"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of remaining articles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockNews.slice(1).map(item => (
          <article
            key={item.id}
            className="rounded-xl p-4 cursor-pointer transition-all hover:-translate-y-1"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div className="text-4xl mb-3 w-12 h-12 flex items-center justify-center rounded-xl"
              style={{ background: "var(--bg-secondary)" }}>
              {item.emoji}
            </div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-xs px-2 py-0.5 rounded-full status-upcoming">
                {isFa ? item.league : item.leagueEn}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "var(--bg-secondary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                {isFa ? item.tag : item.tagEn}
              </span>
            </div>
            <h2 className="font-bold text-sm mt-2 mb-1.5 leading-relaxed" style={{ color: "var(--text-primary)" }}>
              {isFa ? item.title : item.titleEn}
            </h2>
            <p className="text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
              {isFa ? item.description : item.descriptionEn}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {relativeTime(item.date, locale)}
              </span>
              <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
                {isFa ? "بیشتر" : "More"}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* RSS notice */}
      <div className="mt-8 rounded-xl p-5 text-center"
        style={{ background: "var(--bg-card)", border: "1px dashed var(--border)" }}>
        <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
          {isFa
            ? "🔜 اتصال به منابع RSS در نسخه بعدی فعال می‌شود"
            : "🔜 RSS feed integration coming in the next release"}
        </p>
      </div>
    </div>
  );
}
