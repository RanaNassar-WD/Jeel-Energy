"use client";

import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/contexts/LocaleContext";
import { useApiResource } from "@/hooks/useApiResource";
import ArticleDetailsView from "./ArticleDetailsView";
import { ArticleApiError, getArticleById, type Article } from "@/services/article-api";

type ArticleState =
    | { kind: "loading" }
    | { kind: "missing-id" }
    | { kind: "not-found" }
    | { kind: "error" }
    | { kind: "ready"; article: Article };

export default function ArticleDetailsClient() {
    const searchParams = useSearchParams();
    const { locale } = useLocale();
    const rawId = searchParams.get("id");
    const parsedId = rawId && /^[1-9]\d*$/.test(rawId) ? Number(rawId) : null;
    const id = parsedId !== null && Number.isSafeInteger(parsedId) ? parsedId : null;
    const loadArticle = useCallback(
        (signal: AbortSignal) => id === null
            ? Promise.reject(new RangeError("Article id must be a positive integer."))
            : getArticleById(id, signal),
        [id],
    );
    const articleResource = useApiResource(
        id === null ? null : loadArticle,
        "Failed to load article details.",
    );

    let state: ArticleState;
    if (id === null) {
        state = { kind: "missing-id" };
    } else if (articleResource.status === "ready") {
        state = { kind: "ready", article: articleResource.data };
    } else if (articleResource.status === "error") {
        state = articleResource.error instanceof ArticleApiError && articleResource.error.status === 404
            ? { kind: "not-found" }
            : { kind: "error" };
    } else {
        state = { kind: "loading" };
    }

    return <ArticleDetailsView state={state} locale={locale} />;
}
