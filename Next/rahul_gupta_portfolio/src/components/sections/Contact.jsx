
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import ScrollRevealText from "@/components/animations/ScrollRevealText";
import "./Contact.css";

// Replace these with Rahul's actual contact details
const CONTACT = {
  phone: "971XXXXXXXXX",
  email: "hello@example.com",
  whatsapp: "971XXXXXXXXX",
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Rahul,

I would like to connect with you regarding real estate.

Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
    `;

    const whatsappURL = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* SECTION HEADER */}
        <div className="contact-header">
          <span className="contact-eyebrow">
            <span className="contact-eyebrow-line" />
            06 / LET'S CONNECT
          </span>

          <div className="contact-heading">
            <ScrollRevealText
              text="LET'S DISCUSS"
              as="h2"
              className="contact-title"
              start="top 85%"
              end="top 35%"
              stagger={0.035}
            />

            <ScrollRevealText
              text="YOUR NEXT MOVE."
              as="h2"
              className="contact-title contact-title-gold"
              start="top 85%"
              end="top 35%"
              stagger={0.035}
            />
          </div>

          <p className="contact-intro">
            Every great investment starts with a conversation.
            Let's find the right opportunity for you.
          </p>
        </div>

        {/* CONTACT CONTENT */}
        <div className="contact-layout">

          {/* LEFT SIDE */}
          <div className="contact-info">

            <div className="contact-info-top">
              <span className="contact-small-label">
                HAVE A PROJECT IN MIND?
              </span>

              <h3>
                Let's turn your
                <br />
                <span>property goals</span>
                <br />
                into reality.
              </h3>

              <p>
                Whether you're looking to buy, sell or invest,
                I'm here to help you make your next move with
                confidence.
              </p>
            </div>

            <div className="contact-methods">

              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method"
              >
                <span className="contact-method-icon">
                  <MessageCircle size={20} />
                </span>

                <span className="contact-method-copy">
                  <small>WHATSAPP</small>
                  <strong>Let's have a conversation</strong>
                </span>

                <ArrowUpRight className="contact-method-arrow" size={19} />
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                className="contact-method"
              >
                <span className="contact-method-icon">
                  <Mail size={20} />
                </span>

                <span className="contact-method-copy">
                  <small>EMAIL</small>
                  <strong>{CONTACT.email}</strong>
                </span>

                <ArrowUpRight className="contact-method-arrow" size={19} />
              </a>

              <a
                href={`tel:+${CONTACT.phone}`}
                className="contact-method"
              >
                <span className="contact-method-icon">
                  <Phone size={20} />
                </span>

                <span className="contact-method-copy">
                  <small>CALL DIRECTLY</small>
                  <strong>Let's talk over a call</strong>
                </span>

                <ArrowUpRight className="contact-method-arrow" size={19} />
              </a>

            </div>

            <div className="contact-location">
              <MapPin size={15} />
              <span>Dubai, United Arab Emirates</span>
            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="contact-form-wrap">

            <div className="contact-form-heading">
              <span>01 / START A CONVERSATION</span>
              <h3>Tell me what you're looking for.</h3>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="contact-input-group">
                <label htmlFor="contact-name">YOUR NAME</label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="John Smith"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-email">EMAIL ADDRESS</label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">YOUR MESSAGE</label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a little about your property requirements..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                <span>SEND ENQUIRY</span>
                <span className="contact-submit-icon">
                  <ArrowUpRight size={20} />
                </span>
              </button>

              <p className="contact-form-note">
                Your enquiry will open directly in WhatsApp.
              </p>

            </form>
          </div>

        </div>

        {/* BOTTOM FOOTER STRIP */}
        <div className="contact-bottom">
          <span>RAHUL GUPTA</span>
          <span>REAL ESTATE CONSULTANT</span>
          <span>LET'S BUILD SOMETHING MEANINGFUL.</span>
        </div>

      </div>
    </section>
  );
}
