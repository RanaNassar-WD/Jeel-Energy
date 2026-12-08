export function getApiUrl(path: string): string {
    const baseUrl = process.env.NEXT_PUBLIC_JEEL_API_BASE_URL?.trim();
    if (!baseUrl) {
        throw new Error("NEXT_PUBLIC_JEEL_API_BASE_URL is not configured.");
    }

    return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
