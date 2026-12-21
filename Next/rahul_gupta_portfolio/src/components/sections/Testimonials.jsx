"use client";


import "./Testimonials.css";
import ScrollRevealText from "../animations/ScrollRevealText";

const testimonials = [
  {
    id: 1,
    name: "Aarav Mehta",
    role: "Property Buyer",
    image: "/images/testimonial/testimonial-1.jpg",
    quote:
      "Honey made the entire property buying experience smooth and stress-free. Her understanding of the market and attention to detail made all the difference.",
  },
  {
    id: 2,
    name: "Fatima Al Mansoori",
    role: "Homeowner",
    image: "/images/testimonial/testimonial-2.jpg",
    quote:
      "The process felt personal from the very beginning. Honey understood exactly what we were looking for and helped us find a place that truly feels like home.",
  },
  {
    id: 3,
    name: "Sunil Sharma",
    role: "Real Estate Investor",
    image: "/images/testimonial/testimonial-3.jpeg",
    quote:
      "Professional, transparent, and genuinely committed. I appreciated the honest advice and the way every detail was handled with care.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section" id="testimonial">
      <div className="testimonials-container">

        <div className="testimonials-header">
          <span className="testimonials-label">
            CLIENT STORIES
          </span>

          <ScrollRevealText
            as="h2"
            className="testimonials-heading"
            stagger={0.025}
          >
            Trust built on
            <br />
            <strong className="testimonials-heading-highlight">
              real experiences.
            </strong>
          </ScrollRevealText>

          <ScrollRevealText
            as="p"
            className="testimonials-intro"
            stagger={0.012}
            text="Every successful property journey begins with trust. Here's what my clients have to say."
          />
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="testimonial-card is-active"
            >
              {/* CLIENT IMAGE */}
              <div className="testimonial-avatar-wrap">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="testimonial-image"
                />
              </div>

              {/* REVIEW CONTENT */}
              <div className="testimonial-content">

                <div className="testimonial-person">
                  <div>
                    <h3>{testimonial.name}</h3>
                  </div>
                </div>

                <div className="testimonial-rating">
                  <span>★★★★★</span>
                  <small>5.0</small>
                </div>

                <p className="testimonial-quote">
                  “{testimonial.quote}”
                </p>

                {/* <div className="testimonial-footer">
                  <span>CLIENT EXPERIENCE</span>
                  <span className="testimonial-arrow">↗</span>
                </div> */}

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
