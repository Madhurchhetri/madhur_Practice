
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import ScrollRevealText from "@/components/animations/ScrollRevealText";
import "./CinematicParallax.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CinematicParallax() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const lineRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          if (context.conditions.reduceMotion) return;

          // IMAGE PARALLAX
          gsap.fromTo(
            imageRef.current,
            {
              yPercent: -9,
            },
            {
              yPercent: 9,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );

          // CONTENT REVEAL
          gsap.fromTo(
            contentRef.current,
            {
              y: 70,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 65%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // GOLD LINE REVEAL
          gsap.fromTo(
            lineRef.current,
            {
              scaleX: 0,
              transformOrigin: "left center",
            },
            {
              scaleX: 1,
              duration: 1.2,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 60%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      className="cinematic-parallax-section"
      ref={sectionRef}
    >
      {/* BACKGROUND IMAGE */}
      <div className="parallax-image-clip">
        <div
          className="parallax-image"
          ref={imageRef}
        >
          <Image
            src="/images/parallax/luxury-architecture.jpg"
            alt="Contemporary luxury architecture and premium real estate"
            fill
            priority={false}
            sizes="100vw"
            quality={90}
          />
        </div>

        <div className="parallax-overlay" />
        <div className="parallax-vignette" />
      </div>

      {/* TOP LABEL */}
      <div className="parallax-top-label">
        <span>04</span>
        <span className="parallax-label-line" />
        <span>BEYOND THE EXPECTED</span>
      </div>

      {/* MAIN CONTENT */}
      <div
        className="parallax-content"
        ref={contentRef}
      >
        <span className="parallax-eyebrow">
          THE ART OF EXCEPTIONAL LIVING
        </span>

        <ScrollRevealText
          text="BEYOND THE ORDINARY."
          as="h2"
          className="parallax-heading"
          start="top 75%"
          end="top 25%"
          scrub={1}
          stagger={0.045}
        />

        <div
          className="parallax-gold-line"
          ref={lineRef}
        />

        <p className="parallax-description">
          More than properties. A perspective shaped by
          architecture, ambition and extraordinary possibilities.
        </p>
      </div>

      {/* BOTTOM LABEL */}
      <div className="parallax-bottom">
        <span>RAHUL GUPTA</span>

        <span className="parallax-bottom-center">
          REAL ESTATE · LIFESTYLE · INVESTMENT
        </span>

        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}
