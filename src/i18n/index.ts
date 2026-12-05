import { useSettingsStore } from "../store/settings";
import { zh } from "./zh";
import { en } from "./en";
import { fa } from "./fa";

export type Translations = typeof zh;

export type ResolvedLocale = "zh" | "en" | "fa";

/** Locales that are written right-to-left. */
const RTL_LOCALES: ReadonlySet<ResolvedLocale> = new Set(["fa"]);

export function isRtlLocale(locale: ResolvedLocale): boolean {
  return RTL_LOCALES.has(locale);
}

/** Resolve a persisted language setting to the locales supported by the UI. */
export function resolveLocale(lang: string): ResolvedLocale {
  if (lang === "zh") return "zh";
  if (lang === "en") return "en";
  if (lang === "fa") return "fa";
  // "system" — detect from browser
  if (typeof navigator !== "undefined") {
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith("zh")) return "zh";
    if (browserLang.startsWith("fa")) return "fa";
    return "en";
  }
  return "zh";
}

/** Locale used for design-system catalog text, which only ships zh and en. */
export function resolveCatalogLanguage(lang: string): "zh" | "en" {
  const locale = resolveLocale(lang);
  return locale === "zh" ? "zh" : "en";
}

/** BCP-47 tag used for Intl date/number formatting. */
export function intlLocaleFor(locale: ResolvedLocale): string {
  if (locale === "zh") return "zh-CN";
  if (locale === "fa") return "fa-IR";
  return "en-US";
}

const TRANSLATIONS: Record<ResolvedLocale, Translations> = { zh, en, fa };

/** Read and resolve the current UI language without subscribing to React state. */
export function getResolvedLocale(): ResolvedLocale {
  return resolveLocale(useSettingsStore.getState().system.language);
}

/** Non-reactive — reads current language from store directly.
 *  Use in non-React code (e.g. mergeMessages). */
export function getT(): Translations {
  return TRANSLATIONS[getResolvedLocale()];
}

/** Reactive hook — the resolved UI locale, for locale-aware formatting. */
export function useResolvedLocale(): ResolvedLocale {
  const language = useSettingsStore((s) => s.system.language);
  return resolveLocale(language);
}

/** Reactive hook — re-renders when language setting changes. */
export function useT(): Translations {
  return TRANSLATIONS[useResolvedLocale()];
}
