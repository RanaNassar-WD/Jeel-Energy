"use client";

import { useApiResource } from "@/hooks/useApiResource";
import BlogPageClient from "./BlogPageClient";
import { getAllArticles } from "@/services/article-api";

export default function BlogPage() {
    const articles = useApiResource(getAllArticles, "Failed to load articles.");
    return <BlogPageClient
        articles={articles.status === "ready" ? articles.data : []}
        status={articles.status}
    />;
}
