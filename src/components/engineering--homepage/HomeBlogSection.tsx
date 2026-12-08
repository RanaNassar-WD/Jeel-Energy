"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { getDictionary } from "../../../public/locales/dictionaries";
import { getAllArticles, type Article } from "@/services/article-api";

interface ArticleCardProps {
    article: Article;
    index: number;
    date: string;
    readMore: string;
    field: (english: string | null | undefined, arabic: string | null | undefined) => string;
}

function ArticleCard({ article, index, date, readMore, field }: ArticleCardProps) {
    const href = `/blog/details?id=${article.id}`;
    const title = field(article.title_en, article.title_ar);
    const description = field(article.description_en, article.description_ar);

    return (
        <div className={`blog-card2 three magnetic-item${index === 0 ? " mb-40" : ""}`}>
            <div className="blog-img">
                <Image
                    width={640}
                    height={510}
                    src={article.file_name || `/assets/img/home6/article-${index + 1}.jpg`}
                    alt={title}
                />
            </div>
            <div className="blog-content-wrap">
                <Link href="/blog" className="blog-date">{date}</Link>
                <div className="blog-content">
                    <h4><Link href={href}>{title}</Link></h4>
                    {description && <p>{description}</p>}
                    <Link href={href} className="details-btn">
                        <span>{readMore}</span>
                        <svg width={15} height={15} viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.23289 0.232893L14.3941 7.39408L13.0535 8.73466L1.35437 8.74787L1.34109 6.05345L9.28256 6.0926L5.29259 2.17319L7.23289 0.232893Z" />
                            <path d="M7.19833 14.5909L11.7139 10.0753L7.88502 10.0564L5.27443 12.667L7.19833 14.5909Z" />
                        </svg>
                    </Link>
                </div>
            </div>
        </div>
    );
}

const HomeBlogSection: React.FC = () => {
    const { locale, field } = useLocale();
    const blogText = getDictionary(locale).blog;
    const [articles, setArticles] = useState<Article[]>([]);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

    useEffect(() => {
        const controller = new AbortController();

        getAllArticles(controller.signal)
            .then((data) => {
                setArticles(data.slice(0, 2));
                setStatus("ready");
            })
            .catch((error: unknown) => {
                if (controller.signal.aborted) {
                    return;
                }

                console.error("Failed to load articles.", error);
                setStatus("error");
            });

        return () => controller.abort();
    }, []);
    return (
        <div className="home6-blog-section mb-120" id="scroll-articles-section">
            <div className="container">
                <div className="row gy-5">
                    <div className="col-lg-6 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
                        <div className="section-title five">
                            <span>{blogText.eyebrow}</span>
                            <h2>{blogText.title}</h2>
                            <p>{blogText.description}</p>
                            <Link className="primary-btn6" href="/blog">
                                {blogText.viewAll}
                                <svg width={28} height={28} viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
                                    <g>
                                        <path d="M14.1952 0.936056L27.5226 14.2634L25.0277 16.7583L3.25495 16.7829L3.23022 11.7684L18.0098 11.8413L10.5842 4.54707L14.1952 0.936056Z" />
                                        <path d="M14.1298 27.657L22.5336 19.2532L15.4078 19.218L10.5493 24.0765L14.1298 27.657Z" />
                                    </g>
                                </svg>
                            </Link>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        {status === "loading" && <p role="status">{blogText.loading}</p>}
                        {status === "error" && <p role="alert">{blogText.loadError}</p>}
                        {status === "ready" && articles.length === 0 && <p role="status">{blogText.empty}</p>}
                        {status === "ready" && articles[0] && (
                            <ArticleCard
                                article={articles[0]}
                                index={0}
                                date={blogText.articleOneDate}
                                readMore={blogText.readMore}
                                field={field}
                            />
                        )}
                        {status === "ready" && articles[1] && (
                            <ArticleCard
                                article={articles[1]}
                                index={1}
                                date={blogText.articleTwoDate}
                                readMore={blogText.readMore}
                                field={field}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>

    )
}

export default HomeBlogSection
