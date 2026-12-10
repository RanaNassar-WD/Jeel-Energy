import { Suspense } from "react";
import EngineeringBannerSection from "@/components/engineering--homepage/EngineeringBannerSection";
import HomeAboutSection from "@/components/engineering--homepage/HomeAboutSection";
import HomeBlogSection from "@/components/engineering--homepage/HomeBlogSection";
import HomeContactSection from "@/components/engineering--homepage/HomeContactSection";
import HomeServiceSection from "@/components/engineering--homepage/HomeServiceSection";
import HomeVideoSection from "@/components/engineering--homepage/HomeVideoSection";
import { getAboutContent } from "@/services/about-api";
import type { AboutContent } from "@/services/about-api";
import { getAllArticles, type Article } from "@/services/article-api";
import { getAllServices, type ServiceSummary } from "@/services/service-api";
import { getRequestLocale } from "@/services/request-locale";

async function HomeAboutData({ locale }: { locale: "en" | "ar" }) {
     let about: AboutContent | null = null;
     try {
          about = await getAboutContent();
     } catch (error) {
          console.error("Unable to load about content.", error);
     }
     return <HomeAboutSection about={about} locale={locale} />;
}

async function HomeServiceData() {
     let services: ServiceSummary[] = [];
     let status: "ready" | "error" = "ready";
     try {
          services = await getAllServices();
     } catch (error) {
          console.error("Failed to load services.", error);
          status = "error";
     }
     return <HomeServiceSection services={services} status={status} />;
}

async function HomeBlogData({ locale }: { locale: "en" | "ar" }) {
     let articles: Article[] = [];
     let status: "ready" | "error" = "ready";
     try {
          articles = await getAllArticles();
     } catch (error) {
          console.error("Failed to load articles.", error);
          status = "error";
     }
     return <HomeBlogSection articles={articles.slice(0, 2)} status={status} locale={locale} />;
}

export default async function Home() {
     const locale = await getRequestLocale();
     return (
          <>
               <EngineeringBannerSection />
               <Suspense fallback={<HomeAboutSection about={null} locale={locale} />}>
                    <HomeAboutData locale={locale} />
               </Suspense>
               <Suspense fallback={<HomeServiceSection services={[]} status="loading" />}>
                    <HomeServiceData />
               </Suspense>
               <HomeVideoSection />
               <HomeContactSection />
               <Suspense fallback={<HomeBlogSection articles={[]} status="loading" locale={locale} />}>
                    <HomeBlogData locale={locale} />
               </Suspense>
          </>
     );
}
