export type Locale = "en" | "ar";

export const LOCALE_COOKIE_NAME = "jeel-locale";

export function getLocalizedField(
    locale: Locale,
    english: string | null | undefined,
    arabic: string | null | undefined,
): string {
    const value = locale === "ar" ? arabic : english;
    return value ?? (locale === "ar" ? english : arabic) ?? "";
}
