"use client"
import React, { useEffect, useReducer, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useLocale } from "@/contexts/LocaleContext";
import { getDictionary } from "@/locales/dictionaries";
import { getSocialHref, SOCIAL_PLATFORMS, type ContactDetails } from "@/components/common/Contacts";
import type { ServiceSummary } from "@/services/service-api";

const SERVICE_PAGE_SIZE = 5;
type ServicesStatus = "loading" | "ready" | "error";

interface State {
    activeMenu: string;
    isSidebarOpen: boolean;
    isRightSidebar: boolean;
}

type Action =
    | { type: "TOGGLE_MENU"; menu: string }
    | { type: "TOGGLE_SIDEBAR" }
    | { type: "TOGGLE_RIGHTSIDEBAR" };

const initialState: State = {
    activeMenu: "",
    isSidebarOpen: false,
    isRightSidebar: false,
};

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "TOGGLE_MENU":
            return {
                ...state,
                activeMenu: state.activeMenu === action.menu ? "" : action.menu,
            };
        case "TOGGLE_SIDEBAR":
            return { ...state, isSidebarOpen: !state.isSidebarOpen };
        case "TOGGLE_RIGHTSIDEBAR":
            return { ...state, isRightSidebar: !state.isRightSidebar };
        default:
            return state;
    }
}

const Header: React.FC<{
    contacts: ContactDetails;
    services: ServiceSummary[];
    servicesStatus: ServicesStatus;
}> = ({ contacts, services, servicesStatus }) => {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [isSticky, setIsSticky] = useState(false);
    const isStickyRef = useRef(false);
    const pathname = usePathname();
    const { locale, setLocale, field } = useLocale();
    const dictionary = getDictionary(locale);
    const headerText = dictionary.header;
    const serviceText = dictionary.services;
    const [visibleServicesCount, setVisibleServicesCount] = useState(SERVICE_PAGE_SIZE);
    const servicesListRef = useRef<HTMLUListElement>(null);
    const lastVisibleServiceRef = useRef<HTMLLIElement>(null);
    const isLoadingMoreServicesRef = useRef(false);
    const email = contacts.email ?? "";
    const phoneNumbers = [contacts.first_phone_number, contacts.second_phone_number]
        .filter((phone): phone is string => Boolean(phone?.trim()));
    const address = (locale === "ar" ? contacts.address_ar : contacts.address_en) ?? "";
    const socialLinks = SOCIAL_PLATFORMS.flatMap((platform) => {
        const href = getSocialHref(contacts[platform.key]);
        return href ? [{ ...platform, href }] : [];
    });

    useEffect(() => {
        if (servicesStatus !== "ready" || visibleServicesCount >= services.length) {
            return;
        }

        const list = servicesListRef.current;
        const lastVisibleService = lastVisibleServiceRef.current;
        if (!list || !lastVisibleService) {
            return;
        }

        isLoadingMoreServicesRef.current = false;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !isLoadingMoreServicesRef.current) {
                isLoadingMoreServicesRef.current = true;
                setVisibleServicesCount((count) => Math.min(count + SERVICE_PAGE_SIZE, services.length));
            }
        }, { root: list, rootMargin: "0px 0px 24px" });

        observer.observe(lastVisibleService);
        return () => observer.disconnect();
    }, [services.length, servicesStatus, visibleServicesCount]);

    useEffect(() => {
        const handleScroll = () => {
            const nextIsSticky = window.scrollY > 20;
            if (isStickyRef.current !== nextIsSticky) {
                isStickyRef.current = nextIsSticky;
                setIsSticky(nextIsSticky);
            }
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.classList.add("engineering-home");
    }, []);

    const toggleMenu = (menu: string) => dispatch({ type: "TOGGLE_MENU", menu });
    const toggleRightSidebar = () => dispatch({ type: "TOGGLE_RIGHTSIDEBAR" });

    const toggleSidebar = () => {
        dispatch({ type: "TOGGLE_MENU", menu: "" });
        dispatch({ type: "TOGGLE_SIDEBAR" });
    };

    const visibleServices = services.slice(0, visibleServicesCount);

    const homePaths = ["/", "/industry", "/oil-gas", "/metal-industry", "/textile", "/engineering"];
    const isHomeActive = homePaths.some((path) => (path === "/" ? pathname === "/" : pathname.startsWith(path)));


    return (
        <>
            <div className={`right-sidebar-menu ${state.isRightSidebar ? "show-right-menu" : ""}`}>
                <div className="right-sidebar-menu-wrap">
                    <div className="sidebar-logo-area d-flex justify-content-between align-items-center">
                        <div>
                            <Link href="/"><Image width={157} height={34} alt="image" src="/assets/img/jeel-energy-logo-original-transparent.png" /></Link>

                        </div>
                        <div className="right-sidebar-close-btn" onClick={toggleRightSidebar}>
                            <i className="bi bi-x" />
                        </div>
                    </div>
                    <div className="sidebar-content-wrap">
                        <div className="title-area">
                            <span>{headerText.getInTouch}</span>
                            <h2>{headerText.contectWithJeel}</h2>
                            <p>{headerText.contactBody}</p>
                        </div>
                        <ul className="contact-area">
                            <li>
                                <div className="single-contact">
                                    <div className="icon">
                                        <svg width={33} height={33} viewBox="0 0 33 33" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M26.0808 20.4419C25.4052 19.7385 24.5903 19.3624 23.7267 19.3624C22.87 19.3624 22.0481 19.7315 21.3447 20.435L19.1438 22.6289C18.9627 22.5314 18.7816 22.4408 18.6075 22.3503C18.3568 22.2249 18.12 22.1065 17.918 21.9812C15.8564 20.6718 13.9828 18.9654 12.1859 16.7575C11.3153 15.6571 10.7302 14.7307 10.3054 13.7905C10.8765 13.2681 11.4058 12.7248 11.9212 12.2025C12.1162 12.0075 12.3113 11.8055 12.5063 11.6105C13.9689 10.1478 13.9689 8.25339 12.5063 6.79077L10.6049 4.88935C10.3889 4.67344 10.1661 4.45057 9.95713 4.22769C9.53923 3.79587 9.10045 3.35012 8.64773 2.93222C7.97214 2.26359 7.16421 1.90839 6.3145 1.90839C5.46478 1.90839 4.64293 2.26359 3.94644 2.93222C3.93947 2.93919 3.93947 2.93919 3.93251 2.94615L1.56445 5.33511C0.672947 6.22661 0.164512 7.31313 0.0530735 8.57377C-0.114084 10.6075 0.484896 12.502 0.944577 13.7417C2.07289 16.7854 3.75839 19.6061 6.27271 22.6289C9.32332 26.2715 12.9938 29.148 17.1867 31.1748C18.7886 31.934 20.9268 32.8324 23.3158 32.9857C23.462 32.9926 23.6152 32.9996 23.7545 32.9996C25.3634 32.9996 26.7146 32.4215 27.7733 31.2723C27.7802 31.2584 27.7942 31.2514 27.8011 31.2375C28.1633 30.7987 28.5812 30.4017 29.02 29.9768C29.3195 29.6913 29.6259 29.3918 29.9254 29.0784C30.6149 28.361 30.9771 27.5252 30.9771 26.6685C30.9771 25.8049 30.608 24.9761 29.9045 24.2796L26.0808 20.4419ZM28.5742 27.7759C28.5673 27.7759 28.5673 27.7829 28.5742 27.7759C28.3026 28.0685 28.024 28.3331 27.7245 28.6257C27.2718 29.0575 26.8121 29.5102 26.3803 30.0186C25.6768 30.7708 24.848 31.126 23.7615 31.126C23.657 31.126 23.5456 31.126 23.4411 31.1191C21.3726 30.9867 19.4503 30.1788 18.0085 29.4893C14.0664 27.5809 10.6049 24.8716 7.72837 21.4379C5.35334 18.5753 3.76535 15.9287 2.71366 13.087C2.06592 11.3528 1.82912 10.0016 1.93359 8.727C2.00324 7.91211 2.31666 7.23652 2.89474 6.65843L5.26976 4.28341C5.61104 3.96302 5.97322 3.7889 6.32843 3.7889C6.76721 3.7889 7.12242 4.05357 7.3453 4.27644C7.35226 4.28341 7.35923 4.29037 7.36619 4.29734C7.79105 4.69434 8.19501 5.10527 8.61987 5.54405C8.83578 5.76693 9.05866 5.9898 9.28153 6.21965L11.1829 8.12106C11.9212 8.85933 11.9212 9.54189 11.1829 10.2802C10.981 10.4822 10.7859 10.6841 10.584 10.8791C9.99891 11.4781 9.44173 12.0353 8.83578 12.5786C8.82185 12.5925 8.80792 12.5995 8.80096 12.6134C8.20198 13.2124 8.31342 13.7974 8.43878 14.1944C8.44575 14.2153 8.45271 14.2362 8.45968 14.2571C8.95418 15.4551 9.65067 16.5834 10.7093 17.9276L10.7163 17.9346C12.6386 20.3026 14.6654 22.1483 16.9011 23.5622C17.1867 23.7433 17.4792 23.8895 17.7578 24.0288C18.0085 24.1542 18.2453 24.2726 18.4473 24.398C18.4752 24.4119 18.503 24.4328 18.5309 24.4467C18.7677 24.5651 18.9906 24.6209 19.2204 24.6209C19.7985 24.6209 20.1607 24.2587 20.2791 24.1403L22.6611 21.7583C22.8979 21.5215 23.274 21.2359 23.7128 21.2359C24.1446 21.2359 24.4998 21.5075 24.7157 21.7444C24.7227 21.7513 24.7227 21.7513 24.7296 21.7583L28.5673 25.5959C29.2847 26.3064 29.2847 27.0377 28.5742 27.7759Z" />
                                            <path d="M17.8345 7.8506C19.6593 8.15705 21.3169 9.0207 22.6403 10.344C23.9636 11.6673 24.8203 13.325 25.1337 15.1498C25.2103 15.6095 25.6073 15.9299 26.06 15.9299C26.1157 15.9299 26.1645 15.9229 26.2202 15.9159C26.7356 15.8323 27.0769 15.3448 26.9933 14.8294C26.6172 12.6215 25.5725 10.6087 23.9775 9.01373C22.3826 7.41877 20.3697 6.37404 18.1618 5.99794C17.6464 5.91436 17.1659 6.25564 17.0753 6.76408C16.9848 7.27251 17.3191 7.76702 17.8345 7.8506Z" />
                                            <path d="M32.9619 14.557C32.3421 10.9213 30.6287 7.61301 27.996 4.98029C25.3633 2.34757 22.055 0.634209 18.4193 0.0143347C17.9108 -0.0762086 17.4303 0.272035 17.3397 0.780471C17.2562 1.29587 17.5974 1.77645 18.1128 1.86699C21.3585 2.41722 24.3185 3.95645 26.6727 6.30362C29.0268 8.65774 30.5591 11.6178 31.1093 14.8634C31.1859 15.3231 31.5829 15.6435 32.0356 15.6435C32.0913 15.6435 32.1401 15.6365 32.1958 15.6296C32.7042 15.553 33.0525 15.0654 32.9619 14.557Z" />
                                        </svg>
                                    </div>
                                    <div className="content">
                                        <span>{headerText.callUs}</span>
                                        <h6>
                                            {phoneNumbers.map((phone, index) => (
                                                <React.Fragment key={`${phone}-${index}`}>
                                                    <a href={`tel:${phone}`}>{phone}</a>
                                                    {index < phoneNumbers.length - 1 ? " / " : ""}
                                                </React.Fragment>
                                            ))}
                                        </h6>
                                    </div>
                                </div>
                                <svg className="arrow" width={8} height={29} viewBox="0 0 8 29" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.33333 3C1.33333 4.47276 2.52724 5.66667 4 5.66667C5.47276 5.66667 6.66667 4.47276 6.66667 3C6.66667 1.52724 5.47276 0.333333 4 0.333333C2.52724 0.333333 1.33333 1.52724 1.33333 3ZM3.64645 28.3536C3.84171 28.5488 4.15829 28.5488 4.35355 28.3536L7.53553 25.1716C7.7308 24.9763 7.7308 24.6597 7.53553 24.4645C7.34027 24.2692 7.02369 24.2692 6.82843 24.4645L4 27.2929L1.17157 24.4645C0.976311 24.2692 0.659728 24.2692 0.464466 24.4645C0.269204 24.6597 0.269204 24.9763 0.464466 25.1716L3.64645 28.3536ZM3.5 3V28H4.5V3H3.5Z" />
                                </svg>
                            </li>
                            <li>
                                <div className="single-contact social">
                                    <div className="icon">
                                        <svg width={35} height={35} viewBox="0 0 35 35" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M30.5966 7.4621C32.7313 10.243 34.0001 13.7234 34.0001 17.5C34.0001 26.6127 26.6128 34 17.5001 34C13.7331 34 10.261 32.7377 7.48364 30.6129" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M7.99634 4.01017C10.683 2.11388 13.9614 0.999997 17.5 0.999997C21.2782 0.999997 24.7599 2.26989 27.5413 4.40617" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M4.38136 27.509C2.26004 24.7329 1 21.2636 1 17.5C1 14.0975 2.02984 10.9356 3.7948 8.30896" stroke="black" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M22.375 25.1463C21.456 30.4092 19.6178 34 17.5 34C14.4624 34 12 26.6127 12 17.5C12 16.3514 12.0391 15.2302 12.1136 14.1477" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M12.6199 9.88271C13.5372 4.60405 15.3783 1.00001 17.5 1.00001C20.5375 1.00001 23 8.38731 23 17.5C23 18.6491 22.9608 19.7708 22.8863 20.8537" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M2.18506 23H20.5404" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M14.7053 12H32.8151" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M2.18506 12H10.1218" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M24.8332 23C24.8332 21.8146 23.8723 20.8537 22.6869 20.8537C21.5015 20.8537 20.5405 21.8146 20.5405 23C20.5405 24.1854 21.5015 25.1463 22.6869 25.1463C23.8723 25.1463 24.8332 24.1854 24.8332 23Z" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M14.4143 12C14.4143 10.8146 13.4533 9.85366 12.2679 9.85366C11.0825 9.85366 10.1216 10.8146 10.1216 12C10.1216 13.1854 11.0825 14.1463 12.2679 14.1463C13.4533 14.1463 14.4143 13.1854 14.4143 12Z" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M31.3173 5.82927C31.3173 4.64388 30.3564 3.68293 29.171 3.68293C27.9856 3.68293 27.0247 4.64388 27.0247 5.82927C27.0247 7.01465 27.9856 7.97561 29.171 7.97561C30.3564 7.97561 31.3173 7.01465 31.3173 5.82927Z" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M7.97554 29.1707C7.97554 27.9853 7.01459 27.0244 5.8292 27.0244C4.64382 27.0244 3.68286 27.9853 3.68286 29.1707C3.68286 30.3561 4.64382 31.3171 5.8292 31.3171C7.01459 31.3171 7.97554 30.3561 7.97554 29.1707Z" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M24.833 23H32.815" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div className="content">
                                        <span>{headerText.followUs}</span>
                                        <h6>
                                            {socialLinks.map((social, index) => (
                                                <React.Fragment key={social.key}>
                                                    <a href={social.href} target="_blank" rel="noopener noreferrer">{social.name}</a>
                                                    {index < socialLinks.length - 1 ? ", " : ""}
                                                </React.Fragment>
                                            ))}
                                        </h6>
                                    </div>
                                </div>
                                <svg className="arrow" width={8} height={29} viewBox="0 0 8 29" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.33333 3C1.33333 4.47276 2.52724 5.66667 4 5.66667C5.47276 5.66667 6.66667 4.47276 6.66667 3C6.66667 1.52724 5.47276 0.333333 4 0.333333C2.52724 0.333333 1.33333 1.52724 1.33333 3ZM3.64645 28.3536C3.84171 28.5488 4.15829 28.5488 4.35355 28.3536L7.53553 25.1716C7.7308 24.9763 7.7308 24.6597 7.53553 24.4645C7.34027 24.2692 7.02369 24.2692 6.82843 24.4645L4 27.2929L1.17157 24.4645C0.976311 24.2692 0.659728 24.2692 0.464466 24.4645C0.269204 24.6597 0.269204 24.9763 0.464466 25.1716L3.64645 28.3536ZM3.5 3V28H4.5V3H3.5Z" />
                                </svg>
                            </li>
                            <li>
                                <div className="single-contact">
                                    <div className="icon">
                                        <svg width={33} height={32} viewBox="0 0 33 32" xmlns="http://www.w3.org/2000/svg">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M32.9896 1.18398C33.0176 0.995671 32.993 0.803292 32.9185 0.628097C32.844 0.452902 32.7225 0.301711 32.5675 0.191227C32.4126 0.0808885 32.2301 0.0155543 32.0404 0.00245033C31.8506 -0.0106536 31.6609 0.0289832 31.4923 0.116977L0.554753 16.2732C0.376749 16.3673 0.230082 16.5113 0.132753 16.6876C0.0354241 16.8638 -0.0083331 17.0646 0.00685184 17.2654C0.0220368 17.4662 0.0955032 17.6581 0.218235 17.8177C0.340966 17.9773 0.507624 18.0976 0.697753 18.1639L9.29838 21.1036L27.6148 5.44235L13.4413 22.5185L27.8554 27.4451C27.9984 27.4932 28.1502 27.5094 28.3002 27.4926C28.4501 27.4758 28.5946 27.4265 28.7235 27.348C28.8524 27.2696 28.9625 27.1639 29.0463 27.0384C29.1301 26.9129 29.1854 26.7706 29.2084 26.6215L32.9896 1.18398ZM28.2201 26.469C28.22 26.4693 28.2201 26.4688 28.2201 26.469L32.0005 1.03696C32.0014 1.03102 32.0006 1.02494 31.9982 1.0194M28.2201 26.469C28.2192 26.4738 28.2172 26.4792 28.2145 26.4833C28.2117 26.4876 28.2079 26.4912 28.2035 26.4939C28.1991 26.4965 28.1942 26.4982 28.189 26.4988C28.1842 26.4993 28.1793 26.4989 28.1746 26.4974C28.1744 26.4973 28.1749 26.4975 28.1746 26.4974L15.1369 22.0413L28.3842 6.08103L26.9649 4.68231L9.08205 19.9729L1.02672 17.2195C1.02644 17.2194 1.027 17.2196 1.02672 17.2195C1.02082 17.2173 1.01481 17.2131 1.01095 17.2081C1.00692 17.2029 1.0045 17.1966 1.004 17.19C1.0035 17.1834 1.00494 17.1768 1.00814 17.171C1.01122 17.1654 1.0158 17.1608 1.02135 17.1577C1.02113 17.1578 1.02157 17.1576 1.02135 17.1577L31.9549 1.00355C31.9548 1.00357 31.9549 1.00352 31.9549 1.00355C31.9599 1.00093 31.9658 0.999681 31.9715 1.00007M13.0319 30.5897C13.0321 30.5963 13.0342 30.6027 13.0381 30.6081C13.0421 30.6136 13.0478 30.6177 13.0543 30.6199C13.0608 30.622 13.0678 30.622 13.0744 30.6199C13.0807 30.6179 13.0862 30.6141 13.0902 30.6089C13.0901 30.6091 13.0904 30.6087 13.0902 30.6089L16.0115 26.6335L13.0319 25.6152V30.5897ZM12.0319 24.2166V30.5939C12.0329 30.8106 12.1021 31.0215 12.2297 31.1967C12.3573 31.3719 12.5368 31.5025 12.7427 31.5701C12.9487 31.6376 13.1707 31.6386 13.3772 31.573C13.5838 31.5073 13.7644 31.3784 13.8936 31.2044L17.624 26.1279L12.0319 24.2166Z" />
                                        </svg>
                                    </div>
                                    <div className="content">
                                        <span>{headerText.sayHello}</span>
                                        <h6><a href={email ? `mailto:${email}` : undefined}>{email}</a></h6>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <ul className="address-area">
                            <li className="single-address">
                                <a href="#">{address}</a>
                            </li>
                        </ul>

                    </div>
                    <div className="sidebar-bottom-area">
                        <p>{headerText.copyright} <Link href="/">{headerText.jeelEnergy}</Link> | {headerText.designedBy} <a target="_blank" href="https://www.linkedin.com/in/rana-nassar-28a601192/">Rana Nassar</a>& <a target="_blank" href="https://www.linkedin.com/in/abdelrahman-ramadan-49aba431b/">Abdelrahman Ramadan</a></p>
                    </div>
                </div>
            </div>
            <div className={`header-topbar-wrap header-area ${isSticky ? "sticky" : ""}`}>
                <div className="topbar-area d-lg-block d-none">
                    <div className="container-fluid d-flex flex-nowrap align-items-center justify-content-between">
                        <div className="contact-area">
                            <ul>
                                <li>
                                    <a href={email ? `mailto:${email}` : undefined}>
                                        <svg width={20} height={16} viewBox="0 0 20 16" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M18.2422 0.96875H1.75781C0.786602 0.96875 0 1.76023 0 2.72656V13.2734C0 14.2455 0.792383 15.0312 1.75781 15.0312H18.2422C19.2053 15.0312 20 14.2488 20 13.2734V2.72656C20 1.76195 19.2165 0.96875 18.2422 0.96875ZM17.996 2.14062L11.243 8.85809C10.9109 9.19012 10.4695 9.37293 10 9.37293C9.53047 9.37293 9.08906 9.19008 8.75594 8.85699L2.00398 2.14062H17.996ZM1.17188 13.0349V2.96582L6.23586 8.00312L1.17188 13.0349ZM2.00473 13.8594L7.06672 8.82957L7.9284 9.68672C8.48176 10.2401 9.21746 10.5448 10 10.5448C10.7825 10.5448 11.5182 10.2401 12.0705 9.68781L12.9333 8.82957L17.9953 13.8594H2.00473ZM18.8281 13.0349L13.7641 8.00312L18.8281 2.96582V13.0349Z">
                                            </path>
                                        </svg>
                                        {email}
                                    </a>
                                </li>
                                <li>
                                    <a href={phoneNumbers[0] ? `tel:${phoneNumbers[0]}` : undefined}>
                                        <svg width={20} height={20} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                            <g>
                                                <path fillRule="evenodd" clipRule="evenodd" d="M4.76543 0.468288C4.51373 0.216669 4.17241 0.0753174 3.81651 0.0753174C3.46061 0.0753174 3.11929 0.216669 2.86759 0.468288L1.17959 2.15629C0.699476 2.63632 0.348539 3.22995 0.159403 3.88199C-0.0297335 4.53404 -0.0509266 5.22332 0.0977938 5.88575L0.099136 5.89156C0.599319 7.99162 1.89407 11.3891 5.28977 14.7848C8.68547 18.1805 12.0839 19.4753 14.1848 19.9723L14.1897 19.9732C14.8516 20.1218 15.5402 20.1006 16.1917 19.9117C16.8432 19.7229 17.4363 19.3723 17.916 18.8927C18.4883 18.325 19.1392 17.6741 19.6063 17.207C19.7311 17.0825 19.8301 16.9346 19.8977 16.7717C19.9652 16.6089 20 16.4344 20 16.2581C20 16.0818 19.9652 15.9072 19.8977 15.7444C19.8301 15.5816 19.7311 15.4337 19.6063 15.3091L16.3976 12.1005C16.1459 11.8488 15.8046 11.7075 15.4487 11.7075C15.0928 11.7075 14.7515 11.8488 14.4998 12.1005L12.9402 13.6596C12.8714 13.7284 12.7821 13.773 12.6858 13.7865C12.5895 13.8 12.4914 13.7816 12.4064 13.7343C11.1969 12.9498 10.0732 12.0402 9.05412 11.0205C7.70926 9.6756 6.80687 8.39382 6.34785 7.67576C6.29808 7.59086 6.27784 7.49186 6.29031 7.39424C6.30277 7.29661 6.34724 7.20587 6.41675 7.1362L6.41809 7.13486C6.8543 6.69463 7.49809 6.05128 7.97412 5.57481C8.09892 5.4503 8.19793 5.3024 8.26549 5.13957C8.33305 4.97674 8.36783 4.80218 8.36783 4.62589C8.36783 4.4496 8.33305 4.27505 8.26549 4.11222C8.19793 3.94939 8.09892 3.80148 7.97412 3.67698L4.76543 0.468288ZM4.13282 1.1009L7.3415 4.30959C7.42516 4.3936 7.47213 4.50733 7.47213 4.62589C7.47213 4.74445 7.42516 4.85818 7.3415 4.9422C6.82079 5.46197 6.30122 5.98288 5.78279 6.50494C5.57075 6.71742 5.43628 6.995 5.40098 7.29311C5.36568 7.59121 5.43161 7.89253 5.58818 8.14865C6.06599 8.89758 7.01043 10.242 8.42151 11.6531C9.4861 12.7183 10.6598 13.6685 11.9232 14.4882L11.9358 14.4958C12.1924 14.649 12.4928 14.7122 12.7895 14.6754C13.0861 14.6385 13.3619 14.5036 13.5732 14.2922L15.1324 12.7331C15.2164 12.6494 15.3301 12.6024 15.4487 12.6024C15.5672 12.6024 15.681 12.6494 15.765 12.7331L18.9737 15.9418C19.0573 16.0258 19.1043 16.1395 19.1043 16.2581C19.1043 16.3766 19.0573 16.4904 18.9737 16.5744C18.507 17.0406 17.8574 17.6906 17.2848 18.2588L17.2834 18.2601C16.9107 18.6328 16.4498 18.9053 15.9436 19.0522C15.4374 19.1992 14.9023 19.2159 14.3879 19.1008C12.3863 18.627 9.15568 17.3855 5.92238 14.1522C2.68908 10.9189 1.44757 7.68829 0.970207 5.6871C0.855054 5.1722 0.871856 4.63656 1.01905 4.12989C1.16625 3.62322 1.43908 3.16195 1.8122 2.78891L3.5002 1.1009C3.58422 1.01724 3.69795 0.970278 3.81651 0.970278C3.93507 0.970278 4.0488 1.01724 4.13282 1.1009ZM10.08 2.38894C14.2779 2.38894 17.6856 5.79672 17.6856 9.99459C17.6856 10.1132 17.7328 10.227 17.8167 10.3109C17.9006 10.3948 18.0144 10.442 18.133 10.442C18.2517 10.442 18.3655 10.3948 18.4494 10.3109C18.5333 10.227 18.5804 10.1132 18.5804 9.99459C18.5804 5.30324 14.7713 1.49416 10.08 1.49416C9.96133 1.49416 9.84754 1.54129 9.76363 1.62519C9.67973 1.7091 9.6326 1.82289 9.6326 1.94155C9.6326 2.0602 9.67973 2.174 9.76363 2.2579C9.84754 2.3418 9.96133 2.38894 10.08 2.38894Z" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M10.0802 5.07328C12.7963 5.07328 15.0015 7.27847 15.0015 9.99458C15.0015 10.1132 15.0486 10.227 15.1325 10.3109C15.2164 10.3948 15.3302 10.442 15.4489 10.442C15.5676 10.442 15.6813 10.3948 15.7653 10.3109C15.8492 10.227 15.8963 10.1132 15.8963 9.99458C15.8963 6.78455 13.2902 4.1785 10.0802 4.1785C9.96155 4.1785 9.84775 4.22563 9.76385 4.30954C9.67995 4.39344 9.63281 4.50723 9.63281 4.62589C9.63281 4.74454 9.67995 4.85834 9.76385 4.94224C9.84775 5.02614 9.96155 5.07328 10.0802 5.07328Z" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M10.0802 7.75764C11.315 7.75764 12.3172 8.75979 12.3172 9.99459C12.3172 10.1132 12.3643 10.227 12.4482 10.3109C12.5321 10.3948 12.6459 10.442 12.7646 10.442C12.8832 10.442 12.997 10.3948 13.0809 10.3109C13.1648 10.227 13.2119 10.1132 13.2119 9.99459C13.2119 8.26632 11.8085 6.86285 10.0802 6.86285C9.96155 6.86285 9.84775 6.90999 9.76385 6.99389C9.67995 7.07779 9.63281 7.19159 9.63281 7.31025C9.63281 7.4289 9.67995 7.5427 9.76385 7.6266C9.84775 7.7105 9.96155 7.75764 10.0802 7.75764Z" />
                                            </g>
                                        </svg>
                                        {phoneNumbers[0] ?? ""}
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="address-area">
                            <svg width={18} height={20} viewBox="0 0 18 20" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.3389 13.2143C14.4671 9.87469 14.1996 10.2913 14.2609 10.2043C15.0358 9.11137 15.4453 7.82508 15.4453 6.48438C15.4453 2.92891 12.5601 0 9 0C5.45148 0 2.55469 2.92313 2.55469 6.48438C2.55469 7.82422 2.97281 9.14418 3.77305 10.2518L5.66102 13.2143C3.64246 13.5245 0.210938 14.4489 0.210938 16.4844C0.210938 17.2264 0.695234 18.2838 3.00242 19.1078C4.61344 19.6831 6.7434 20 9 20C13.2197 20 17.7891 18.8097 17.7891 16.4844C17.7891 14.4486 14.3616 13.5251 12.3389 13.2143ZM4.75191 9.60723C4.74547 9.59716 4.73874 9.58729 4.73172 9.57762C4.06582 8.66152 3.72656 7.57582 3.72656 6.48438C3.72656 3.55398 6.08617 1.17188 9 1.17188C11.9078 1.17188 14.2734 3.55504 14.2734 6.48438C14.2734 7.57758 13.9406 8.62645 13.3107 9.5184C13.2543 9.59285 13.5487 9.13535 9 16.273L4.75191 9.60723ZM9 18.8281C4.39086 18.8281 1.38281 17.4733 1.38281 16.4844C1.38281 15.8197 2.92844 14.7268 6.35344 14.3007L8.50586 17.6782C8.55879 17.7613 8.63181 17.8297 8.71817 17.8771C8.80454 17.9244 8.90145 17.9493 8.99996 17.9493C9.09847 17.9493 9.19538 17.9244 9.28175 17.8771C9.36811 17.8297 9.44113 17.7613 9.49406 17.6782L11.6464 14.3007C15.0715 14.7268 16.6172 15.8197 16.6172 16.4844C16.6172 17.4649 13.6362 18.8281 9 18.8281Z">
                                </path>
                                <path d="M9 3.55469C7.38457 3.55469 6.07031 4.86895 6.07031 6.48438C6.07031 8.0998 7.38457 9.41406 9 9.41406C10.6154 9.41406 11.9297 8.0998 11.9297 6.48438C11.9297 4.86895 10.6154 3.55469 9 3.55469ZM9 8.24219C8.03074 8.24219 7.24219 7.45363 7.24219 6.48438C7.24219 5.51512 8.03074 4.72656 9 4.72656C9.96926 4.72656 10.7578 5.51512 10.7578 6.48438C10.7578 7.45363 9.96926 8.24219 9 8.24219Z">
                                </path>
                            </svg>
                            <a href="#">{address}</a>
                        </div>
                    </div>
                </div>
                <header className="style-1 engineering-header">
                    <div className="container-fluid d-flex flex-nowrap align-items-center justify-content-between">
                        <div className="company-logo">
                            <Link href="/"><Image width={157} height={34} alt="image" src="/assets/img/jeel-energy-logo-white-text.png" /></Link>

                        </div>

                        <div className={`main-menu ${state.isSidebarOpen ? "show-menu" : ""}`}>

                            <div className="mobile-logo-area d-lg-none d-flex align-items-center justify-content-between">
                                <Link href="/" className="mobile-logo-wrap">
                                    <Image width={157} height={34} alt="image" className="img-fluid" src="/assets/img/jeel-energy-logo-original-transparent.png" />
                                </Link>

                                <div className="menu-close-btn" onClick={toggleSidebar}>
                                    <i className="bi bi-x" />
                                </div>
                            </div>


                            <ul className="menu-list">

                                <li className={`menu-item-has-children  ${isHomeActive ? "active" : ""}`}>
                                    <Link href="#scroll-services-section" className="drop-down">{headerText.services}
                                        <svg width={10} height={10} viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M10 0.0495054L10 10.0001L8.13725 10.0001L-8.22301e-08 1.8812L1.86275 -3.55691e-07L7.35294 5.5446L7.30392 0.0495053L10 0.0495054Z" />
                                            <path d="M-9.6438e-05 10.0002L6.27441 10.0002L3.62736 7.32687L-9.63211e-05 7.32687L-9.6438e-05 10.0002Z" />
                                        </svg>
                                    </Link>
                                    <i onClick={() => toggleMenu("Services")} className={`bi bi-${state.activeMenu === "Services" ? "dash" : "plus"} dropdown-icon`} />
                                    <ul
                                        className={`sub-menu ${state.activeMenu === "Services" ? "d-block" : "none"}`}
                                        ref={servicesListRef}
                                        aria-busy={servicesStatus === "loading"}
                                        style={{ maxHeight: "280px", overflowY: "auto" }}
                                    >
                                        {servicesStatus === "loading" && (
                                            <li role="status"><span>{serviceText.loading}</span></li>
                                        )}
                                        {servicesStatus === "error" && (
                                            <li role="alert"><span>{serviceText.loadError}</span></li>
                                        )}
                                        {servicesStatus === "ready" && services.length === 0 && (
                                            <li role="status"><span>{serviceText.empty}</span></li>
                                        )}
                                        {visibleServices.map((service, index) => {
                                            const title = field(service.title_en, service.title_ar) || serviceText.defaultTitle;
                                            const href = `/service/details?id=${service.id}`;

                                            return (
                                                <li
                                                    key={service.id}
                                                    ref={index === visibleServices.length - 1 ? lastVisibleServiceRef : null}
                                                >
                                                    <Link href={href}><span>{title}</span></Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </li>
                                <li><Link href="/#scroll-section">{headerText.about}</Link></li>
                                <li><Link href="/#scroll-contact-section">{headerText.contact}</Link></li>
                                <li><Link href="/blog">{headerText.articles}</Link></li>

                            </ul>

                            <div className="contact-area d-lg-none d-flex">
                                <div className="icon">
                                    <svg width={22} height={22} viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M21.4233 16.9723L16.9701 14.0025C16.4049 13.6286 15.6474 13.7516 15.2296 14.2851L13.9324 15.953C13.8518 16.0593 13.7355 16.133 13.6049 16.1605C13.4743 16.1879 13.3382 16.1674 13.2215 16.1026L12.9748 15.9666C12.1568 15.5207 11.139 14.9656 9.08843 12.9143C7.03782 10.863 6.48163 9.84441 6.03578 9.02794L5.90048 8.78119C5.8348 8.66457 5.81347 8.52814 5.84042 8.39704C5.86736 8.26593 5.94077 8.14897 6.04712 8.06771L7.71384 6.77093C8.24713 6.35309 8.37031 5.59578 7.9969 5.03048L5.02713 0.577286C4.64443 0.00163523 3.87664 -0.171172 3.28419 0.184969L1.42202 1.30357C0.836918 1.64754 0.407665 2.20464 0.224235 2.85811C-0.446327 5.30138 0.0581298 9.51809 6.26973 15.7304C11.2109 20.6712 14.8894 21.9999 17.4178 21.9999C17.9997 22.0024 18.5792 21.9267 19.141 21.7748C19.7946 21.5916 20.3517 21.1623 20.6955 20.5771L21.8152 18.716C22.1719 18.1234 21.9992 17.3552 21.4233 16.9723ZM21.1835 18.3398L20.0663 20.202C19.8194 20.6244 19.4187 20.935 18.9481 21.0687C16.6925 21.688 12.7519 21.175 6.78849 15.2117C0.825106 9.24827 0.312228 5.308 0.931488 3.05209C1.06539 2.58083 1.37635 2.17961 1.7993 1.93237L3.66147 0.815229C3.91853 0.660553 4.25177 0.735528 4.41783 0.985329L6.03106 3.40733L7.38507 5.43814C7.54722 5.68334 7.49394 6.01198 7.26262 6.19343L5.59552 7.49021C5.08818 7.87814 4.9433 8.58007 5.25566 9.13716L5.38804 9.37768C5.85662 10.2371 6.43918 11.3062 8.56606 13.4327C10.6929 15.5592 11.7617 16.1418 12.6207 16.6104L12.8616 16.7431C13.4186 17.0554 14.1206 16.9106 14.5085 16.4032L15.8053 14.7361C15.9868 14.5049 16.3153 14.4517 16.5606 14.6137L21.0134 17.5834C21.2634 17.7494 21.3384 18.0828 21.1835 18.3398ZM12.4659 3.66805C15.9066 3.67187 18.6949 6.4602 18.6988 9.90091C18.6988 10.1034 18.8629 10.2675 19.0654 10.2675C19.2679 10.2675 19.432 10.1034 19.432 9.90091C19.4278 6.05538 16.3114 2.93901 12.4659 2.9348C12.2634 2.9348 12.0993 3.09893 12.0993 3.30142C12.0993 3.50392 12.2634 3.66805 12.4659 3.66805Z" />
                                        <path d="M12.4653 5.86759C14.6916 5.87021 16.4957 7.67433 16.4983 9.90062C16.4983 9.99786 16.5369 10.0911 16.6057 10.1599C16.6744 10.2286 16.7677 10.2672 16.8649 10.2672C16.9622 10.2672 17.0554 10.2286 17.1242 10.1599C17.1929 10.0911 17.2315 9.99786 17.2315 9.90062C17.2285 7.26951 15.0963 5.13735 12.4653 5.13434C12.2628 5.13434 12.0986 5.29847 12.0986 5.50096C12.0986 5.70346 12.2628 5.86759 12.4653 5.86759Z" />
                                        <path d="M12.4653 8.06735C13.4772 8.06856 14.2972 8.8886 14.2985 9.90056C14.2985 9.9978 14.3371 10.091 14.4058 10.1598C14.4746 10.2286 14.5679 10.2672 14.6651 10.2672C14.7623 10.2672 14.8556 10.2286 14.9243 10.1598C14.9931 10.091 15.0317 9.9978 15.0317 9.90056C15.0301 8.48382 13.882 7.3357 12.4653 7.33411C12.2628 7.33411 12.0986 7.49823 12.0986 7.70073C12.0986 7.90323 12.2628 8.06735 12.4653 8.06735Z" />
                                    </svg>
                                </div>
                                <div className="content">
                                    <span>{headerText.questions}</span>
                                    <a href={phoneNumbers[0] ? `tel:${phoneNumbers[0]}` : undefined}>{phoneNumbers[0] ?? ""}</a>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-content-center align-items-center">
                            <button
                                type="button"
                                onClick={() => setLocale(locale === "en" ? "ar" : "en")}
                                className="locale-switcher"
                                aria-label={locale === "ar" ? headerText.switchToEnglish : headerText.switchToArabic}
                                style={{ border: 0, background: "transparent", color: "white", marginInlineEnd: "12px", cursor: "pointer", fontWeight: 700 }}
                            >
                                <svg
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                    focusable="false"
                                    style={{ verticalAlign: "middle", marginInlineEnd: "6px" }}
                                >
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                </svg>
                                {headerText.switchLabel}
                            </button>
                        </div>
                        <div className="nav-right">

                            <div className="contact-area d-lg-flex d-none">
                                <div className="icon">
                                    <svg width={22} height={22} viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M21.4233 16.9723L16.9701 14.0025C16.4049 13.6286 15.6474 13.7516 15.2296 14.2851L13.9324 15.953C13.8518 16.0593 13.7355 16.133 13.6049 16.1605C13.4743 16.1879 13.3382 16.1674 13.2215 16.1026L12.9748 15.9666C12.1568 15.5207 11.139 14.9656 9.08843 12.9143C7.03782 10.863 6.48163 9.84441 6.03578 9.02794L5.90048 8.78119C5.8348 8.66457 5.81347 8.52814 5.84042 8.39704C5.86736 8.26593 5.94077 8.14897 6.04712 8.06771L7.71384 6.77093C8.24713 6.35309 8.37031 5.59578 7.9969 5.03048L5.02713 0.577286C4.64443 0.00163523 3.87664 -0.171172 3.28419 0.184969L1.42202 1.30357C0.836918 1.64754 0.407665 2.20464 0.224235 2.85811C-0.446327 5.30138 0.0581298 9.51809 6.26973 15.7304C11.2109 20.6712 14.8894 21.9999 17.4178 21.9999C17.9997 22.0024 18.5792 21.9267 19.141 21.7748C19.7946 21.5916 20.3517 21.1623 20.6955 20.5771L21.8152 18.716C22.1719 18.1234 21.9992 17.3552 21.4233 16.9723ZM21.1835 18.3398L20.0663 20.202C19.8194 20.6244 19.4187 20.935 18.9481 21.0687C16.6925 21.688 12.7519 21.175 6.78849 15.2117C0.825106 9.24827 0.312228 5.308 0.931488 3.05209C1.06539 2.58083 1.37635 2.17961 1.7993 1.93237L3.66147 0.815229C3.91853 0.660553 4.25177 0.735528 4.41783 0.985329L6.03106 3.40733L7.38507 5.43814C7.54722 5.68334 7.49394 6.01198 7.26262 6.19343L5.59552 7.49021C5.08818 7.87814 4.9433 8.58007 5.25566 9.13716L5.38804 9.37768C5.85662 10.2371 6.43918 11.3062 8.56606 13.4327C10.6929 15.5592 11.7617 16.1418 12.6207 16.6104L12.8616 16.7431C13.4186 17.0554 14.1206 16.9106 14.5085 16.4032L15.8053 14.7361C15.9868 14.5049 16.3153 14.4517 16.5606 14.6137L21.0134 17.5834C21.2634 17.7494 21.3384 18.0828 21.1835 18.3398ZM12.4659 3.66805C15.9066 3.67187 18.6949 6.4602 18.6988 9.90091C18.6988 10.1034 18.8629 10.2675 19.0654 10.2675C19.2679 10.2675 19.432 10.1034 19.432 9.90091C19.4278 6.05538 16.3114 2.93901 12.4659 2.9348C12.2634 2.9348 12.0993 3.09893 12.0993 3.30142C12.0993 3.50392 12.2634 3.66805 12.4659 3.66805Z" />
                                        <path d="M12.4653 5.86759C14.6916 5.87021 16.4957 7.67433 16.4983 9.90062C16.4983 9.99786 16.5369 10.0911 16.6057 10.1599C16.6744 10.2286 16.7677 10.2672 16.8649 10.2672C16.9622 10.2672 17.0554 10.2286 17.1242 10.1599C17.1929 10.0911 17.2315 9.99786 17.2315 9.90062C17.2285 7.26951 15.0963 5.13735 12.4653 5.13434C12.2628 5.13434 12.0986 5.29847 12.0986 5.50096C12.0986 5.70346 12.2628 5.86759 12.4653 5.86759Z" />
                                        <path d="M12.4653 8.06735C13.4772 8.06856 14.2972 8.8886 14.2985 9.90056C14.2985 9.9978 14.3371 10.091 14.4058 10.1598C14.4746 10.2286 14.5679 10.2672 14.6651 10.2672C14.7623 10.2672 14.8556 10.2286 14.9243 10.1598C14.9931 10.091 15.0317 9.9978 15.0317 9.90056C15.0301 8.48382 13.882 7.3357 12.4653 7.33411C12.2628 7.33411 12.0986 7.49823 12.0986 7.70073C12.0986 7.90323 12.2628 8.06735 12.4653 8.06735Z" />
                                    </svg>
                                </div>
                                <div className="content">
                                    <span>{headerText.questions}</span>
                                    <a href={phoneNumbers[0] ? `tel:${phoneNumbers[0]}` : undefined}>{phoneNumbers[0] ?? ""}</a>
                                </div>
                            </div>
                            <div className="right-sidebar-button" onClick={toggleRightSidebar}>
                                <svg width={14} height={14} viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="11.2" height="1.4" rx="0.699998" />
                                    <rect x="2.80078" y="5.6" width="11.2" height="2.79999" rx="1.4" />
                                    <rect y="12.6" width="11.2" height="1.4" rx="0.699998" />
                                </svg>
                                <span>{headerText.getInTouch}</span>
                            </div>
                            <div className="sidebar-button mobile-menu-btn" onClick={toggleSidebar}>
                                <svg width={20} height={20} viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.29608 0.0658336C0.609639 0.31147 0.139209 0.899069 0.0432028 1.63598C-0.0144009 2.09353 -0.0144009 5.4939 0.0432028 5.95146C0.129608 6.59686 0.489632 7.11703 1.07047 7.42046L1.36329 7.57458H3.83545H6.30761L6.59563 7.42046C6.96525 7.2278 7.25807 6.93401 7.45008 6.56314L7.60369 6.27416V3.79372V1.31328L7.45008 1.02429C7.25807 0.653433 6.96525 0.359633 6.59563 0.166978L6.30761 0.0128531L3.90745 0.00322056C1.83372 -0.00641251 1.4785 0.00322056 1.29608 0.0658336ZM6.2356 0.802741C6.52842 0.956866 6.65803 1.08209 6.79244 1.34699L6.90765 1.57336V3.80817V6.03816L6.74924 6.29824C6.53322 6.66429 6.2068 6.85694 5.74117 6.90029C5.54916 6.91956 4.55549 6.92437 3.52343 6.91474L1.65131 6.90029L1.41129 6.77025C1.12807 6.62094 1.00807 6.49571 0.854455 6.20191L0.739248 5.98518V3.79372V1.60226L0.854455 1.38552C1.05607 0.995397 1.33929 0.778659 1.74731 0.706413C1.85292 0.687148 2.85618 0.677515 3.97946 0.677515L6.01959 0.687148L6.2356 0.802741Z" />
                                    <path d="M11.6647 0.0658336C10.9783 0.31147 10.5079 0.899069 10.4119 1.63598C10.3879 1.82863 10.3687 2.80154 10.3687 3.79372C10.3687 4.7859 10.3879 5.75881 10.4119 5.95146C10.4983 6.59686 10.8583 7.11703 11.4391 7.42046L11.7319 7.57458H14.2041H16.6763L16.9643 7.42046C17.3339 7.2278 17.6267 6.93401 17.8187 6.56314L17.9723 6.27416V3.79372V1.31328L17.8187 1.02429C17.6267 0.653433 17.3339 0.359633 16.9643 0.166978L16.6763 0.0128531L14.2761 0.00322056C12.2024 -0.00641251 11.8471 0.00322056 11.6647 0.0658336ZM16.6043 0.802741C16.9019 0.956866 17.0267 1.08209 17.1611 1.35181L17.2811 1.583L17.2763 3.79854C17.2763 5.73472 17.2667 6.03816 17.1995 6.1682C17.0555 6.45237 16.9067 6.61131 16.6475 6.7558L16.3882 6.90029H14.2041H12.02L11.7799 6.77025C11.4967 6.62094 11.3767 6.49571 11.2231 6.20191L11.1079 5.98518V3.79372V1.60226L11.2231 1.38552C11.4247 0.995397 11.7079 0.778659 12.116 0.706413C12.2216 0.687148 13.2248 0.677515 14.3481 0.677515L16.3882 0.687148L16.6043 0.802741Z" />
                                    <path d="M1.29608 10.4693C0.609639 10.7149 0.139209 11.3025 0.0432028 12.0394C-0.0144009 12.497 -0.0144009 15.8973 0.0432028 16.3549C0.129608 17.0003 0.489632 17.5205 1.07047 17.8239L1.36329 17.978H3.83545H6.30761L6.59563 17.8239C6.96525 17.6312 7.25807 17.3374 7.45008 16.9666L7.60369 16.6776V14.1972V11.7167L7.45008 11.4277C7.25807 11.0569 6.96525 10.7631 6.59563 10.5704L6.30761 10.4163L3.90745 10.4067C1.83372 10.397 1.4785 10.4067 1.29608 10.4693ZM6.2356 11.2062C6.52842 11.3603 6.65803 11.4855 6.79244 11.7504L6.90765 11.9768V14.2116V16.4416L6.74924 16.7017C6.53322 17.0677 6.2068 17.2604 5.74117 17.3037C5.54916 17.323 4.55549 17.3278 3.52343 17.3182L1.65131 17.3037L1.41129 17.1737C1.12807 17.0244 1.00807 16.8992 0.854455 16.6054L0.739248 16.3886V14.1972V12.0057L0.854455 11.789C1.05607 11.3988 1.33929 11.1821 1.74731 11.1099C1.85292 11.0906 2.85618 11.081 3.97946 11.081L6.01959 11.0906L6.2356 11.2062Z" />
                                    <path d="M13.2441 10.4934C11.8856 10.8498 10.8583 11.8853 10.5079 13.2531C10.3735 13.7781 10.3735 14.6162 10.5079 15.1412C10.8343 16.4127 11.732 17.3808 12.9945 17.8239C13.3593 17.9491 13.4937 17.9732 14.0601 17.9925C14.617 18.0117 14.7754 17.9973 15.1162 17.9106C16.5179 17.5542 17.5452 16.5283 17.9052 15.1219C18.0348 14.6162 18.03 13.7685 17.9004 13.2531C17.55 11.8757 16.5179 10.8401 15.145 10.4885C14.6314 10.3585 13.7529 10.3585 13.2441 10.4934ZM15.2314 11.2784C15.7066 11.4518 16.0475 11.6782 16.4363 12.0828C17.0075 12.6848 17.2763 13.3639 17.2763 14.2068C17.2763 15.0882 17.0075 15.7288 16.3691 16.3645C15.721 17.0099 15.0826 17.2796 14.2186 17.2845C13.7001 17.2845 13.3113 17.193 12.8121 16.957C12.5336 16.8221 12.3608 16.692 12.0392 16.3694C11.396 15.724 11.132 15.0882 11.132 14.1972C11.132 13.3495 11.396 12.6896 11.972 12.0828C12.3608 11.6782 12.7017 11.4518 13.1817 11.2736C13.7913 11.0521 14.6218 11.0521 15.2314 11.2784Z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </header>
            </div>
        </>

    )
}

export default Header
