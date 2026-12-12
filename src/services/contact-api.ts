import { getApiUrl } from "./api-url";

export interface ContactDetails {
    email: string | null;
    address_en: string | null;
    address_ar: string | null;
    facebook_link: string | null;
    instagram_link: string | null;
    twitter_link: string | null;
    linkedin_link: string | null;
    snapchat_link: string | null;
    first_phone_number: string | null;
    second_phone_number: string | null;
}

export const EMPTY_CONTACTS: ContactDetails = {
    email: null,
    address_en: null,
    address_ar: null,
    facebook_link: null,
    instagram_link: null,
    twitter_link: null,
    linkedin_link: null,
    snapchat_link: null,
    first_phone_number: null,
    second_phone_number: null,
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readContactField(record: Record<string, unknown>, key: keyof ContactDetails): string | null {
    const value = record[key];
    if (value === undefined || value === null) {
        return null;
    }
    if (typeof value !== "string") {
        throw new Error(`Contacts API returned an invalid "${key}" field.`);
    }
    return value;
}

function parseContacts(value: unknown): ContactDetails {
    if (value === null) {
        return EMPTY_CONTACTS;
    }
    if (!isRecord(value)) {
        throw new Error("Contacts API returned an invalid response.");
    }

    return {
        email: readContactField(value, "email"),
        address_en: readContactField(value, "address_en"),
        address_ar: readContactField(value, "address_ar"),
        facebook_link: readContactField(value, "facebook_link"),
        instagram_link: readContactField(value, "instagram_link"),
        twitter_link: readContactField(value, "twitter_link"),
        linkedin_link: readContactField(value, "linkedin_link"),
        snapchat_link: readContactField(value, "snapchat_link"),
        first_phone_number: readContactField(value, "first_phone_number"),
        second_phone_number: readContactField(value, "second_phone_number"),
    };
}

export async function getContacts(signal?: AbortSignal): Promise<ContactDetails> {
    const response = await fetch(getApiUrl("/contacts"), {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal,
    });
    if (!response.ok) {
        throw new Error(`Contacts API request failed with status ${response.status}.`);
    }

    const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("application/json")) {
        throw new Error("Contacts API returned a non-JSON response.");
    }

    return parseContacts(await response.json());
}
