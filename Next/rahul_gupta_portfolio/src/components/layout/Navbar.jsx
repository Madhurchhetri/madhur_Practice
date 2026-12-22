
"use client";

export default function Navbar({ navbarRef, logoRef }) {
  return (
    <header className="cinematic-navbar" ref={navbarRef}>
      <a href="#home" className="navbar-brand">
        <img
          ref={logoRef}
          src="/images/logo/logo4.png"
          alt="Rahul Gupta"
          className="navbar-logo"
        />
      </a>

      <nav className="navbar-links">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#properties">PROPERTIES</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <span className="navbar-menu-label">MENU +</span>
    </header>
  );
}
