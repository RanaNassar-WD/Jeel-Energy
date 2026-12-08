"use client"
import Link from 'next/link'
import React, { useRef } from 'react'
import Counter from '../common/Counter'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { getDictionary } from "../../../public/locales/dictionaries";
import { getApiUrl } from "@/services/api-url";

interface AboutContent {
    about_en: string | null;
    about_ar: string | null;
    logo: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNullableString(value: unknown): value is string | null {
    return value === null || typeof value === "string";
}

function isAboutContent(value: unknown): value is AboutContent {
    return (
        isRecord(value) &&
        isNullableString(value.about_en) &&
        isNullableString(value.about_ar) &&
        isNullableString(value.logo)
    );
}

const HomeAboutSection: React.FC = () => {
    const counterRef = useRef(null);
    const { locale } = useLocale();
    const aboutText = getDictionary(locale).about;
    const [about, setAbout] = useState<AboutContent | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadAbout() {
            try {
                const response = await fetch(getApiUrl("/about-us"), {
                    headers: { Accept: "application/json" },
                    cache: "no-store",
                    signal: controller.signal,
                });
                if (!response.ok) {
                    throw new Error(`About API request failed with status ${response.status}.`);
                }

                const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
                if (!contentType.includes("application/json")) {
                    throw new Error("About API returned a non-JSON response.");
                }

                const data: unknown = await response.json();
                if (data !== null && !isAboutContent(data)) {
                    throw new Error("About API returned an invalid response.");
                }
                setAbout(data);
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Unable to load about content.", error);
                }
            }
        }

        void loadAbout();
        return () => controller.abort();
    }, []);

    const description = locale === "ar" ? about?.about_ar : about?.about_en;

    return (
        <div className="home6-about-section mb-120" id="scroll-section">
            <div className="container">
                <div className="row gy-md-5 gy-4 mb-90">
                    <div className="col-lg-7 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
                        <div className="about-content">
                            <div className="section-title five">
                                <span>{aboutText.header}</span>
                                <h2>{aboutText.title}</h2>
                                <p style={{ whiteSpace: "pre-line" }}>{description ?? ""}</p>
                            </div>
                            <div className="experience-area">
                                <Counter
                                    start={0}
                                    end={15}
                                    speed={15}
                                    ref={counterRef}
                                    as="h2"
                                    className={`counter ${locale === "ar" ? "ar-experience-counter" : ""}`}
                                />
                                <span>{aboutText.yearsOfExperience}</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="about-img-wrap magnetic-item">
                            <div className="about-img">
                                {about?.logo && (
                                    <div
                                        style={{
                                            position: "relative",
                                            width: "100%",
                                            maxWidth: "526px",
                                            aspectRatio: "526 / 490",
                                        }}
                                    >
                                        <Image
                                            fill
                                            sizes="(max-width: 991px) 100vw, 526px"
                                            src={about.logo}
                                            alt=""
                                            style={{ objectFit: "contain", clipPath: "none" }}
                                        />
                                    </div>
                                )}
                                <Link href="/#scroll-section" className="about-btn">About Us More</Link>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="row wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                    <div className="col-xl-10">
                        <div className="counter-wrap">
                            <div className="row gy-sm-5 gy-4">
                                <div className="col-lg-4 col-md-4 col-sm-6 d-flex justify-content-center divider">
                                    <div className="single-countdown">
                                        <div className="number">
                                            <Counter
                                                start={0}
                                                end={5}
                                                speed={45}
                                                ref={counterRef}
                                                as="h2"
                                                className="counter"
                                            />
                                            <span>+</span>
                                        </div>
                                        <span>{aboutText.greenSpaces}</span>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-4 col-sm-6 d-flex justify-content-center divider">
                                    <div className="single-countdown">
                                        <div className="number">
                                            <Counter
                                                start={0}
                                                end={15}
                                                speed={15}
                                                ref={counterRef}
                                                as="h2"
                                                className="counter"
                                            />
                                        </div>
                                        <span>{aboutText.projectsCompleted}</span>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-4 col-sm-6 d-flex justify-content-lg-center justify-content-md-end justify-content-center divider">
                                    <div className="single-countdown">
                                        <div className="number">
                                            <Counter
                                                start={0}
                                                end={100}
                                                speed={45}
                                                ref={counterRef}
                                                as="h2"
                                                className="counter"
                                            />
                                            <span>+</span>
                                        </div>
                                        <span>{aboutText.happyClients}</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default HomeAboutSection
