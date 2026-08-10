"use client";
import Link from 'next/link'
import React, { useMemo } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, {
    Autoplay,
    EffectFade,
    Navigation,
    Pagination,
} from "swiper";
import Image from 'next/image';
import { SwiperOptions } from 'swiper/types';


const HomeServiceSection:React.FC = () => {
    SwiperCore.use([Autoplay, EffectFade, Navigation, Pagination]);
    const settings:SwiperOptions = useMemo(() => {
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
                            <span>Best Solutions</span>
                            <h2>Our Services</h2>
                            <p>Sed nisl eros, condimentum nec risus sit amet, finibus conguese.Fusen fringilla est libero sed tempus urna feugiat eu. Curabitur eu feugiat ligu Suspendisse.</p>
                        </div>
                    </div>
                  
                </div>
                <div className="row mb-60">
                    <div className="col-lg-12">
                        <Swiper {...settings} className="swiper home6-service-slider">
                            <div className="swiper-wrapper">
                                <SwiperSlide className="swiper-slide" style={{ height: 'auto' }}>
                                    <div className="service-card3" style={{ height: '100%' }}>
                                        <div className="service-img " style={{ height: '200px', overflow: 'hidden' }}>
                                            <Image width={200} height={200} src="/assets/img/home6/service-1.jpg" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="service-content">
                                            <h4><Link href="/service/details">Drilling Machines Rental</Link></h4>
                                            <Link href="/service/details" className="details-btn">View Details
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
                                            <h4><Link href="/service/details">Manufacturing & Machine Shop</Link></h4>
                                            <Link href="/service/details" className="details-btn">View Details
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
                                            <h4><Link href="/service/details">Safety Equipment & Rig Consumables</Link></h4>
                                            <Link href="/service/details" className="details-btn">View Details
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
                                            <h4><Link href="/service/details">Custom Engineering Support</Link></h4>
                                            <Link href="/service/details" className="details-btn">View Details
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
                                            <h4><Link href="/service/details">Precision Process Services</Link></h4>
                                            <Link href="/service/details" className="details-btn">View Details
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
                                            <h4><Link href="/service/details">Smart Engineering Support</Link></h4>
                                            <Link href="/service/details" className="details-btn">View Details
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
                                            <h4><Link href="/service/details">Custom Tech Solutions</Link></h4>
                                            <Link href="/service/details" className="details-btn">View Details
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
                            <div style={{ cursor: "pointer" }} className="slider-btn service-slider-prev">
                                <i className="bi bi-arrow-left" />
                            </div>
                            <div style={{ cursor: "pointer" }} className="slider-btn service-slider-next">
                                <i className="bi bi-arrow-right" />
                            </div>
                        </div>
                    </div>
                <div className="btn-area d-flex justify-content-center bounce_up">
                    <Link className="primary-btn6 white-bg" href="/blog">
                        View all Service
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
