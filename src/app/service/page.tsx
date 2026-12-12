"use client";

import { useApiResource } from "@/hooks/useApiResource";
import ServicePageClient from "./ServicePageClient";
import { getAllServices } from "@/services/service-api";

export default function ServicePage() {
    const services = useApiResource(getAllServices, "Failed to load services.");
    return <ServicePageClient
        services={services.status === "ready" ? services.data : []}
        status={services.status}
    />;
}
