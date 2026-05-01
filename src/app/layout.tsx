import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "فوتبالی‌کو | FootballCo",
  description: "Live scores, standings and football news",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
