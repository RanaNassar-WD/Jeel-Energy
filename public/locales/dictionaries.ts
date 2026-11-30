import type { Locale } from "@/contexts/LocaleContext";
import { ar } from "./ar";
import { en } from "./en";

const dictionaries = {
    en,
    ar,
} as const;

export function getDictionary(locale: Locale) {
    return dictionaries[locale];
}
