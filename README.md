# ⚽ فوتبالی‌کو v2 — CloudFootball

وب‌اپلیکیشن مدرن نتایج فوتبال با پشتیبانی دو زبانه فارسی و انگلیسی

---

## ✨ ویژگی‌ها

- 🔴 **نتایج زنده** با به‌روزرسانی خودکار هر ۴۵ ثانیه
- 📅 **بازی‌های ۷ روز گذشته تا ۷ روز آینده** با فیلتر تاریخ
- 🏆 **جدول رده‌بندی فصل جاری** (تشخیص خودکار سال فصل)
- 🎯 **مرحله حذفی** با براکت بصری (UCL و سایر جام‌ها)
- ⚽ **جزئیات کامل بازی**: رویدادها، آمار، ترکیب‌ها
- 🌐 **دو زبانه**: فارسی (RTL) و انگلیسی (LTR)
- 🌙 **تم تیره/روشن**
- 📰 **۱۰ خبر نمونه** با قابلیت اتصال RSS در آینده
- 💡 **Fallback کامل** — بدون کلید API هم کار می‌کند

---

## 🔑 دریافت API Key رایگان

### مرحله ۱: ثبت‌نام
به **https://dashboard.api-football.com** بروید و حساب رایگان بسازید.

### مرحله ۲: کپی کلید
در داشبورد، کلید API شما نمایش داده می‌شود (یک رشته ۳۲ کاراکتری).

### مرحله ۳: تنظیم
```bash
cp .env.example .env.local
# فایل .env.local را ویرایش کنید:
NEXT_PUBLIC_API_FOOTBALL_KEY=your_key_here
```

### ⚠️ محدودیت‌های Free Plan
| محدودیت | مقدار |
|---------|-------|
| درخواست در دقیقه | ۱۰ |
| درخواست در روز | ۱۰۰ |
| تاریخچه | ۱ فصل |
| آمار زنده | محدود |

> 💡 پروژه هوشمند است: درخواست‌ها با `revalidate` کَش می‌شوند تا مصرف API کاهش یابد.

---

## 🚀 نصب و اجرا

```bash
# ۱. نصب وابستگی‌ها
npm install

# ۲. تنظیم API Key
cp .env.example .env.local
# ویرایش .env.local

# ۳. اجرا
npm run dev
# → http://localhost:3000
# → به /fa یا /en هدایت می‌شوید
```

---

## 🌐 مسیریابی دو زبانه

پروژه از **next-intl** استفاده می‌کند:

| مسیر | زبان |
|------|------|
| `/fa` | فارسی (RTL) |
| `/en` | English (LTR) |
| `/` | هدایت به `/fa` |

دکمه سوییچ زبان در هدر سایت است.

---

## 🌐 دپلوی روی Vercel

### روش ۱: از GitHub
1. پروژه را روی GitHub push کنید
2. به [vercel.com](https://vercel.com) بروید → **New Project**
3. ریپو را انتخاب کنید
4. در **Environment Variables** اضافه کنید:
   ```
   NEXT_PUBLIC_API_FOOTBALL_KEY = your_key
   ```
5. روی **Deploy** کلیک کنید

### روش ۲: CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## 🏗️ ساختار پروژه

```
src/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx          # خانه
│   │   ├── live/             # نتایج زنده
│   │   ├── news/             # اخبار
│   │   ├── leagues/          # رقابت‌ها + جداول + براکت حذفی
│   │   ├── fixtures/         # بازی‌ها با فیلتر ۱۵ روزه
│   │   └── match/[id]/       # جزئیات بازی
│   └── api/football/         # API Proxy Route
├── components/
│   ├── layout/               # Navbar, Footer, ThemeProvider
│   ├── match/                # MatchCard, EventTimeline, Stats, Lineups
│   ├── league/               # LeagueTable, KnockoutBracket
│   └── shared/               # LiveSection (auto-refresh)
├── i18n/                     # routing, request, navigation
├── messages/                 # fa.json, en.json
├── lib/                      # api.ts, mockData.ts, utils.ts
└── types/                    # api.ts
```

---

## 📝 نکات توسعه

### افزودن لیگ جدید
در `src/app/[locale]/leagues/page.tsx` آرایه `LEAGUE_IDS` را ویرایش کنید.

### افزودن جام حذفی جدید
آی‌دی لیگ را به `CUP_IDS` اضافه کنید.

### تنظیم بازه تاریخ
در `DateFilter.tsx` عدد `7` را تغییر دهید (هم گذشته هم آینده).

---

*ساخته شده با ❤️ | Made with ❤️*
# Footballi
