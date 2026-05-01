"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Menu, X, Sun, Moon, Radio, Globe } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface NavbarProps { locale: string }

export function Navbar({ locale }: NavbarProps) {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const isRtl = locale === "fa";

  const navLinks = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/news`, label: t("news") },
    { href: `/${locale}/leagues`, label: t("leagues") },
    { href: `/${locale}/fixtures`, label: t("fixtures") },
    { href: `/${locale}/live`, label: t("live"), live: true },
  ];

  const toggleLocale = () => {
    const newLocale = locale === "fa" ? "en" : "fa";
    // Replace locale prefix in current path
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`) || `/${newLocale}`;
    router.push(newPath);
  };

  return (
    <nav className="navbar-glass fixed top-0 left-0 right-0 z-50 h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between gap-3">
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2 flex-shrink-0">
          <span className="text-2xl">⚽</span>
          <span className="font-extrabold text-base sm:text-lg gradient-text hidden xs:block">
            {locale === "fa" ? "فوتبالی‌کو" : "FootballCo"}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                pathname === link.href ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              {link.live && <span className="live-dot w-1.5 h-1.5 rounded-full bg-green-500" />}
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          {searchOpen ? (
            <div className="flex items-center gap-2">
              <input
                autoFocus value={query} onChange={e => setQuery(e.target.value)}
                placeholder={tCommon("search_placeholder")}
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 w-44"
              />
              <button onClick={() => setSearchOpen(false)} className="text-slate-400 hover:text-white"><X size={16} /></button>
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all">
              <Search size={17} />
            </button>
          )}

          {/* Language switcher */}
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all hover:bg-white/5"
            style={{ color: "var(--text-secondary)", borderColor: "var(--border)" }}
            title={locale === "fa" ? "Switch to English" : "تغییر به فارسی"}
          >
            <Globe size={14} />
            {locale === "fa" ? "EN" : "FA"}
          </button>

          {/* Theme */}
          <button onClick={toggle} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all">
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 navbar-glass border-t animate-fade-in" style={{ borderColor: "var(--border)" }}>
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-all border-b",
                pathname === link.href ? "text-blue-400 bg-blue-500/10" : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
              style={{ borderColor: "var(--border)" }}
            >
              {link.live && <span className="live-dot w-2 h-2 rounded-full bg-green-500" />}
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
