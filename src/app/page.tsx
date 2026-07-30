import EngineeringBannerSection from "@/components/engineering--homepage/EngineeringBannerSection";
import HomeAboutSection from "@/components/engineering--homepage/HomeAboutSection";
import HomeBlogSection from "@/components/engineering--homepage/HomeBlogSection";
import HomeContactSection from "@/components/engineering--homepage/HomeContactSection";
import HomeServiceSection from "@/components/engineering--homepage/HomeServiceSection";
import HomeTestimonialSection from "@/components/engineering--homepage/HomeTestimonialSection";
import HomeVideoSection from "@/components/engineering--homepage/HomeVideoSection";
import Footer6 from "@/components/footer/Footer6";
import Header6 from "@/components/header/Header6";


export default function Home() {
  return (
    <>
            <Header6 />
                <EngineeringBannerSection />
            <HomeAboutSection />
            <HomeServiceSection />
                 <HomeVideoSection />        
            <HomeTestimonialSection />
            <HomeContactSection />
            <HomeBlogSection />
    
            <Footer6 />
        </>
  );
}
