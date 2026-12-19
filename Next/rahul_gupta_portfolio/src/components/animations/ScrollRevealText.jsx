
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./ScrollRevealText.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ScrollRevealText({
  text = "",
  as: Tag = "h2",
  className = "",
  start = "top 80%",
  end = "+=500",
  scrub = 1,
  stagger = 0.04,
}) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const chars = containerRef.current.querySelectorAll(
        ".scroll-reveal-char"
      );

      gsap.set(chars, {
        opacity: 0,
        x: -15,
        filter: "blur(10px)",
      });

      gsap.to(chars, {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        stagger,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start,
          end,
          scrub,
          markers: false,
          invalidateOnRefresh: true,
        },
      });
    },
    {
      scope: containerRef,
      dependencies: [text, start, end, scrub, stagger],
      revertOnUpdate: true,
    }
  );

  return (
    <Tag
      ref={containerRef}
      className={`scroll-reveal-text ${className}`}
      aria-label={text}
    >
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex) => (
          <span className="scroll-reveal-word" key={wordIndex}>
            {word.split("").map((char, charIndex) => (
              <span className="scroll-reveal-char" key={charIndex}>
                {char}
              </span>
            ))}
            {wordIndex !== text.split(" ").length - 1 && "\u00A0"}
          </span>
        ))}
      </span>
    </Tag>
  );
}
