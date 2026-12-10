import { Suspense } from "react";
import ServicePageClient from "./ServicePageClient";
import { getAllServices, type ServiceSummary } from "@/services/service-api";

type LoadStatus = "ready" | "error";

async function ServicePageData() {
    let services: ServiceSummary[] = [];
    let status: LoadStatus = "ready";

    try {
        services = await getAllServices();
    } catch (error) {
        console.error("Failed to load services.", error);
        status = "error";
    }

    return <ServicePageClient services={services} status={status} />;
}

export default function ServicePage() {
    return (
        <Suspense fallback={<ServicePageClient services={[]} status="loading" />}>
            <ServicePageData />
        </Suspense>
    );
}
