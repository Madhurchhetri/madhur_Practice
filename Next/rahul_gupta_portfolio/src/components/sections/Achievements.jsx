
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import ScrollRevealText from "@/components/animations/ScrollRevealText";
import "./Achievements.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const achievements = [
  {
    number: "10+",
    label: "YEARS OF EXPERIENCE",
    title: "Experience That Builds Confidence.",
    description:
      "A deep understanding of the real estate market, evolving trends and the opportunities that matter.",
  },
  {
    number: "250+",
    label: "CLIENT RELATIONSHIPS",
    title: "Relationships Beyond Transactions.",
    description:
      "Building meaningful connections through transparency, personal attention and long-term commitment.",
  },
  {
    number: "95%",
    label: "CLIENT SATISFACTION",
    title: "Trust Is the Real Achievement.",
    description:
      "Putting people first and making every property journey informed, comfortable and rewarding.",
  },
  {
    number: "05+",
    label: "PREMIUM COMMUNITIES",
    title: "A Vision Beyond the Ordinary.",
    description:
      "Exploring distinctive destinations and helping clients discover opportunities that align with their goals.",
  },
];

export default function Achievements() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const stageRef = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(
        ".achievement-card",
        sectionRef.current
      );

      if (cards.length !== 4) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 769px)",
          mobile: "(max-width: 768px)",
        },
        (context) => {
          const isMobile = context.conditions.mobile;

          // Initial position of all cards
          cards.forEach((card, index) => {
            gsap.set(card, {
              zIndex: index + 1,
              autoAlpha: 0,
              yPercent: 115,
              rotationX: isMobile ? -8 : -16,
              rotationZ: isMobile ? 2 : 4,
              scale: 0.94,
              transformOrigin: "center bottom",
              force3D: true,
            });
          });

          // First card is visible initially
          gsap.set(cards[0], {
            autoAlpha: 1,
            yPercent: 0,
            rotationX: 0,
            rotationZ: 0,
            scale: 1,
          });

          // Card stacking timeline
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: triggerRef.current,
              pin: stageRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              pinSpacing: false,
              invalidateOnRefresh: true,
              markers: false,
            },
          });

          // Bring cards one by one
          cards.forEach((card, index) => {
            if (index === 0) return;

            const position = index - 1;
            const previousCard = cards[index - 1];

            // Previous card moves slightly into the background
            tl.to(
              previousCard,
              {
                y: isMobile ? -12 : -18,
                scale: 0.94,
                duration: 1,
                ease: "power2.inOut",
              },
              position
            );

            // Next card enters from the bottom
            tl.to(
              card,
              {
                autoAlpha: 1,
                yPercent: 0,
                rotationX: 0,
                rotationZ: 0,
                scale: 1,
                duration: 1,
                ease: "power3.out",
              },
              position
            );
          });

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="achievements-section" ref={sectionRef}>
      {/* INTRO */}
      <div className="achievements-intro">
        <span className="achievements-eyebrow">
          THE JOURNEY SO FAR <span>—</span> 03
        </span>

        <ScrollRevealText
          text="MILESTONES THAT"
          as="h2"
          className="achievements-heading"
          start="top bottom"
          end="top 20%"
          scrub={1}
          stagger={0.035}
        />

        <ScrollRevealText
          text="DEFINE THE JOURNEY."
          as="h2"
          className="achievements-heading achievements-heading-gold"
          start="top bottom"
          end="top 20%"
          scrub={1}
          stagger={0.035}
        />

        <p className="achievement-description">
          Every milestone represents more than a number. It reflects the
          relationships built, the trust earned and the value created
          along the way.
        </p>
      </div>

      {/* OUTER SCROLL AREA */}
      <div
        className="achievement-pin-trigger"
        ref={triggerRef}
      >
        {/* PINNED STAGE */}
        <div
          className="achievement-stack-stage"
          ref={stageRef}
        >
          <div className="achievement-stack">
            {achievements.map((item, index) => (
              <article
                className="achievement-card"
                key={item.label}
              >
                <div className="achievement-card-top">
                  <span className="achievement-card-label">
                    {item.label}
                  </span>

                  <span className="achievement-card-index">
                    0{index + 1} <span>/ 04</span>
                  </span>
                </div>

                <div className="achievement-card-main">
                  <span className="achievement-number">
                    {item.number}
                  </span>

                  <div className="achievement-card-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>

                <div className="achievement-card-bottom">
                  <span>RAHUL GUPTA</span>
                  <span className="achievement-card-symbol"></span>
                  <span>REAL ESTATE CONSULTANT</span>
                </div>

                <div className="achievement-card-decoration" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
