"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getApiUrl } from "@/services/api-url";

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

type SocialLinkKey =
    | "facebook_link"
    | "instagram_link"
    | "twitter_link"
    | "linkedin_link"
    | "snapchat_link";

export const SOCIAL_PLATFORMS: ReadonlyArray<{
    key: SocialLinkKey;
    name: string;
    icon: string;
}> = [
    { key: "facebook_link", name: "Facebook", icon: "bi-facebook" },
    { key: "instagram_link", name: "Instagram", icon: "bi-instagram" },
    { key: "twitter_link", name: "Twitter", icon: "bi-twitter" },
    { key: "linkedin_link", name: "LinkedIn", icon: "bi-linkedin" },
    { key: "snapchat_link", name: "Snapchat", icon: "bi-snapchat" },
];

const EMPTY_CONTACTS: ContactDetails = {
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

const ContactsContext = createContext<ContactDetails | null>(null);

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

export function getSocialHref(value: string | null): string | null {
    const href = value?.trim();
    if (!href) {
        return null;
    }
    return /^https?:\/\//i.test(href) ? href : `https://${href}`;
}

export function useContacts(): ContactDetails {
    const contacts = useContext(ContactsContext);
    if (!contacts) {
        throw new Error("useContacts must be used within Contacts.");
    }
    return contacts;
}

export default function Contacts({ children }: { children: ReactNode }) {
    const [contacts, setContacts] = useState<ContactDetails>(EMPTY_CONTACTS);

    useEffect(() => {
        const controller = new AbortController();

        async function loadContacts() {
            try {
                const response = await fetch(getApiUrl("/contacts"), {
                    headers: { Accept: "application/json" },
                    cache: "no-store",
                    signal: controller.signal,
                });
                if (!response.ok) {
                    throw new Error(`Contacts API request failed with status ${response.status}.`);
                }

                const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
                if (!contentType.includes("application/json")) {
                    throw new Error("Contacts API returned a non-JSON response.");
                }

                const data: unknown = await response.json();
                setContacts(parseContacts(data));
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Unable to load company contact details.", error);
                }
            }
        }

        void loadContacts();
        return () => controller.abort();
    }, []);

    return <ContactsContext.Provider value={contacts}>{children}</ContactsContext.Provider>;
}
