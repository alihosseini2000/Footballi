"use client";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface Props { selectedDate: string; locale: string }

export function DateFilter({ selectedDate, locale }: Props) {
  const router = useRouter();
  const isFa = locale === "fa";
  const today = new Date().toISOString().split("T")[0];

  // 7 days past + today + 7 days future = 15 dates
  const dates = Array.from({ length: 15 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i - 7);
    return d.toISOString().split("T")[0];
  });

  return (
    <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
      {dates.map(date => {
        const d = new Date(date);
        const isToday = date === today;
        const isSelected = date === selectedDate;
        const day = d.toLocaleDateString(isFa ? "fa-IR" : "en-US", { day: "numeric" });
        const weekday = d.toLocaleDateString(isFa ? "fa-IR" : "en-US", { weekday: "short" });
        const isPast = date < today;

        return (
          <button
            key={date}
            onClick={() => router.push(`/${locale}/fixtures?date=${date}`)}
            className={cn(
              "flex-shrink-0 flex flex-col items-center px-3.5 py-2 rounded-xl text-sm transition-all min-w-[58px]",
              isSelected ? "bg-blue-600 text-white" : "hover:bg-white/5"
            )}
            style={!isSelected ? {
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: isPast ? "var(--text-muted)" : "var(--text-secondary)",
            } : undefined}
          >
            <span className={cn("text-xs", isSelected ? "text-blue-200" : undefined)}
              style={!isSelected ? { color: "var(--text-muted)" } : undefined}>
              {isToday ? (isFa ? "امروز" : "Today") : weekday}
            </span>
            <span className="font-bold">{day}</span>
          </button>
        );
      })}
    </div>
  );
}
