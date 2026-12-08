"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/common/Breadcrumb";
import { useLocale } from "@/contexts/LocaleContext";
import { getDictionary } from "../../../public/locales/dictionaries";
import { getAllArticles, type Article } from "@/services/article-api";

const ARTICLES_PER_PAGE = 9;
const fallbackImages = [
    "/assets/img/home6/service-card-1.jpg",
    "/assets/img/home6/service-card-2.jpg",
    "/assets/img/home6/service-card-3.jpg",
    "/assets/img/home6/service-card-4.jpg",
    "/assets/img/home6/service-card-5.jpg",
    "/assets/img/home6/service-card-6.jpg",
    "/assets/img/innerpages/blog-img1.jpg",
    "/assets/img/innerpages/blog-img2.jpg",
    "/assets/img/innerpages/blog-img3.jpg",
];
const animationDelays = [200, 400, 600, 800, 800, 600, 400, 200, 200];

interface BlogArticleCardProps {
    article: Article;
    imageIndex: number;
    animationDelay: number;
    articleCategory: string;
    readMore: string;
    field: (english: string | null | undefined, arabic: string | null | undefined) => string;
}

function BlogArticleCard({
    article,
    imageIndex,
    animationDelay,
    articleCategory,
    readMore,
    field,
}: BlogArticleCardProps) {
    const title = field(article.title_en, article.title_ar) || articleCategory;
    const description = field(article.description_en, article.description_ar);
    const href = `/blog/details?id=${article.id}`;
    const image = article.file_name || fallbackImages[imageIndex % fallbackImages.length];

    return (
        <div
            className="col-lg-4 col-md-6 wow animate fadeInDown"
            data-wow-delay={`${animationDelay}ms`}
            data-wow-duration="1500ms"
        >
            <div className="blog-card magnetic-item">
                <div className="blog-img-wrap">
                    <Link className="blog-img" href={href}>
                        <Image width={416} height={230} src={image} alt={title} />
                    </Link>
                    <div className="blog-meta">
                        <ul>
                            <li><Link className="blog-date" href="/blog">{articleCategory}</Link></li>

                        </ul>
                    </div>
                </div>
                <div className="blog-content">
                    <h5><Link href={href}>{title}</Link></h5>
                    {description && <p>{description}</p>}
                    <Link href={href} className="read-btn">
                        <span>{readMore}</span>
                        <svg width={15} height={15} viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
                            <g>
                                <path d="M7.23241 0.232893L14.3936 7.39408L13.053 8.73466L1.35388 8.74787L1.3406 6.05345L9.28207 6.0926L5.2921 2.17319L7.23241 0.232893Z" />
                                <path d="M7.19784 14.5909L11.7135 10.0753L7.88453 10.0564L5.27394 12.667L7.19784 14.5909Z" />
                            </g>
                        </svg>
                    </Link>
                </div>
            </div>
        </div>
    );
}

const BlogPage = () => {
    const { locale, field } = useLocale();
    const text = getDictionary(locale);
    const blogText = text.blog;
    const [articles, setArticles] = useState<Article[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

    useEffect(() => {
        const controller = new AbortController();

        getAllArticles(controller.signal)
            .then((data) => {
                setArticles(data);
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

    const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
    const pageStart = (currentPage - 1) * ARTICLES_PER_PAGE;
    const currentArticles = articles.slice(pageStart, pageStart + ARTICLES_PER_PAGE);
    const changePage = (page: number) => {
        setCurrentPage(page);
        document.getElementById("scroll-section")?.scrollIntoView();
    };

    return (
        <>
            <Breadcrumb
                title={blogText.pageTitle}
                subtitle={blogText.pageSubtitle}
                homeLabel={text.footer.home}
            />
            <div className="blog-grid-page pt-120 mb-120" id="scroll-section">
                <div className="container">
                    {status === "loading" && (
                        <div className="row gy-5 mb-70">
                            <div className="col-lg-12">
                                <p role="status">{blogText.loading}</p>
                            </div>
                        </div>
                    )}
                    {status === "error" && (
                        <div className="row gy-5 mb-70">
                            <div className="col-lg-12">
                                <p role="alert">{blogText.loadError}</p>
                            </div>
                        </div>
                    )}
                    {status === "ready" && articles.length === 0 && (
                        <div className="row gy-5 mb-70">
                            <div className="col-lg-12">
                                <p role="status">{blogText.empty}</p>
                            </div>
                        </div>
                    )}
                    {status === "ready" && articles.length > 0 && (
                        <>
                            <div className="row gy-5 mb-70">
                                {currentArticles.map((article, index) => (
                                    <BlogArticleCard
                                        key={article.id}
                                        article={article}
                                        imageIndex={pageStart + index}
                                        animationDelay={animationDelays[index % animationDelays.length]}
                                        articleCategory={blogText.articleCategory}
                                        readMore={blogText.readMore}
                                        field={field}
                                    />
                                ))}
                            </div>
                            {totalPages > 1 && (
                                <div className="row wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                                    <div className="col-lg-12 d-flex justify-content-center">
                                        <div className="innerpage-pagination-area">
                                            <ul className="paginations">
                                                <li className="page-item paginations-button">
                                                    <a
                                                        href="#scroll-section"
                                                        aria-label={blogText.previousPage}
                                                        aria-disabled={currentPage === 1}
                                                        onClick={(event) => {
                                                            event.preventDefault();
                                                            if (currentPage === 1) {
                                                                return;
                                                            }
                                                            changePage(currentPage - 1);
                                                        }}
                                                    >
                                                        <svg width={14} height={12} viewBox="0 0 14 12" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M13.98 5.66372C13.9099 5.4729 13.7497 5.26524 13.5995 5.16983C13.4493 5.08003 13.0538 5.07442 8.23285 5.04636L3.02639 5.01829L4.91373 3.22795C6.14025 2.06619 6.83111 1.37026 6.88117 1.2524C7.05138 0.848309 6.89619 0.30391 6.55577 0.101865C6.36053 -0.0216073 5.98506 -0.0328321 5.81986 0.0681905C5.75978 0.107477 4.46318 1.31975 2.93128 2.76774C1.05896 4.54124 0.127801 5.46167 0.0727325 5.57953C-0.0774537 5.94433 0.00765182 6.34281 0.303018 6.6571C0.798632 7.17344 5.8549 11.8598 5.99007 11.9271C6.20534 12.0337 6.39057 12.0225 6.63587 11.8991C7.03136 11.697 7.20157 11.0909 6.9863 10.6812C6.93624 10.5858 6.03012 9.699 4.97381 8.71684C3.92251 7.72907 3.05643 6.90966 3.05643 6.88721C3.05143 6.85915 5.38932 6.84231 8.25287 6.84231L13.4493 6.84231L13.6145 6.71884C13.8648 6.52241 13.975 6.32036 13.995 6.0173C14.005 5.87137 14 5.70862 13.98 5.66372Z" />
                                                        </svg>
                                                    </a>
                                                </li>
                                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                                                    <li key={pageNumber} className={`page-item${currentPage === pageNumber ? " active" : ""}`}>
                                                        <a
                                                            href="#scroll-section"
                                                            aria-current={currentPage === pageNumber ? "page" : undefined}
                                                            onClick={(event) => {
                                                                event.preventDefault();
                                                                changePage(pageNumber);
                                                            }}
                                                        >
                                                            {String(pageNumber).padStart(2, "0")}
                                                        </a>
                                                    </li>
                                                ))}
                                                <li className="page-item paginations-button">
                                                    <a
                                                        href="#scroll-section"
                                                        aria-label={blogText.nextPage}
                                                        aria-disabled={currentPage === totalPages}
                                                        onClick={(event) => {
                                                            event.preventDefault();
                                                            if (currentPage === totalPages) {
                                                                return;
                                                            }
                                                            changePage(currentPage + 1);
                                                        }}
                                                    >
                                                        <svg width={14} height={12} viewBox="0 0 14 12" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M0.020025 6.33628C0.0901115 6.5271 0.25031 6.73476 0.400496 6.83017C0.550683 6.91997 0.946172 6.92558 5.76715 6.95364L10.9736 6.98171L9.08627 8.77205C7.85974 9.93381 7.16889 10.6297 7.11883 10.7476C6.94862 11.1517 7.10381 11.6961 7.44423 11.8981C7.63947 12.0216 8.01494 12.0328 8.18014 11.9318C8.24022 11.8925 9.53682 10.6803 11.0687 9.23226C12.941 7.45876 13.8722 6.53833 13.9273 6.42047C14.0775 6.05567 13.9925 5.65719 13.697 5.3429C13.2014 4.82656 8.1451 0.140237 8.00993 0.0728886C7.79466 -0.0337464 7.60943 -0.0225217 7.36413 0.100951C6.96864 0.302995 6.79843 0.909129 7.0137 1.31883C7.06376 1.41424 7.96988 2.301 9.02619 3.28316C10.0775 4.27093 10.9436 5.09034 10.9436 5.11279C10.9486 5.14085 8.61068 5.15769 5.74713 5.15769L0.550683 5.15769L0.385478 5.28116C0.135167 5.47759 0.0250308 5.67964 0.00500557 5.98271C-0.00500609 6.12863 -2.49531e-07 6.29139 0.020025 6.33628Z" />
                                                        </svg>
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

        </>
    );
};

export default BlogPage;
