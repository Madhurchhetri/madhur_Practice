import BrandMarquee from "@/components/animations/BrandMarquee";
import ScrollRevealText from "@/components/animations/ScrollRevealText";
import CinematicExperience from "@/components/sections/CinematicExperience";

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
   
    </main>
  );
}
