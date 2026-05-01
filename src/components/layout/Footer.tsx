export function Footer({ locale }: { locale: string }) {
  const isFa = locale === "fa";
  return (
    <footer className="border-t mt-16" style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚽</span>
            <span className="font-bold gradient-text">{isFa ? "فوتبالی‌کو" : "FootballCo"}</span>
          </div>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {isFa ? "داده‌ها از " : "Data from "}
            <a href="https://www.api-football.com" target="_blank" rel="noopener" className="text-blue-400 hover:underline">API-Football</a>
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {isFa ? "ساخته شده با ❤️" : "Made with ❤️"}
          </p>
        </div>
      </div>
    </footer>
  );
}
