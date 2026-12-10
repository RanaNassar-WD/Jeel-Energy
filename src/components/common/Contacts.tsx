import type { ContactDetails } from "@/services/contact-api";

export type { ContactDetails } from "@/services/contact-api";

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

export function getSocialHref(value: ContactDetails[SocialLinkKey]): string | null {
    const href = value?.trim();
    if (!href) {
        return null;
    }
    return /^https?:\/\//i.test(href) ? href : `https://${href}`;
}
