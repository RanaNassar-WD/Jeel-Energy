import { Suspense } from "react";
import BlogPageClient from "./BlogPageClient";
import { getAllArticles, type Article } from "@/services/article-api";

type LoadStatus = "ready" | "error";

async function BlogPageData() {
    let articles: Article[] = [];
    let status: LoadStatus = "ready";

    try {
        articles = await getAllArticles();
    } catch (error) {
        console.error("Failed to load articles.", error);
        status = "error";
    }

    return <BlogPageClient articles={articles} status={status} />;
}

export default function BlogPage() {
    return (
        <Suspense fallback={<BlogPageClient articles={[]} status="loading" />}>
            <BlogPageData />
        </Suspense>
    );
}
