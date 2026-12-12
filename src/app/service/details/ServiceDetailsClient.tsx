"use client";

import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/contexts/LocaleContext";
import { useApiResource } from "@/hooks/useApiResource";
import ServiceDetailsView from "./ServiceDetailsView";
import { getServiceById, ServiceApiError, type ServiceWithDetails } from "@/services/service-api";

type ServiceState =
    | { kind: "loading" }
    | { kind: "missing-id" }
    | { kind: "not-found" }
    | { kind: "error" }
    | { kind: "ready"; service: ServiceWithDetails };

export default function ServiceDetailsClient() {
    const searchParams = useSearchParams();
    const { locale } = useLocale();
    const rawId = searchParams.get("id");
    const parsedId = rawId && /^[1-9]\d*$/.test(rawId) ? Number(rawId) : null;
    const id = parsedId !== null && Number.isSafeInteger(parsedId) ? parsedId : null;
    const loadService = useCallback(
        (signal: AbortSignal) => id === null
            ? Promise.reject(new RangeError("Service id must be a positive integer."))
            : getServiceById(id, signal),
        [id],
    );
    const serviceResource = useApiResource(
        id === null ? null : loadService,
        "Failed to load service details.",
    );

    let state: ServiceState;
    if (id === null) {
        state = { kind: "missing-id" };
    } else if (serviceResource.status === "ready") {
        state = { kind: "ready", service: serviceResource.data };
    } else if (serviceResource.status === "error") {
        state = serviceResource.error instanceof ServiceApiError && serviceResource.error.status === 404
            ? { kind: "not-found" }
            : { kind: "error" };
    } else {
        state = { kind: "loading" };
    }

    return <ServiceDetailsView state={state} locale={locale} />;
}
