"use client";
import Link from 'next/link'
import React, { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { getDictionary } from "../../../public/locales/dictionaries";

interface Service {
    id: number;
    title_en: string | null;
    title_ar: string | null;
    description_en: string | null;
    description_ar: string | null;
    file_name: string | null;
}

import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, {
    Autoplay,
    EffectFade,
    Navigation,
    Pagination,
} from "swiper";
import Image from 'next/image';
import { SwiperOptions } from 'swiper/types';


const HomeServiceSection: React.FC = () => {
    SwiperCore.use([Autoplay, EffectFade, Navigation, Pagination]);
    const { locale, field } = useLocale();
    const serviceText = getDictionary(locale).services;
    const [services, setServices] = useState<Service[]>([]);

    useEffect(() => {
        fetch("https://jeel-energy.com/api/getAllServices", { headers: { Accept: "application/json" } })
            .then((response) => response.ok ? response.json() : [])
            .then((data: Service[]) => setServices(Array.isArray(data) ? data : []))
            .catch(() => setServices([]));
    }, []);
    const settings: SwiperOptions = useMemo(() => {
        return {
            slidesPerView: "auto",
            speed: 1500,
            spaceBetween: 0,
            autoplay: {
                delay: 2500, // Autoplay duration in milliseconds
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: ".service-slider-next",
                prevEl: ".service-slider-prev",
            },
            breakpoints: {
                280: {
                    slidesPerView: 1,
                },
                386: {
                    slidesPerView: 1,
                },
                576: {
                    slidesPerView: 1,
                },
                768: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 3,
                },
                1200: {
                    slidesPerView: 4,
                },
                1400: {
                    slidesPerView: 4,
                },
            },
        };
    }, []);
    return (
        <div className="home6-service-section mb-0" id="scroll-services-section">
            <div className="container">
                <div className="row g-4 align-items-lg-end justify-content-between mb-70 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
                    <div className="col-lg-7">
                        <div className="section-title five white">
                            <span>{serviceText.eyebrow}</span>
                            <h2>{serviceText.title}</h2>
                            <p>{serviceText.description}</p>
                        </div>
                    </div>

                </div>
                <div className="row mb-60">
                    <div className="col-lg-12">
                        <Swiper key={locale} {...settings} dir={locale === "ar" ? "rtl" : "ltr"} className="swiper home6-service-slider">
                            <div className="swiper-wrapper">
                                <SwiperSlide className="swiper-slide" style={{ height: 'auto' }}>
                                    <div className="service-card3" style={{ height: '100%' }}>
                                        <div className="service-img " style={{ height: '200px', overflow: 'hidden' }}>
                                            <Image width={200} height={200} src="/assets/img/home6/service-1.jpg" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="service-content">
                                            <h4><Link href={services[0] ? `/service/details?id=${services[0].id}` : "/service/details"}>{services[0] ? field(services[0].title_en, services[0].title_ar) : serviceText.drillingMachinesRental}</Link></h4>
                                            <Link href={services[0] ? `/service/details?id=${services[0].id}` : "/service/details"} className="details-btn">
                                                {serviceText.viewDetails}
                                                <svg className="arrow" width={17} height={17} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                                                    <g>
                                                        <path d="M0.0841592 0H17.0002V3.16667L3.19805 17L0 13.8333L9.42583 4.5L0.0841592 4.58333V0Z" />
                                                        <path d="M16.9997 16.9999V6.33325L12.4551 10.8333V16.9999H16.9997Z" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="swiper-slide" style={{ height: 'auto' }}>
                                    <div className="service-card3" style={{ height: '100%' }}>
                                        <div className="service-img" style={{ height: '200px', overflow: 'hidden' }}>
                                            <Image width={200} height={200} src="/assets/img/home6/service-2.jpg" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="service-content">
                                            <h4><Link href={services[1] ? `/service/details?id=${services[1].id}` : "/service/details"}>{services[1] ? field(services[1].title_en, services[1].title_ar) : serviceText.manufacturingMachineShop}</Link></h4>
                                            <Link href="/service/details" className="details-btn">{serviceText.viewDetails}
                                                <svg className="arrow" width={17} height={17} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                                                    <g>
                                                        <path d="M0.0841592 0H17.0002V3.16667L3.19805 17L0 13.8333L9.42583 4.5L0.0841592 4.58333V0Z" />
                                                        <path d="M16.9997 16.9999V6.33325L12.4551 10.8333V16.9999H16.9997Z" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="swiper-slide" style={{ height: 'auto' }}>
                                    <div className="service-card3" style={{ height: '100%' }}>
                                        <div className="service-img" style={{ height: '200px', overflow: 'hidden' }}>
                                            <Image width={200} height={200} src="/assets/img/home6/service-3.jpg" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="service-content">
                                            <h4><Link href={services[2] ? `/service/details?id=${services[2].id}` : "/service/details"}>{services[2] ? field(services[2].title_en, services[2].title_ar) : serviceText.safetyEquipmentRigConsumables}</Link></h4>
                                            <Link href="/service/details" className="details-btn">{serviceText.viewDetails}
                                                <svg className="arrow" width={17} height={17} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                                                    <g>
                                                        <path d="M0.0841592 0H17.0002V3.16667L3.19805 17L0 13.8333L9.42583 4.5L0.0841592 4.58333V0Z" />
                                                        <path d="M16.9997 16.9999V6.33325L12.4551 10.8333V16.9999H16.9997Z" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="swiper-slide" style={{ height: 'auto' }}>
                                    <div className="service-card3" style={{ height: '100%' }}>
                                        <div className="service-img" style={{ height: '200px', overflow: 'hidden' }}>
                                            <Image width={200} height={200} src="/assets/img/home6/service-4.jpg" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="service-content">
                                            <h4><Link href={services[3] ? `/service/details?id=${services[3].id}` : "/service/details"}>{services[3] ? field(services[3].title_en, services[3].title_ar) : serviceText.customEngineeringSupport}</Link></h4>
                                            <Link href="/service/details" className="details-btn">{serviceText.viewDetails}
                                                <svg className="arrow" width={17} height={17} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                                                    <g>
                                                        <path d="M0.0841592 0H17.0002V3.16667L3.19805 17L0 13.8333L9.42583 4.5L0.0841592 4.58333V0Z" />
                                                        <path d="M16.9997 16.9999V6.33325L12.4551 10.8333V16.9999H16.9997Z" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="swiper-slide" style={{ height: 'auto' }}>
                                    <div className="service-card3" style={{ height: '100%' }}>
                                        <div className="service-img" style={{ height: '200px', overflow: 'hidden' }}>
                                            <Image width={200} height={200} src="/assets/img/home6/service-5.jpg" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="service-content">
                                            <h4><Link href={services[4] ? `/service/details?id=${services[4].id}` : "/service/details"}>{services[4] ? field(services[4].title_en, services[4].title_ar) : serviceText.precisionProcessServices}</Link></h4>
                                            <Link href="/service/details" className="details-btn">{serviceText.viewDetails}
                                                <svg className="arrow" width={17} height={17} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                                                    <g>
                                                        <path d="M0.0841592 0H17.0002V3.16667L3.19805 17L0 13.8333L9.42583 4.5L0.0841592 4.58333V0Z" />
                                                        <path d="M16.9997 16.9999V6.33325L12.4551 10.8333V16.9999H16.9997Z" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="swiper-slide" style={{ height: 'auto' }}>
                                    <div className="service-card3" style={{ height: '100%' }}>
                                        <div className="service-img" style={{ height: '200px', overflow: 'hidden' }}>
                                            <Image width={200} height={200} src="/assets/img/home6/service-6.jpg" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="service-content">
                                            <h4><Link href={services[5] ? `/service/details?id=${services[5].id}` : "/service/details"}>{services[5] ? field(services[5].title_en, services[5].title_ar) : serviceText.smartEngineeringSupport}</Link></h4>
                                            <Link href="/service/details" className="details-btn">{serviceText.viewDetails}
                                                <svg className="arrow" width={17} height={17} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                                                    <g>
                                                        <path d="M0.0841592 0H17.0002V3.16667L3.19805 17L0 13.8333L9.42583 4.5L0.0841592 4.58333V0Z" />
                                                        <path d="M16.9997 16.9999V6.33325L12.4551 10.8333V16.9999H16.9997Z" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="swiper-slide" style={{ height: 'auto' }}>
                                    <div className="service-card3" style={{ height: '100%' }}>
                                        <div className="service-img" style={{ height: '200px', overflow: 'hidden' }}>
                                            <Image width={200} height={200} src="/assets/img/home6/service-7.jpg" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="service-content">
                                            <h4><Link href="/service/details">{serviceText.customTechSolutions}</Link></h4>
                                            <Link href="/service/details" className="details-btn">{serviceText.viewDetails}
                                                <svg className="arrow" width={17} height={17} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                                                    <g>
                                                        <path d="M0.0841592 0H17.0002V3.16667L3.19805 17L0 13.8333L9.42583 4.5L0.0841592 4.58333V0Z" />
                                                        <path d="M16.9997 16.9999V6.33325L12.4551 10.8333V16.9999H16.9997Z" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </div>
                        </Swiper>
                    </div>
                </div>
                <div className="col-lg-3 d-flex justify-content-between w-100">
                    <div className="slider-btn-grp four white" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                        <button type="button" aria-label={serviceText.previous} className="slider-btn service-slider-prev">
                            <i className="bi bi-arrow-left" aria-hidden="true" />
                        </button>
                        <button type="button" aria-label={serviceText.next} className="slider-btn service-slider-next">
                            <i className="bi bi-arrow-right" aria-hidden="true" />
                        </button>
                    </div>
                </div>
                <div className="btn-area d-flex justify-content-center bounce_up">
                    <Link className="primary-btn6 white-bg" href="/blog">
                        {serviceText.viewAll}
                        <svg width={28} height={28} viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
                            <g>
                                <path d="M14.1952 0.936056L27.5226 14.2634L25.0277 16.7583L3.25495 16.7829L3.23022 11.7684L18.0098 11.8413L10.5842 4.54707L14.1952 0.936056Z" />
                                <path d="M14.1298 27.657L22.5336 19.2532L15.4078 19.218L10.5493 24.0765L14.1298 27.657Z" />
                            </g>
                        </svg>
                    </Link>
                </div>


            </div>
        </div>


    )
}

export default HomeServiceSection
