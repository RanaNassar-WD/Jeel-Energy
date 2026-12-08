import { getApiUrl } from "./api-url";

export interface Article {
    id: number;
    title_en: string | null;
    title_ar: string | null;
    description_en: string | null;
    description_ar: string | null;
    file_name: string | null;
}

export class ArticleApiError extends Error {
    constructor(
        public readonly status: number,
        message: string,
    ) {
        super(message);
        this.name = "ArticleApiError";
    }
}

async function requestJson(path: string, signal?: AbortSignal): Promise<unknown> {
    const response = await fetch(getApiUrl(path), {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal,
    });

    if (!response.ok) {
        throw new ArticleApiError(response.status, `Article API request failed with status ${response.status}.`);
    }

    const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("application/json")) {
        throw new Error("Article API returned a non-JSON response.");
    }

    return response.json();
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isArticle(value: unknown): value is Article {
    if (!isRecord(value)) {
        return false;
    }

    return (
        typeof value.id === "number" &&
        Number.isSafeInteger(value.id) &&
        (value.title_en === null || typeof value.title_en === "string") &&
        (value.title_ar === null || typeof value.title_ar === "string") &&
        (value.description_en === null || typeof value.description_en === "string") &&
        (value.description_ar === null || typeof value.description_ar === "string") &&
        (value.file_name === null || typeof value.file_name === "string")
    );
}

function findArticle(value: unknown, id: number, depth = 0): Article | null {
    if (depth > 3) {
        return null;
    }

    if (Array.isArray(value)) {
        return value.reduce<Article | null>(
            (match, item) => match ?? findArticle(item, id, depth + 1),
            null,
        );
    }

    if (!isRecord(value)) {
        return null;
    }

    if (isArticle(value) && value.id === id) {
        return value;
    }

    for (const key of ["article", "articles", "data"]) {
        if (key in value) {
            const article = findArticle(value[key], id, depth + 1);
            if (article) {
                return article;
            }
        }
    }

    return null;
}

export async function getAllArticles(signal?: AbortSignal): Promise<Article[]> {
    const data = await requestJson("/getAllArticles", signal);
    if (!Array.isArray(data)) {
        throw new Error("Article API returned an invalid articles list.");
    }

    const articles = data.filter(isArticle);
    if (articles.length !== data.length) {
        throw new Error("Article API returned an invalid articles list.");
    }

    return articles;
}

export async function getArticleById(id: number, signal?: AbortSignal): Promise<Article> {
    if (!Number.isSafeInteger(id) || id < 1) {
        throw new RangeError("Article id must be a positive integer.");
    }

    const data = await requestJson(`/getArticleById/${id}`, signal);
    const article = findArticle(data, id);
    if (!article) {
        throw new Error("Article API returned an invalid article detail response.");
    }

    return article;
}
