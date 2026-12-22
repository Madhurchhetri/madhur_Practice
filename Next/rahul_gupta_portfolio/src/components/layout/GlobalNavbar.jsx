
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import "./GlobalNavbar.css";

export default function GlobalNavbar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isHome = pathname === "/";
    const cinematic = document.querySelector(".cinematic-experience");

    let lastScroll = window.scrollY;

    // Other pages: Navbar visible immediately
    if (!isHome) {
      setIsVisible(true);
    } else if (cinematic) {
      setIsVisible(cinematic.getBoundingClientRect().bottom <= 0);
    } else {
      setIsVisible(true);
    }

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // Homepage cinematic section check
      if (isHome && cinematic) {
        const rect = cinematic.getBoundingClientRect();

        if (rect.bottom > 0) {
          setIsVisible(false);
          lastScroll = currentScroll;
          return;
        }
      }

      const difference = currentScroll - lastScroll;

      // Scroll DOWN = Show
      if (difference > 3) {
        setIsVisible(false);
      }

      // Scroll UP = Hide
      if (difference < -3) {
        setIsVisible(true);
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return (
    <header
      className={`global-navbar ${
        isVisible ? "global-navbar-visible" : "global-navbar-hidden"
      }`}
    >
      <a href="/#home" className="navbar-brand">
        <img
          src="/images/logo/logo4.png"
          alt="Rahul Gupta"
          className="global-navbar-logo"
        />
      </a>

      <nav className="navbar-links">
        <a href="/#home">HOME</a>
        <a href="/#about">ABOUT</a>
        <a href="/properties">PROPERTIES</a>
        <a href="/contact">CONTACT</a>
      </nav>

      <span className="navbar-menu-label">MENU +</span>
    </header>
  );
}
