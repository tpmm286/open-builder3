# فارسی‌سازی و پشتیبانی راست‌به‌چپ (RTL)

## فایل‌های جدید
- `src/i18n/fa.ts` — ترجمهٔ کامل فارسی رابط (۱۳۴۴ کلید، هم‌ساختار با en/zh)
- `src/components/LocaleDirectionProvider.tsx` — تنظیم `<html lang dir>` و جهت Radix

## فایل‌های تغییر‌یافته
- `src/i18n/index.ts` — افزودن locale «fa»، تشخیص خودکار زبان مرورگر، `isRtlLocale`
- `src/i18n/en.ts`, `zh.ts` — کلید `settings.language.fa`
- `src/i18n/parity.test.ts` — تست هم‌خوانی کلیدها و placeholderها برای فارسی
- `src/store/settings/system.ts` — نوع `Language` شامل `fa`
- `src/components/settings/tabs/SystemTab.tsx` — گزینهٔ «فارسی» در تنظیمات زبان
- `src/components/settings/tabs/LocalAgentSettings.tsx` — قالب تاریخ `fa-IR`
- `src/components/design/DesignSystemPanel.tsx`, `src/App.tsx` — زبان کاتالوگ طراحی (fa → en)
- `src/lib/design/review.ts` — خروجی بازبینی طراحی به فارسی
- `src/main.tsx` — پیچیدن برنامه در `LocaleDirectionProvider`
- `src/index.css` — فونت فارسی + قوانین RTL (کد/ادیتور همیشه LTR، آیکن‌های جهت‌دار آینه می‌شوند)
- `src/components/ui/textarea.tsx`, `input.tsx` — `dir="auto"` (کلید/URL همیشه LTR)
- `src/components/chat/MarkdownContent.tsx` — `dir="auto"` برای پاراگراف/لیست/عنوان، بلوک کد LTR
- ۵۵ فایل `.tsx` — تبدیل کلاس‌های `ml/mr/pl/pr/left/right/text-left/...` به معادل منطقی
  (`ms/me/ps/pe/start/end/text-start/...`)؛ در حالت LTR رفتار یکسان، در RTL آینه می‌شود.
- `CodeViewer.preview-scale.test.tsx` — انتظار کلاس `right-2` → `end-2`

## اجرا
    pnpm install
    pnpm typecheck && pnpm test:frontend
    pnpm dev   # Settings → System → Language → فارسی

## فونت (اختیاری)
فونت‌های سیستم استفاده می‌شوند (Vazirmatn اگر نصب باشد). برای باندل کردن:
    pnpm add @fontsource-variable/vazirmatn
و در `src/main.tsx`: `import "@fontsource-variable/vazirmatn";`
