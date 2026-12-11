import Link from 'next/link'
import type { FC } from 'react'
import Counter from '../common/Counter'
import Image from 'next/image'
import { getLocalizedField, type Locale } from '@/utils/locale'
import { getDictionary } from "../../../public/locales/dictionaries";
import type { AboutContent } from "@/services/about-api";

const HomeAboutSection: FC<{ about: AboutContent | null; locale: Locale }> = ({ about, locale }) => {
    const aboutText = getDictionary(locale).about;

    const description = getLocalizedField(locale, about?.about_en, about?.about_ar);

    return (
        <div className="home6-about-section mb-120" id="scroll-section">
            <div className="container">
                <div className="row gy-md-5 gy-4 mb-90">
                    <div className="col-lg-7 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
                        <div className="about-content">
                            <div className="section-title five">
                                <span>{aboutText.header}</span>
                                <h2>{aboutText.title}</h2>
                                <p style={{ whiteSpace: "pre-line" }}>{description}</p>
                            </div>
                            <div className="experience-area">
                                <Counter
                                    start={0}
                                    end={15}
                                    speed={15}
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
                                                end={50}
                                                speed={45}
                                                as="h2"
                                                className="counter"
                                            />
                                            <span>+</span>
                                        </div>
                                        <span>{aboutText.skilledProfessionals}</span>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-4 col-sm-6 d-flex justify-content-center divider">
                                    <div className="single-countdown">
                                        <div className="number">
                                            <Counter
                                                start={0}
                                                end={25}
                                                speed={15}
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
