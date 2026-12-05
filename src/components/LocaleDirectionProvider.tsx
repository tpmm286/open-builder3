import { useEffect, type ReactNode } from "react";
import { Direction } from "radix-ui";
import { isRtlLocale, useResolvedLocale } from "../i18n";

/**
 * Keeps <html lang> and <html dir> in sync with the UI language and tells
 * Radix primitives (menus, selects, tabs, tooltips...) about the direction so
 * their placement and keyboard navigation mirror correctly in RTL languages.
 */
export function LocaleDirectionProvider({ children }: { children: ReactNode }) {
  const locale = useResolvedLocale();
  const dir = isRtlLocale(locale) ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale === "zh" ? "zh-CN" : locale;
    root.dir = dir;
  }, [locale, dir]);

  return <Direction.Provider dir={dir}>{children}</Direction.Provider>;
}
