import { cookies } from "next/headers";
import { LOCALE_COOKIE_NAME, type Locale } from "@/utils/locale";

export async function getRequestLocale(): Promise<Locale> {
    const locale = (await cookies()).get(LOCALE_COOKIE_NAME)?.value;
    return locale === "ar" ? "ar" : "en";
}
