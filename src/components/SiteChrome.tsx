"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { useApiResource } from "@/hooks/useApiResource";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import { EMPTY_CONTACTS, getContacts } from "@/services/contact-api";
import { getAllServices } from "@/services/service-api";

export default function SiteChrome({ children }: { children: ReactNode }) {
    const { locale } = useLocale();
    const contactsResource = useApiResource(getContacts, "Unable to load company contact details.");
    const servicesResource = useApiResource(getAllServices, "Failed to load services for the header.");
    const contacts = contactsResource.status === "ready" ? contactsResource.data : EMPTY_CONTACTS;
    const services = servicesResource.status === "ready" ? servicesResource.data : [];

    return (
        <>
            <Header contacts={contacts} services={services} servicesStatus={servicesResource.status} />
            {children}
            <Footer contacts={contacts} locale={locale} />
        </>
    );
}
