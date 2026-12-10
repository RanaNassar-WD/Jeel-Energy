"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { getLocalizedField, LOCALE_COOKIE_NAME, type Locale } from "@/utils/locale";

export type { Locale } from "@/utils/locale";

interface LocaleContextValue {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    field: (english: string | null | undefined, arabic: string | null | undefined) => string;
    isArabic: boolean;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const localeSubscribers = new Set<() => void>();

function subscribeToLocale(listener: () => void) {
    localeSubscribers.add(listener);
    return () => localeSubscribers.delete(listener);
}

export function LocaleProvider({
    children,
    initialLocale,
    hasLocaleCookie,
}: {
    children: React.ReactNode;
    initialLocale: Locale;
    hasLocaleCookie: boolean;
}) {
    const router = useRouter();
    const localeOverride = useRef<Locale | null>(null);
    const getLocaleSnapshot = useCallback((): Locale => {
        if (localeOverride.current) {
            return localeOverride.current;
        }
        if (hasLocaleCookie) {
            return initialLocale;
        }
        return window.localStorage.getItem(LOCALE_COOKIE_NAME) === "ar" ? "ar" : "en";
    }, [hasLocaleCookie, initialLocale]);
    const getServerLocaleSnapshot = useCallback(() => initialLocale, [initialLocale]);
    const locale = useSyncExternalStore(subscribeToLocale, getLocaleSnapshot, getServerLocaleSnapshot);

    useEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    }, [locale]);

    const setLocale = (nextLocale: Locale) => {
        if (nextLocale === locale) {
            return;
        }

        localeOverride.current = nextLocale;
        window.localStorage.setItem(LOCALE_COOKIE_NAME, nextLocale);
        document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
        localeSubscribers.forEach((listener) => listener());
        router.refresh();
    };

    useEffect(() => {
        const savedLocale = window.localStorage.getItem(LOCALE_COOKIE_NAME);
        if (hasLocaleCookie) {
            window.localStorage.setItem(LOCALE_COOKIE_NAME, initialLocale);
            if (localeOverride.current === initialLocale) {
                localeOverride.current = null;
            }
            return;
        }

        const legacyLocale = savedLocale === "ar" ? "ar" : "en";
        window.localStorage.setItem(LOCALE_COOKIE_NAME, legacyLocale);
        document.cookie = `${LOCALE_COOKIE_NAME}=${legacyLocale}; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
        if (legacyLocale !== initialLocale) {
            router.refresh();
        }
    }, [hasLocaleCookie, initialLocale, router]);

    const field = (english: string | null | undefined, arabic: string | null | undefined) => {
        return getLocalizedField(locale, english, arabic);
    };

    return (
        <LocaleContext.Provider value={{ locale, setLocale, field, isArabic: locale === "ar" }}>
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale() {
    const context = useContext(LocaleContext);
    if (!context) {
        throw new Error("useLocale must be used within LocaleProvider");
    }
    return context;
}
