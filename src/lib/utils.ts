import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMatchTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function formatMatchTimeEn(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function formatDate(dateStr: string, locale = "fa"): string {
  return new Date(dateStr).toLocaleDateString(locale === "fa" ? "fa-IR" : "en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

export function formatShortDate(dateStr: string, locale = "fa"): string {
  return new Date(dateStr).toLocaleDateString(locale === "fa" ? "fa-IR" : "en-US", {
    month: "short", day: "numeric",
  });
}

export function getStatusColor(short: string): string {
  if (["1H", "2H", "ET", "P", "HT", "BT", "LIVE"].includes(short)) return "live";
  if (["FT", "AET", "PEN", "AWD", "WO"].includes(short)) return "finished";
  if (["CANC", "ABD", "PST", "SUSP"].includes(short)) return "cancelled";
  return "upcoming";
}

export function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

export function getDateOffset(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
}

export function getDateRange(pastDays = 7, futureDays = 7): string[] {
  const dates: string[] = [];
  for (let i = -pastDays; i <= futureDays; i++) {
    dates.push(getDateOffset(i));
  }
  return dates;
}

export function isSameDay(date1: string, date2: string): boolean {
  return date1.split("T")[0] === date2.split("T")[0];
}

export function relativeTime(dateStr: string, locale: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (locale === "fa") {
    if (m < 60) return `${m} دقیقه پیش`;
    if (h < 24) return `${h} ساعت پیش`;
    return `${d} روز پیش`;
  }
  if (m < 60) return `${m} minutes ago`;
  if (h < 24) return `${h} hours ago`;
  return `${d} days ago`;
}
