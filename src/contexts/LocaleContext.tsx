"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "en" | "ar";

interface LocaleContextValue {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    field: (english: string | null | undefined, arabic: string | null | undefined) => string;
    isArabic: boolean;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(() => {
        if (typeof window === "undefined") return "en";
        const savedLocale = window.localStorage.getItem("jeel-locale");
        return savedLocale === "ar" ? "ar" : "en";
    });

    useEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    }, [locale]);

    const setLocale = (nextLocale: Locale) => {
        setLocaleState(nextLocale);
        window.localStorage.setItem("jeel-locale", nextLocale);
    };

    const field = (english: string | null | undefined, arabic: string | null | undefined) => {
        const value = locale === "ar" ? arabic : english;
        return value ?? (locale === "ar" ? english : arabic) ?? "";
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
