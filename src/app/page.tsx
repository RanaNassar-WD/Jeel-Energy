import EngineeringBannerSection from "@/components/engineering--homepage/EngineeringBannerSection";
import HomeAboutSection from "@/components/engineering--homepage/HomeAboutSection";
import HomeBlogSection from "@/components/engineering--homepage/HomeBlogSection";
import HomeContactSection from "@/components/engineering--homepage/HomeContactSection";
import HomeServiceSection from "@/components/engineering--homepage/HomeServiceSection";
//import HomeTeamSection from "@/components/engineering--homepage/HomeTeamSection";
//import HomeTestimonialSection from "@/components/engineering--homepage/HomeTestimonialSection";
import HomeVideoSection from "@/components/engineering--homepage/HomeVideoSection";
//import HomeSubscribeSection from "@/components/engineering--homepage/HomeSubscribeSection";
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
               {/* <HomeTestimonialSection />
               <HomeTeamSection /> */}
               <HomeContactSection />

               <HomeBlogSection />
               {/* <HomeSubscribeSection /> */}
               <Footer6 />
          </>
     );
}
