import type { ReactNode } from "react";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import { EMPTY_CONTACTS, getContacts } from "@/services/contact-api";
import { getAllServices } from "@/services/service-api";
import { getRequestLocale } from "@/services/request-locale";

export default async function SiteChrome({ children }: { children: ReactNode }) {
    const contactsPromise = getContacts().catch((error: unknown) => {
        console.error("Unable to load company contact details.", error);
        return EMPTY_CONTACTS;
    });
    const servicesPromise = getAllServices()
        .then((services) => ({ services, status: "ready" as const }))
        .catch((error: unknown) => {
            console.error("Failed to load services for the header.", error);
            return { services: [], status: "error" as const };
        });

    const [contacts, { services, status }, locale] = await Promise.all([
        contactsPromise,
        servicesPromise,
        getRequestLocale(),
    ]);

    return (
        <>
            <Header contacts={contacts} services={services} servicesStatus={status} />
            {children}
            <Footer contacts={contacts} locale={locale} />
        </>
    );
}
