import { getApiUrl } from "./api-url";

export interface AboutContent {
    about_en: string | null;
    about_ar: string | null;
    logo: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNullableString(value: unknown): value is string | null {
    return value === null || typeof value === "string";
}

function isAboutContent(value: unknown): value is AboutContent {
    return (
        isRecord(value) &&
        isNullableString(value.about_en) &&
        isNullableString(value.about_ar) &&
        isNullableString(value.logo)
    );
}

export async function getAboutContent(signal?: AbortSignal): Promise<AboutContent | null> {
    const response = await fetch(getApiUrl("/about-us"), {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal,
    });
    if (!response.ok) {
        throw new Error(`About API request failed with status ${response.status}.`);
    }

    const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("application/json")) {
        throw new Error("About API returned a non-JSON response.");
    }

    const data: unknown = await response.json();
    if (data !== null && !isAboutContent(data)) {
        throw new Error("About API returned an invalid response.");
    }
    return data;
}
