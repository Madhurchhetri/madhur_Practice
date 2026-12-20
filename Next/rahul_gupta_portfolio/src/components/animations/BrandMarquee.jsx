"use client";


import "./BrandMarquee.css";

const brands = [
  { name: "EMAAR", logo: "/images/marquee/emaar.svg" },
  { name: "DAMAC", logo: "/images/marquee/damac.webp" },
  { name: "SOBHA", logo: "/images/marquee/sobha.svg" },
  { name: "ELLINGTON", logo: "/images/marquee/ellington.png" },
];

const BrandMarquee = () => {
  return (
    <section className="brand-marquee">
      <div className="marquee-track">
        {[...brands, ...brands, ...brands].map((brand, index) => (
          <div className="brand-item" key={index}>
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className="brand-logo"
            />
            <span className="brand-star">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrandMarquee;
