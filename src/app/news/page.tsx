import { mockNews } from "@/lib/mockData";
import { formatRelativeTime } from "@/lib/utils";
import { Newspaper, ExternalLink } from "lucide-react";

export const revalidate = 300;

export default function NewsPage() {
  const news = mockNews;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Newspaper size={24} className="text-blue-400" />
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>اخبار فوتبال</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>آخرین اخبار از دنیای فوتبال</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {news.map((item) => (
          <article
            key={item.id}
            className="rounded-xl p-5 transition-all hover:-translate-y-1 hover:shadow-lg cursor-pointer"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            {/* Emoji icon */}
            <div className="text-4xl mb-3">{item.image}</div>

            {/* League badge */}
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ background: "var(--bg-secondary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
            >
              {item.league}
            </span>

            <h2
              className="font-bold text-base mt-3 mb-2 leading-relaxed"
              style={{ color: "var(--text-primary)" }}
            >
              {item.title}
            </h2>

            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
              {item.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {formatRelativeTime(item.date)}
              </span>
              <button className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors">
                ادامه مطلب
                <ExternalLink size={12} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Coming soon notice */}
      <div
        className="mt-8 rounded-xl p-6 text-center"
        style={{ background: "var(--bg-card)", border: "1px dashed var(--border)" }}
      >
        <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
          🔜 اتصال به منابع خبری RSS در نسخه بعدی
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          در حال حاضر اخبار نمونه نمایش داده می‌شود
        </p>
      </div>
    </div>
  );
}
