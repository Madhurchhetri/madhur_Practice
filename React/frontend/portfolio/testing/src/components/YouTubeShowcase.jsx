
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaYoutube, FaPlay, FaArrowRight } from "react-icons/fa";
import "../styles/YouTubeShowcase.css";
import AnimatedText from "./AnimatedText";

gsap.registerPlugin(ScrollTrigger);

// Replace these IDs with actual YouTube video IDs.
const featuredVideo = {
  id: "VcqRW2NKR8M",
  title: "Discover Exceptional Properties in Dubai",
  category: "FEATURED VIDEO",
};

const videos = [
  {
    id: "n1H4mzQtj_0",
    title: "Explore Luxury Properties in Dubai",
    category: "PROPERTY TOUR",
  },
  {
    id: "pses7HnSnzU",
    title: "Discover Your Next Investment",
    category: "REAL ESTATE",
  },
  {
    id: "_aSJ7-ypw3Y",
    title: "Inside Dubai's Premium Communities",
    category: "LIFESTYLE",
  },
];

const channelUrl = "https://www.youtube.com/@honey_dubaiproperties";

const YouTubeShowcase = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 769px)",
          mobile: "(max-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions;

          if (reduceMotion) {
            gsap.set(
              ".youtube-heading, .youtube-intro, .youtube-featured, .youtube-video-card, .youtube-bottom",
              { opacity: 1, y: 0, filter: "blur(0px)" }
            );
            return;
          }

          const reveal = (selector, options = {}) => {
            gsap.fromTo(
              selector,
              {
                y: options.y ?? 45,
                opacity: 0,
                filter: "blur(8px)",
              },
              {
                y: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: options.duration ?? 0.9,
                stagger: options.stagger ?? 0,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: options.trigger ?? selector,
                  start: options.start ?? "top 85%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          };

          // reveal(".youtube-heading", { y: 35 });
          reveal(".youtube-intro", {
            trigger: ".youtube-main",
            y: 40,
          });
          reveal(".youtube-featured", {
            trigger: ".youtube-main",
            y: 55,
            duration: 1,
          });
          reveal(".youtube-video-card", {
            trigger: ".youtube-videos",
            stagger: 0.15,
            y: 45,
          });
          reveal(".youtube-bottom", {
            y: 25,
          });
        }
      );

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="youtube-section"
      id="youtube"
      ref={sectionRef}
    >
      <div className="youtube-glow youtube-glow-one" />
      <div className="youtube-glow youtube-glow-two" />

      <div className="youtube-container">

        {/* SECTION HEADER */}
        <div className="youtube-heading">
          <div className="youtube-label">
            <span className="youtube-label-line" />
            WATCH OUR WORLD
          </div>

          <AnimatedText
           text="BEYOND THE "
            as="h2"
            className="youtube-animated-heading"
            stagger={0.025}
            />

            <AnimatedText
           text="PROPERTY. "
            as="span"
            className="youtube-animated-heading text-[#d91264]"
            stagger={0.025}
            />

            <AnimatedText
           text="Explore Dubai's finest properties, discover inspiring communities and experience the world of real estate through our videos. "
            as="p"
            />
        </div>

        {/* MAIN FEATURED AREA */}
        <div className="youtube-main">

          <div className="youtube-intro">
            <div className="youtube-brand-icon">
              <FaYoutube />
            </div>

            <span className="youtube-channel-label">
              OUR YOUTUBE CHANNEL
            </span>

            <h3>
              See it.
              <br />
              Experience it.
              <br />
              <span>Own it.</span>
            </h3>

            <p>
              Take a closer look at exceptional properties,
              premium locations and the lifestyle that makes
              Dubai extraordinary.
            </p>

            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-subscribe-btn"
            >
              SUBSCRIBE ON YOUTUBE
              <FaArrowRight />
            </a>

            <div className="youtube-channel-name">
              <span className="youtube-live-dot" />
              HONEY ARORA
            </div>
          </div>

          {/* FEATURED VIDEO */}
          <div className="youtube-featured">
            <div className="youtube-featured-top">
              <span>{featuredVideo.category}</span>
              <span>HONEY ARORA</span>
            </div>

            <div className="youtube-featured-frame">
              <iframe
                src={`https://www.youtube.com/embed/${featuredVideo.id}`}
                title={featuredVideo.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="youtube-featured-caption">
              <div>
                <span>FEATURED EXPERIENCE</span>
                <h3>{featuredVideo.title}</h3>
              </div>

              <FaYoutube className="youtube-caption-icon" />
            </div>
          </div>

        </div>

        {/* MORE VIDEOS */}
        <div className="youtube-videos-heading">
          <div>
            <span>EXPLORE OUR CONTENT</span>
            <h3>MORE FROM <strong>YOUTUBE.</strong></h3>
          </div>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="youtube-view-all"
          >
            VIEW CHANNEL <FaArrowRight />
          </a>
        </div>

        <div className="youtube-videos">
          {videos.map((video, index) => (
            <a
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-video-card"
              key={video.id}
            >
              <div className="youtube-thumbnail">
                <img
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.title}
                  loading="lazy"
                />

                <div className="youtube-thumbnail-overlay" />

                <div className="youtube-play-btn">
                  <FaPlay />
                </div>

                <span className="youtube-video-number">
                  0{index + 1}
                </span>
              </div>

              <div className="youtube-video-info">
                <span>{video.category}</span>
                <h4>{video.title}</h4>
                <div className="youtube-watch-link">
                  WATCH VIDEO <FaArrowRight />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="youtube-bottom">
          <div>
            <span>STAY INSPIRED. STAY CONNECTED.</span>
            <h3>YOUR NEXT DISCOVERY STARTS HERE.</h3>
          </div>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Honey Arora YouTube channel"
          >
            <FaYoutube />
            <span>VISIT YOUTUBE</span>
            <FaArrowRight />
          </a>
        </div>

      </div>
    </section>
  );
};

export default YouTubeShowcase;
