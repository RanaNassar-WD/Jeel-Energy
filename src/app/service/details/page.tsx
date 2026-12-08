"use client";

import Breadcrumb from "@/components/common/Breadcrumb";
import { useLocale } from "@/contexts/LocaleContext";
import { getServiceById, ServiceApiError, type ServiceWithDetails } from "@/services/service-api";
import { getDictionary } from "../../../../public/locales/dictionaries";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FC } from "react";

type ServiceState =
    | { kind: "loading" }
    | { kind: "missing-id" }
    | { kind: "not-found" }
    | { kind: "error" }
    | { kind: "ready"; service: ServiceWithDetails };

type ServiceLoadResult =
    | { id: number; kind: "not-found" }
    | { id: number; kind: "error" }
    | { id: number; kind: "ready"; service: ServiceWithDetails };

const ServiceDetailsContent: FC = () => {
    const searchParams = useSearchParams();
    const { locale, field } = useLocale();
    const text = getDictionary(locale).serviceDetails;
    const id = searchParams.get("id");
    const numericId = Number(id);
    const hasValidId = id !== null && /^[1-9]\d*$/.test(id) && Number.isSafeInteger(numericId);
    const [result, setResult] = useState<ServiceLoadResult | null>(null);

    useEffect(() => {
        if (!hasValidId) {
            return;
        }

        const controller = new AbortController();
        getServiceById(numericId, controller.signal)
            .then((service) => {
                if (!controller.signal.aborted) {
                    setResult({ id: numericId, kind: "ready", service });
                }
            })
            .catch((error: unknown) => {
                if (controller.signal.aborted) {
                    return;
                }

                if (error instanceof ServiceApiError && error.status === 404) {
                    setResult({ id: numericId, kind: "not-found" });
                    return;
                }

                console.error("Failed to load service details.", error);
                setResult({ id: numericId, kind: "error" });
            });

        return () => controller.abort();
    }, [hasValidId, numericId]);

    const state: ServiceState = !hasValidId
        ? { kind: "missing-id" }
        : result?.id === numericId
            ? result
            : { kind: "loading" };
    const service = state.kind === "ready" ? state.service : null;
    const serviceTitle = service
        ? field(service.title_en, service.title_ar) || text.breadcrumb
        : text.breadcrumb;
    const statusMessage = state.kind === "loading"
        ? text.loading
        : state.kind === "missing-id"
            ? text.selectService
            : state.kind === "not-found"
                ? text.notFound
                : state.kind === "error"
                    ? text.loadError
                    : "";

    return (
        <>
            <Breadcrumb
                title={text.breadcrumb}
                subtitle={service ? serviceTitle : text.subtitle}
            />
            {service ? (
                <>
                    <section className="service-details-page-wrap pt-120 mb-20" id="scroll-section">
                        <div className="container">
                            <div className="row gy-md-5 gy-4 align-items-center">
                                <div className={service.file_name ? "col-lg-8" : "col-12"}>
                                    <div className="service-details-content">
                                        <h2>{serviceTitle}</h2>
                                        {field(service.description_en, service.description_ar) && (
                                            <p style={{ whiteSpace: "pre-line" }}>
                                                {field(service.description_en, service.description_ar)}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                {service.file_name && (
                                    <div className="col-lg-4">
                                        <div className="service-details-img">
                                            <Image
                                                width={960}
                                                height={470}
                                                src={service.file_name}
                                                alt={serviceTitle}
                                                sizes="(max-width: 991px) 100vw, 33vw"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                    {service.serviceDetails.map((detail, index) => {
                        const detailTitle = field(detail.title_en, detail.title_ar);
                        const detailDescription = field(detail.description_en, detail.description_ar);
                        const image = detail.file_name ? (
                            <div className="col-lg-4" key={`${detail.id}-image`}>
                                <div className="service-details-img">
                                    <Image
                                        width={960}
                                        height={470}
                                        src={detail.file_name}
                                        alt={detailTitle || serviceTitle}
                                        sizes="(max-width: 991px) 100vw, 33vw"
                                    />
                                </div>
                            </div>
                        ) : null;

                        return (
                            <section className="service-details-page-wrap pt-80 mb-120" key={detail.id}>
                                <div className="container">
                                    <div className="row gy-md-5 gy-4 align-items-center">
                                        {index % 2 === 1 && image}
                                        <div className={detail.file_name ? "col-lg-8" : "col-12"}>
                                            <div className="service-details-content">
                                                {detailTitle && <h2>{detailTitle}</h2>}
                                                {detailDescription && (
                                                    <p style={{ whiteSpace: "pre-line" }}>{detailDescription}</p>
                                                )}
                                            </div>
                                        </div>
                                        {index % 2 === 0 && image}
                                    </div>
                                </div>
                            </section>
                        );
                    })}
                </>
            ) : (
                <div className="service-details-page-wrap pt-120 mb-120" id="scroll-section" aria-live="polite">
                    <div className="container">
                        <p role={state.kind === "error" ? "alert" : "status"}>{statusMessage}</p>
                    </div>
                </div>
            )}
        </>
    );
};

const ServiceDetailsPage: FC = () => {
    const { locale } = useLocale();
    const text = getDictionary(locale).serviceDetails;

    return (
        <>
            <Suspense
                fallback={
                    <>
                        <Breadcrumb title={text.breadcrumb} subtitle={text.subtitle} />
                        <div className="service-details-page-wrap pt-120 mb-120" aria-live="polite">
                            <div className="container">
                                <p role="status">{text.loading}</p>
                            </div>
                        </div>
                    </>
                }
            >
                <ServiceDetailsContent />
            </Suspense>
        </>
    );
};

export default ServiceDetailsPage;
