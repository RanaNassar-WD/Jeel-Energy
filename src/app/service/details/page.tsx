import { Suspense } from "react";
import ServiceDetailsView from "./ServiceDetailsView";
import { getServiceById, ServiceApiError, type ServiceWithDetails } from "@/services/service-api";
import { getRequestLocale } from "@/services/request-locale";

type ServiceState =
    | { kind: "loading" }
    | { kind: "missing-id" }
    | { kind: "not-found" }
    | { kind: "error" }
    | { kind: "ready"; service: ServiceWithDetails };

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function ServiceDetailsData({ searchParams, locale }: { searchParams: SearchParams; locale: "en" | "ar" }) {
    const rawId = (await searchParams).id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    if (!id || !/^[1-9]\d*$/.test(id)) {
        return <ServiceDetailsView state={{ kind: "missing-id" }} locale={locale} />;
    }

    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId)) {
        return <ServiceDetailsView state={{ kind: "missing-id" }} locale={locale} />;
    }

    let state: ServiceState;
    try {
        state = { kind: "ready", service: await getServiceById(numericId) };
    } catch (error) {
        if (error instanceof ServiceApiError && error.status === 404) {
            state = { kind: "not-found" };
        } else {
            console.error("Failed to load service details.", error);
            state = { kind: "error" };
        }
    }

    return <ServiceDetailsView state={state} locale={locale} />;
}

export default async function ServiceDetailsPage({ searchParams }: { searchParams: SearchParams }) {
    const locale = await getRequestLocale();
    return (
        <Suspense fallback={<ServiceDetailsView state={{ kind: "loading" }} locale={locale} />}>
            <ServiceDetailsData searchParams={searchParams} locale={locale} />
        </Suspense>
    );
}
