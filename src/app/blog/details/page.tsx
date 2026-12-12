import { Suspense } from "react";
import ArticleDetailsView from "./ArticleDetailsView";
import ArticleDetailsClient from "./ArticleDetailsClient";

export default function ArticleDetailsPage() {
    return (
        <Suspense fallback={<ArticleDetailsView state={{ kind: "loading" }} locale="en" />}>
            <ArticleDetailsClient />
        </Suspense>
    );
}
