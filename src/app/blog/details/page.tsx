"use client";

import Breadcrumb from "@/components/common/Breadcrumb";
import { useLocale } from "@/contexts/LocaleContext";
import { ArticleApiError, getArticleById, type Article } from "@/services/article-api";
import { getDictionary } from "../../../../public/locales/dictionaries";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FC } from "react";

type ArticleState =
    | { kind: "loading" }
    | { kind: "missing-id" }
    | { kind: "not-found" }
    | { kind: "error" }
    | { kind: "ready"; article: Article };

type ArticleLoadResult =
    | { id: number; kind: "not-found" }
    | { id: number; kind: "error" }
    | { id: number; kind: "ready"; article: Article };

const ArticleDetailsContent: FC = () => {
    const searchParams = useSearchParams();
    const { locale, field } = useLocale();
    const text = getDictionary(locale).articleDetails;
    const id = searchParams.get("id");
    const numericId = Number(id);
    const hasValidId = id !== null && /^[1-9]\d*$/.test(id) && Number.isSafeInteger(numericId);
    const [result, setResult] = useState<ArticleLoadResult | null>(null);

    useEffect(() => {
        if (!hasValidId) {
            return;
        }

        const controller = new AbortController();
        getArticleById(numericId, controller.signal)
            .then((article) => {
                if (!controller.signal.aborted) {
                    setResult({ id: numericId, kind: "ready", article });
                }
            })
            .catch((error: unknown) => {
                if (controller.signal.aborted) {
                    return;
                }

                if (error instanceof ArticleApiError && error.status === 404) {
                    setResult({ id: numericId, kind: "not-found" });
                    return;
                }

                console.error("Failed to load article details.", error);
                setResult({ id: numericId, kind: "error" });
            });

        return () => controller.abort();
    }, [hasValidId, numericId]);

    const state: ArticleState = !hasValidId
        ? { kind: "missing-id" }
        : result?.id === numericId
            ? result
            : { kind: "loading" };
    const article = state.kind === "ready" ? state.article : null;
    const articleTitle = article
        ? field(article.title_en, article.title_ar) || text.breadcrumb
        : text.breadcrumb;
    const articleDescription = article
        ? field(article.description_en, article.description_ar)
        : "";
    const statusMessage = state.kind === "loading"
        ? text.loading
        : state.kind === "missing-id"
            ? text.selectArticle
            : state.kind === "not-found"
                ? text.notFound
                : state.kind === "error"
                    ? text.loadError
                    : "";

    return (
        <>
            <Breadcrumb
                title={text.breadcrumb}
                subtitle={article ? articleTitle : text.subtitle}
            />
            {article ? (
                <section className="service-details-page-wrap pt-120 mb-120" id="scroll-section">
                    <div className="container">
                        <div className="row gy-md-5 gy-4 align-items-center">
                            <div className={article.file_name ? "col-lg-8" : "col-12"}>
                                <div className="service-details-content">
                                    <h2>{articleTitle}</h2>
                                    {articleDescription && (
                                        <p style={{ whiteSpace: "pre-line" }}>{articleDescription}</p>
                                    )}
                                </div>
                            </div>
                            {article.file_name && (
                                <div className="col-lg-4">
                                    <div className="service-details-img">
                                        <Image
                                            width={960}
                                            height={470}
                                            src={article.file_name}
                                            alt={articleTitle}
                                            sizes="(max-width: 991px) 100vw, 33vw"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            ) : (
                <div className="service-details-page-wrap pt-120 mb-120" id="scroll-section" aria-live="polite">
                    <div className="container">
                        <p role={state.kind === "error" ? "alert" : "status"}>{statusMessage}</p>
                    </div>
                </div>
            )}
        </>
    );
};

const ArticleDetailsPage: FC = () => {
    const { locale } = useLocale();
    const text = getDictionary(locale).articleDetails;

    return (
        <Suspense
            fallback={
                <>
                    <Breadcrumb title={text.breadcrumb} subtitle={text.subtitle} />
                    <div className="service-details-page-wrap pt-120 mb-120" aria-live="polite">
                        <div className="container">
                            <p role="status">{text.loading}</p>
                        </div>
                    </div>
                </>
            }
        >
            <ArticleDetailsContent />
        </Suspense>
    );
};

export default ArticleDetailsPage;
