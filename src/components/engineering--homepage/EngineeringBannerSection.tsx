
"use client"
import { useCircularTextByClass } from '@/customHooks/useCircularTextByClass';
import Link from 'next/link';
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { useLocale } from '@/contexts/LocaleContext';
import { getDictionary } from "../../../public/locales/dictionaries";

const EngineeringBannerSection = () => {
    useCircularTextByClass("circular-text");
    const { locale } = useLocale();
    const bannerText = getDictionary(locale).banner;
    const bannerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!bannerRef.current) return;

        const banner = bannerRef.current;
        const strips = banner.querySelectorAll('.banner-strip');

        const animateStrips = () => {
            gsap.fromTo(strips,
                { clipPath: 'inset(0 0 100% 0)' },
                {
                    clipPath: 'inset(0 0 0% 0)',
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power2.out'
                }
            );
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateStrips();
                    }
                });
            },
            { threshold: 0.2 }
        );

        observer.observe(banner);

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div className="home1-banner-section mb-100 mt-120" style={{
                backgroundImage: 'url(/assets/img/home6/footer-bg.png), linear-gradient(180deg, #0B0B1D 0%, #0B0B1D 100%)',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                paddingLeft: '0',
                paddingRight: '0'
            }}>
                <div className="container-fluid">
                    <div className="banner-wrapper" ref={bannerRef} style={{ position: 'relative', overflow: 'hidden', background: 'none' }}>
                        {/* Vertical strips for animation */}
                        {[...Array(10)].map((_, i) => (
                            <div
                                key={i}
                                className="banner-strip"
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: `${i * 10}%`,
                                    width: '10.5%',
                                    height: '100%',
                                    backgroundImage: 'linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.5) 100%), url(/assets/img/home1/homeBanner1.jpg)',
                                    backgroundSize: '952.38% 100%',
                                    backgroundPosition: `${i * 10.53}% 0`,
                                    backgroundRepeat: 'no-repeat',
                                    zIndex: 0,
                                }}
                            />
                        ))}
                        <div className="banner-content-wrap" style={{ position: 'relative', zIndex: 1 }}>
                            <div className="banner-content wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
                                <h1>{bannerText.title}</h1>
                                <div className="btn-grp">
                                    <Link className="primary-btn-blue" href="/#scroll-services-section">
                                        <span>{bannerText.services}</span>
                                        <span>{bannerText.services}</span>
                                        <svg className="arrow" width={23} height={23} viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
                                            <g>
                                                <path d="M0.113861 0H22.9999V4.28425L4.32671 22.9997L0 18.7154L12.7524 6.08815L0.113861 6.20089V0Z" />
                                                <path d="M23 22.9996V8.56848L16.8516 14.6566V22.9996H23Z" />
                                            </g>
                                        </svg>
                                    </Link>
                                    <Link className="discuss-btn" href="#scroll-contact-section">
                                        {bannerText.discuss}
                                        <svg width={9} height={9} viewBox="0 0 9 9" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0.0445549 0H9.00008V1.67647L1.69308 9L0 7.32353L4.99014 2.38235L0.0445549 2.42647V0Z" />
                                            <path d="M9.0002 8.99999V3.35294L6.59424 5.73529V8.99999H9.0002Z" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EngineeringBannerSection
