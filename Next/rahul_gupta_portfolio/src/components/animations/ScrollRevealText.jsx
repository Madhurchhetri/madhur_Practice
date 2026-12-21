
"use client";

import { useRef, Children, isValidElement, cloneElement } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "./ScrollRevealText.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Extract readable text for accessibility
function getPlainText(children) {
  return Children.toArray(children)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }

      if (isValidElement(child)) {
        if (child.type === "br") return "\n";
        return getPlainText(child.props.children);
      }

      return "";
    })
    .join("");
}

// Animate characters while preserving nested JSX elements
function renderAnimatedChildren(children, counter) {
  return Children.map(children, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child).split("").map((char) => {
        const key = counter.value++;

        return (
          <span className="scroll-reveal-char" key={key}>
            {char === " " ? "\u00A0" : char}
          </span>
        );
      });
    }

    if (isValidElement(child)) {
      if (child.type === "br") {
        return cloneElement(child, {
          key: counter.value++,
        });
      }

      return cloneElement(
        child,
        {
          key: counter.value++,
        },
        renderAnimatedChildren(child.props.children, counter)
      );
    }

    return child;
  });
}

export default function ScrollRevealText({
  text = "",
  children,
  as: Tag = "h2",
  className = "",
  start = "top 80%",
  end = "+=500",
  scrub = 1,
  stagger = 0.04,
}) {
  const containerRef = useRef(null);

  const content = children ?? text;
  const plainText = getPlainText(content);

  useGSAP(
    () => {
      const chars = containerRef.current?.querySelectorAll(
        ".scroll-reveal-char"
      );

      if (!chars?.length) return;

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
      dependencies: [plainText, start, end, scrub, stagger],
      revertOnUpdate: true,
    }
  );

  const counter = { value: 0 };

  return (
    <Tag
      ref={containerRef}
      className={`scroll-reveal-text ${className}`}
      aria-label={plainText}
    >
      <span aria-hidden="true">
        {renderAnimatedChildren(content, counter)}
      </span>
    </Tag>
  );
}
