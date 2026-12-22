import BrandMarquee from "@/components/animations/BrandMarquee";
import Footer from "@/components/layout/Footer";
// import Navbar from "@/components/layout/Navbar";
// import ScrollRevealText from "@/components/animations/ScrollRevealText";
import Achievements from "@/components/sections/Achievements";
import CinematicExperience from "@/components/sections/CinematicExperience";
import CinematicParallax from "@/components/sections/CinematicParallax";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";
import WhatWeSell from "@/components/sections/WhatWeSell";

export default function Home() {
  return (
    <main> 
    
      <CinematicExperience />
      <BrandMarquee/>
      <Achievements/>
      <WhatWeSell/>
      <CinematicParallax/>
      <Testimonials/>
      <Contact/>
      <Footer/>
   
    </main>
  );
}
