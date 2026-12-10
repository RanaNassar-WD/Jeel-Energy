import Breadcrumb from "@/components/common/Breadcrumb";
import type { Article } from "@/services/article-api";
import { getDictionary } from "../../../../public/locales/dictionaries";
import Image from "next/image";
import type { FC } from "react";
import { getLocalizedField, type Locale } from "@/utils/locale";

type ArticleState =
    | { kind: "loading" }
    | { kind: "missing-id" }
    | { kind: "not-found" }
    | { kind: "error" }
    | { kind: "ready"; article: Article };

const ArticleDetailsContent: FC<{ state: ArticleState; locale: Locale }> = ({ state, locale }) => {
    const text = getDictionary(locale).articleDetails;
    const article = state.kind === "ready" ? state.article : null;
    const articleTitle = article
        ? getLocalizedField(locale, article.title_en, article.title_ar) || text.breadcrumb
        : text.breadcrumb;
    const articleDescription = article
        ? getLocalizedField(locale, article.description_en, article.description_ar)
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

const ArticleDetailsPage: FC<{ state: ArticleState; locale: Locale }> = ({ state, locale }) => {
    return <ArticleDetailsContent state={state} locale={locale} />;
};

export default ArticleDetailsPage;
