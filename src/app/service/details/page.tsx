import { Suspense } from "react";
import ServiceDetailsView from "./ServiceDetailsView";
import ServiceDetailsClient from "./ServiceDetailsClient";

export default function ServiceDetailsPage() {
    return (
        <Suspense fallback={<ServiceDetailsView state={{ kind: "loading" }} locale="en" />}>
            <ServiceDetailsClient />
        </Suspense>
    );
}
