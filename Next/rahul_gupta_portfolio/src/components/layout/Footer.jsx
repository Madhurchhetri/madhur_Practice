

import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import "./Footer.css";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Properties", href: "#properties" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/",
    icon: FaInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/",
    icon: FaLinkedinIn,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/",
    icon: FaYoutube,
  },
];

const CONTACT = {
  email: "hello@example.com",
  phone: "+971XXXXXXXXX",
  location: "Dubai, United Arab Emirates",
};

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Main Footer */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              RAHUL<span>.</span>
            </a>

            <span className="footer-brand-role">
              REAL ESTATE CONSULTANT
            </span>

            <p className="footer-brand-description">
              Helping you discover exceptional properties,
              make informed decisions and create opportunities
              that move you forward.
            </p>

            <div className="footer-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="footer-social-link"
                  >
                    <Icon size={17} strokeWidth={1.6} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-column">
            <span className="footer-column-heading">
              EXPLORE
            </span>

            <nav className="footer-navigation">
              {navigation.map((item) => (
                <a href={item.href} key={item.label}>
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="footer-column footer-contact-column">
            <span className="footer-column-heading">
              GET IN TOUCH
            </span>

            <div className="footer-contact-list">
              <a href={`mailto:${CONTACT.email}`}>
                <Mail size={17} />
                <span>{CONTACT.email}</span>
              </a>

              <a href={`tel:${CONTACT.phone}`}>
                <Phone size={17} />
                <span>{CONTACT.phone}</span>
              </a>

              <div className="footer-contact-location">
                <MapPin size={17} />
                <span>{CONTACT.location}</span>
              </div>
            </div>

            <a href="#contact" className="footer-contact-cta">
              START A CONVERSATION
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* Large Brand Statement */}
        <div className="footer-statement">
          <span>LET'S MAKE YOUR</span>
          <h2>
            NEXT MOVE<span>.</span>
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} RAHUL GUPTA.
            ALL RIGHTS RESERVED.
          </p>

          <span className="footer-bottom-center">
            BUILT ON TRUST. DRIVEN BY VISION.
          </span>

          <a href="#home" className="footer-back-top">
            BACK TO TOP
            <span>
              <ArrowUp size={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}