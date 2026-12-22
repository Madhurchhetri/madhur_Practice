"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navbar from "@/components/layout/Navbar";

import "./CinematicExperience.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CinematicExperience() {
  const sceneRef = useRef(null);

  const titleRef = useRef(null);
  const rahulRef = useRef(null);
  const guptaRef = useRef(null);
  const logoRef = useRef(null);
  const navbarRef = useRef(null);

  const heroImageRef = useRef(null);
  const aboutImageRef = useRef(null);

  const heroContentRef = useRef(null);
  const aboutContentRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const createTimeline = (isMobile = false) => {
        const title = titleRef.current;
        const logo = logoRef.current;
        const navbar = navbarRef.current;

        const rahul = rahulRef.current;
        const gupta = guptaRef.current;

        const heroImage = heroImageRef.current;
        const aboutImage = aboutImageRef.current;

        const heroContent = heroContentRef.current;
        const aboutContent = aboutContentRef.current;

        if (
          !title ||
          !logo ||
          !rahul ||
          !gupta ||
          !heroImage ||
          !aboutImage ||
          !heroContent ||
          !aboutContent
        ) {
          return;
        }

        // =================================
        // INITIAL STATES
        // =================================

        gsap.set(navbar, {
          autoAlpha: 0,
          y: 0,
        });

        gsap.set(logo, {
          autoAlpha: 0,
        });

        gsap.set(title, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          transformOrigin: "top left",
        });

        gsap.set(rahul, {
          x: -100,
          autoAlpha: 0,
          filter: "blur(12px)",
        });

        gsap.set(gupta, {
          x: 100,
          autoAlpha: 0,
          filter: "blur(12px)",
        });

        gsap.set(logo, {
          autoAlpha: 0,
        });

        gsap.set(heroImage, {
          left: "50%",
          top: isMobile ? "38%" : "52%",
          width: isMobile ? "28vw" : "15vw",
          height: isMobile ? "20vh" : "28vh",
          xPercent: -50,
          yPercent: -50,
          autoAlpha: 0,
          scale: 0.9,
          filter: "blur(0px)",
        });

        gsap.set(heroContent, {
          autoAlpha: 0,
          x: isMobile ? 0 : -70,
          y: isMobile ? 35 : 0,
        });

        gsap.set(aboutImage, {
          left: isMobile ? "50%" : "75%",
          top: isMobile ? "38%" : "52%",
          width: isMobile ? "65vw" : "34vw",
          height: isMobile ? "38vh" : "70vh",
          xPercent: -50,
          yPercent: -50,
          autoAlpha: 0,
          scale: 1.05,
          filter: "blur(18px)",
        });

        gsap.set(aboutContent, {
          autoAlpha: 0,
          x: isMobile ? 0 : 70,
          y: 0,
        });

        // =================================
        // TITLE INTRO
        // =================================

        const intro = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        intro.to(
          rahul,
          {
            x: 0,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 1.2,
          },
          0.2,
        );

        intro.to(
          gupta,
          {
            x: 0,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 1.2,
          },
          0.2,
        );

        // =================================
        // TITLE TO NAVBAR MEASUREMENT
        // =================================

        const titleRect = title.getBoundingClientRect();
        const logoRect = logo.getBoundingClientRect();

        const moveX = logoRect.left - titleRect.left;
        const moveY = logoRect.top - titleRect.top;

        const scale = logoRect.width / titleRect.width;

        // =================================
        // MAIN SCROLL TIMELINE
        // =================================

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sceneRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        // ---------------------------------
        // SCENE 01 - TITLE TRANSFORMATION
        // ---------------------------------

        timeline.to(
          title,
          {
            x: moveX,
            y: moveY,
            scale,
            autoAlpha: 0,
            transformOrigin: "top left",
            ease: "none",
            duration: 0.22,
          },
          0,
        );

        // Navbar and logo appear together

        timeline.to(
          navbar,
          {
            autoAlpha: 1,
            duration: 0.08,
            ease: "none",
          },
          0.22,
        );

        timeline.to(
          logo,
          {
            autoAlpha: 1,
            duration: 0.08,
            ease: "none",
          },
          0.22,
        );

        // ---------------------------------
        // SCENE 01 - HERO IMAGE
        // ---------------------------------

        timeline.to(
          heroImage,
          {
            left: isMobile ? "50%" : "75%",
            top: isMobile ? "38%" : "52%",
            width: isMobile ? "65vw" : "34vw",
            height: isMobile ? "38vh" : "70vh",
            autoAlpha: 1,
            scale: 1,
            ease: "none",
            duration: 0.3,
          },
          0.22,
        );

        // ---------------------------------
        // SCENE 01 - HERO CONTENT
        // ---------------------------------

        timeline.to(
          heroContent,
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            ease: "none",
            duration: 0.2,
          },
          0.32,
        );

        // ---------------------------------
        // SCENE 02 - HERO CONTENT EXIT
        // ---------------------------------

        timeline.to(
          heroContent,
          {
            autoAlpha: 0,
            x: isMobile ? 0 : -40,
            y: isMobile ? -20 : 0,
            ease: "none",
            duration: 0.12,
          },
          0.55,
        );

        // ---------------------------------
        // SCENE 02 - HERO IMAGE EXIT
        // ---------------------------------

        timeline.to(
          heroImage,
          {
            left: isMobile ? "50%" : "25%",
            filter: "blur(18px)",
            autoAlpha: 0,
            scale: 0.95,
            ease: "none",
            duration: 0.2,
          },
          0.58,
        );

        // ---------------------------------
        // SCENE 02 - ABOUT IMAGE REVEAL
        // ---------------------------------

        timeline.fromTo(
          aboutImage,
          {
            left: isMobile ? "50%" : "75%",
            top: isMobile ? "38%" : "52%",
            filter: "blur(18px)",
            autoAlpha: 0,
            scale: 1.05,
          },
          {
            left: isMobile ? "50%" : "25%",
            top: isMobile ? "38%" : "52%",
            filter: "blur(0px)",
            autoAlpha: 1,
            scale: 1,
            ease: "none",
            duration: 0.28,
          },
          0.62,
        );

        // ---------------------------------
        // SCENE 02 - ABOUT CONTENT REVEAL
        // ---------------------------------

        timeline.to(
          aboutContent,
          {
            autoAlpha: 1,
            x: 0,
            ease: "none",
            duration: 0.22,
          },
          0.7,
        );

        // =================================
        // NAVBAR SCROLL DIRECTION
        // =================================

        let lastDirection = 0;

        const navbarRevealProgress = 0.22 / timeline.duration();

        timeline.eventCallback("onUpdate", () => {
          const trigger = timeline.scrollTrigger;

          if (!trigger) return;

          // Navbar cannot hide before logo appears
          if (timeline.progress() < navbarRevealProgress) return;

          const direction = trigger.direction;

          // Scroll UP = Hide navbar
          if (direction === 1 && lastDirection !== 1) {
            gsap.to(navbar, {
              y: -110,
              duration: 0.35,
              ease: "power3.out",
              overwrite: "auto",
            });
          }

          // Scroll DOWN = Show navbar
          if (direction === -1 && lastDirection !== -1) {
            gsap.to(navbar, {
              y: 0,
              duration: 0.35,
              ease: "power3.out",
              overwrite: "auto",
            });
          }

          lastDirection = direction;
        });

        // =================================
        // CLEANUP
        // =================================

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
          intro.kill();
        };
      };

      mm.add("(min-width: 769px)", () => createTimeline(false));
      mm.add("(max-width: 768px)", () => createTimeline(true));

      return () => mm.revert();
    },
    {
      scope: sceneRef,
    },
  );

  return (
    <>
      <section className="cinematic-experience" ref={sceneRef}>
        <div className="cinematic-stage">
          {/* NAVBAR */}

          <Navbar navbarRef={navbarRef} logoRef={logoRef} />

          {/* MAIN TITLE */}

          <h1 className="cinematic-title" ref={titleRef}>
            <span className="title-rahul" ref={rahulRef}>
              RAHUL
            </span>{" "}
            <span className="title-gupta" ref={guptaRef}>
              GUPTA
            </span>
          </h1>

          {/* HERO IMAGE */}

          <div className="scene-image hero-image" ref={heroImageRef}>
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&q=85"
              alt="Rahul Gupta portrait"
            />

            <span className="image-caption">THE PERSON BEHIND THE VISION</span>
          </div>

          {/* HERO CONTENT */}

          <div
            className="scene-content hero-content"
            ref={heroContentRef}
            id="home"
          >
            <div className="hero-label-slot">
              {/* <span className="section-label">01 / INTRODUCTION</span> */}
            </div>
            <h2>
              BEYOND
              <br />
              PROPERTIES.
              <br />
              <span>BUILDING LEGACIES.</span>
            </h2>

            <p>
              Helping you discover exceptional properties and make confident
              real estate decisions through market expertise and personalized
              guidance.
            </p>

            <a href="#about" className="scene-cta">
              EXPLORE MY JOURNEY <span>↗</span>
            </a>
          </div>

          {/* ABOUT IMAGE */}

          <div className="scene-image about-image" ref={aboutImageRef}>
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=85"
              alt="Professional business meeting"
            />

            <span className="image-caption">
              BUILT ON TRUST AND RELATIONSHIPS
            </span>
          </div>

          {/* ABOUT CONTENT */}

          <div
            className="scene-content about-content"
            ref={aboutContentRef}
            id="about"
          >
            {/* <span className="section-label">
              02 / ABOUT RAHUL
            </span> */}

            <h2>
              MORE THAN
              <br />
              JUST REAL
              <br />
              <span>ESTATE.</span>
            </h2>

            <p>
              Real estate is more than buying and selling properties. It is
              about understanding people, building meaningful relationships and
              creating opportunities that last.
            </p>

            <a href="#contact" className="scene-cta">
              LET'S CONNECT <span>↗</span>
            </a>
          </div>

          {/* SCENE INDICATOR */}

          {/* <div className="scene-counter">
            <span>01</span>
            <div className="counter-line" />
            <span>02</span>
          </div>

          <div className="scene-scroll">
            SCROLL TO EXPLORE ↓
          </div> */}
        </div>
      </section>

      {/* NEXT SECTION */}

    </>
  );
}
