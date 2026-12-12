"use client";

import { useApiResource } from "@/hooks/useApiResource";
import { useLocale } from "@/contexts/LocaleContext";
import EngineeringBannerSection from "@/components/home/EngineeringBannerSection";
import HomeAboutSection from "@/components/home/HomeAboutSection";
import HomeBlogSection from "@/components/home/HomeBlogSection";
import HomeContactSection from "@/components/home/HomeContactSection";
import HomeServiceSection from "@/components/home/HomeServiceSection";
import HomeVideoSection from "@/components/home/HomeVideoSection";
import { getAboutContent } from "@/services/about-api";
import { getAllArticles } from "@/services/article-api";
import { getAllServices } from "@/services/service-api";

export default function Home() {
     const { locale } = useLocale();
     const about = useApiResource(getAboutContent, "Unable to load about content.");
     const services = useApiResource(getAllServices, "Failed to load services.");
     const articles = useApiResource(getAllArticles, "Failed to load articles.");

     return (
          <>
               <EngineeringBannerSection />
               <HomeAboutSection
                    about={about.status === "ready" ? about.data : null}
                    locale={locale}
               />
               <HomeServiceSection
                    services={services.status === "ready" ? services.data : []}
                    status={services.status}
               />
               <HomeVideoSection />
               <HomeContactSection />
               <HomeBlogSection
                    articles={articles.status === "ready" ? articles.data.slice(0, 2) : []}
                    status={articles.status}
                    locale={locale}
               />
          </>
     );
}
