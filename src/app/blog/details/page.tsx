import { Suspense } from "react";
import ArticleDetailsView from "./ArticleDetailsView";
import { ArticleApiError, getArticleById, type Article } from "@/services/article-api";
import { getRequestLocale } from "@/services/request-locale";

type ArticleState =
    | { kind: "loading" }
    | { kind: "missing-id" }
    | { kind: "not-found" }
    | { kind: "error" }
    | { kind: "ready"; article: Article };

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function ArticleDetailsData({ searchParams, locale }: { searchParams: SearchParams; locale: "en" | "ar" }) {
    const rawId = (await searchParams).id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    if (!id || !/^[1-9]\d*$/.test(id)) {
        return <ArticleDetailsView state={{ kind: "missing-id" }} locale={locale} />;
    }

    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId)) {
        return <ArticleDetailsView state={{ kind: "missing-id" }} locale={locale} />;
    }

    let state: ArticleState;
    try {
        state = { kind: "ready", article: await getArticleById(numericId) };
    } catch (error) {
        if (error instanceof ArticleApiError && error.status === 404) {
            state = { kind: "not-found" };
        } else {
            console.error("Failed to load article details.", error);
            state = { kind: "error" };
        }
    }

    return <ArticleDetailsView state={state} locale={locale} />;
}

export default async function ArticleDetailsPage({ searchParams }: { searchParams: SearchParams }) {
    const locale = await getRequestLocale();
    return (
        <Suspense fallback={<ArticleDetailsView state={{ kind: "loading" }} locale={locale} />}>
            <ArticleDetailsData searchParams={searchParams} locale={locale} />
        </Suspense>
    );
}
