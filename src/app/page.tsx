import EngineeringBannerSection from "@/components/engineering--homepage/EngineeringBannerSection";
import HomeAboutSection from "@/components/engineering--homepage/HomeAboutSection";
import HomeBlogSection from "@/components/engineering--homepage/HomeBlogSection";
import HomeContactSection from "@/components/engineering--homepage/HomeContactSection";
import HomeServiceSection from "@/components/engineering--homepage/HomeServiceSection";
import HomeVideoSection from "@/components/engineering--homepage/HomeVideoSection";


export default function Home() {
     return (
          <>
               <EngineeringBannerSection />
               <HomeAboutSection />
               <HomeServiceSection />
               <HomeVideoSection />
               <HomeContactSection />
               <HomeBlogSection />
          </>
     );
}
