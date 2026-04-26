export type Lang = "darija" | "ar" | "en" | "fr" | "es";

export const DEFAULT_LANG: Lang = "darija";
export const LANGUAGE_KEY = "maskan-student-language";

export function getSavedLanguage(): Lang {
  if (typeof window === "undefined") return DEFAULT_LANG;

  const saved = window.localStorage.getItem(LANGUAGE_KEY);

  if (
    saved === "darija" ||
    saved === "ar" ||
    saved === "en" ||
    saved === "fr" ||
    saved === "es"
  ) {
    return saved;
  }

  return DEFAULT_LANG;
}

export function saveLanguage(lang: Lang) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LANGUAGE_KEY, lang);
}