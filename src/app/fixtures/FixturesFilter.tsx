"use client";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  selectedDate: string;
}

function getDateRange() {
  const dates = [];
  for (let i = -3; i <= 4; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push(d.toISOString().split("T")[0]);
  }
  return dates;
}

function formatShortDate(dateStr: string): { day: string; weekday: string; isToday: boolean } {
  const d = new Date(dateStr);
  const today = new Date().toISOString().split("T")[0];
  return {
    day: d.toLocaleDateString("fa-IR", { day: "numeric" }),
    weekday: d.toLocaleDateString("fa-IR", { weekday: "short" }),
    isToday: dateStr === today,
  };
}

export function FixturesFilter({ selectedDate }: Props) {
  const router = useRouter();
  const dates = getDateRange();

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar">
      {dates.map((date) => {
        const { day, weekday, isToday } = formatShortDate(date);
        const isSelected = date === selectedDate;
        return (
          <button
            key={date}
            onClick={() => router.push(`/fixtures?date=${date}`)}
            className={cn(
              "flex-shrink-0 flex flex-col items-center px-4 py-2.5 rounded-xl text-sm transition-all min-w-[64px]",
              isSelected
                ? "bg-blue-600 text-white"
                : "hover:bg-white/5"
            )}
            style={
              !isSelected
                ? { background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)" }
                : undefined
            }
          >
            <span className={cn("text-xs", isSelected ? "text-blue-200" : undefined)} style={!isSelected ? { color: "var(--text-muted)" } : undefined}>
              {isToday ? "امروز" : weekday}
            </span>
            <span className="font-bold text-base">{day}</span>
          </button>
        );
      })}
    </div>
  );
}
