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
      {/* HERO SECTION */}
      {/* <section className="hero-section">
        <p className="section-label">
          REAL ESTATE CONSULTANT
        </p>

        <ScrollRevealText
          as="h1"
          text="RAHUL GUPTA"
          className="hero-title"
          start="top 80%"
          end="+=500"
          scrub={1}
          stagger={0.04}
        />

        <p className="hero-subtitle">
          BEYOND PROPERTIES. BUILDING LEGACIES.
        </p>

        <div className="scroll-indicator">
          SCROLL TO EXPLORE ↓
        </div>
      </section> */}
      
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
