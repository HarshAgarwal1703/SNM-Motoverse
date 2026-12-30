
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Banner.css";

import banner1 from "../../assets/banner1.png";
import banner2 from "../../assets/banner2.png";
import banner3 from "../../assets/banner3.png";

/* ==========================================
   BANNER DATA
========================================== */

const banners = [
  {
    image: banner1,
    link: "/dainese",
    alt: "Dainese at SNM Motoverse",
  },
  {
    image: banner2,
    link: "#riding-gear",
    alt: "SNM Motoverse Riding Gear",
  },
  {
    image: banner3,
    link: "#accessories",
    alt: "SNM Motoverse Accessories",
  },
];

function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const touchStart = useRef(null);
  const preventBannerClick = useRef(false);

  /* ==========================================
     NEXT SLIDE
  ========================================== */

  const nextSlide = () => {
    setCurrentSlide(
      (previous) => (previous + 1) % banners.length
    );
  };

  /* ==========================================
     PREVIOUS SLIDE
  ========================================== */

  const previousSlide = () => {
    setCurrentSlide(
      (previous) =>
        (previous - 1 + banners.length) % banners.length
    );
  };

  /* ==========================================
     SELECT SLIDE
  ========================================== */

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  /* ==========================================
     REDUCED MOTION
  ========================================== */

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (preference.matches) {
      setIsPaused(true);
    }

    const handleChange = (event) => {
      if (event.matches) {
        setIsPaused(true);
      }
    };

    preference.addEventListener("change", handleChange);

    return () => {
      preference.removeEventListener("change", handleChange);
    };
  }, []);

  /* ==========================================
     AUTOMATIC SLIDER
  ========================================== */

  useEffect(() => {
    if (
      isPaused ||
      isHovered ||
      isFocused ||
      isTouching
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCurrentSlide(
        (previous) => (previous + 1) % banners.length
      );
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [
    currentSlide,
    isPaused,
    isHovered,
    isFocused,
    isTouching,
  ]);

  /* ==========================================
     MOBILE SWIPE
  ========================================== */

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }

    preventBannerClick.current = false;

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };

    setIsTouching(true);
  };

  const handleTouchEnd = (event) => {
    setIsTouching(false);

    if (!touchStart.current) return;

    const distanceX =
      touchStart.current.x -
      event.changedTouches[0].clientX;

    const distanceY =
      touchStart.current.y -
      event.changedTouches[0].clientY;

    touchStart.current = null;

    if (
      Math.abs(distanceX) > 45 &&
      Math.abs(distanceX) > Math.abs(distanceY)
    ) {
      preventBannerClick.current = true;

      if (distanceX > 0) {
        nextSlide();
      } else {
        previousSlide();
      }
    }
  };

  const handleTouchCancel = () => {
    touchStart.current = null;
    setIsTouching(false);
    preventBannerClick.current = false;
  };

  /* ==========================================
     PREVENT LINK OPENING AFTER SWIPE
  ========================================== */

  const handleBannerClick = (event) => {
    if (preventBannerClick.current) {
      event.preventDefault();
      preventBannerClick.current = false;
    }
  };

  /* ==========================================
     BANNER COMPONENT
  ========================================== */

  return (
    <section
      className="banner-slider"
      aria-label="SNM Motoverse featured banners"
      aria-roledescription="carousel"
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover)").matches) {
          setIsHovered(true);
        }
      }}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      {/* BANNER VIEWPORT */}

      <div
        className="banner-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        <div
          className="banner-track"
          style={{
            transform: `translateX(-${currentSlide * 100}%)`,
          }}
        >
          {banners.map((banner, index) => (
            <div
              className="banner-slide"
              key={banner.image}
              aria-hidden={currentSlide !== index}
            >
              {(() => {
                // "/page" links use the router, "#section" links stay normal anchors
                const Tag = banner.link.startsWith("/") ? Link : "a";
                const target = banner.link.startsWith("/")
                  ? { to: banner.link }
                  : { href: banner.link };
                return (
                  <Tag
                    {...target}
                    className="banner-link"
                    aria-label={banner.alt}
                    tabIndex={currentSlide === index ? 0 : -1}
                    onClick={handleBannerClick}
                  >
                    <img
                      src={banner.image}
                      className="no-zoom"
                      alt={banner.alt}
                      draggable={false}
                      decoding="async"
                      fetchPriority={index === 0 ? "high" : "auto"}
                    />
                  </Tag>
                );
              })()}
            </div>
          ))}
        </div>

        {/* PREVIOUS ARROW */}

        <button
          type="button"
          className="banner-arrow banner-arrow-left"
          onClick={previousSlide}
          aria-label="Previous banner"
        >
          ❮
        </button>

        {/* NEXT ARROW */}

        <button
          type="button"
          className="banner-arrow banner-arrow-right"
          onClick={nextSlide}
          aria-label="Next banner"
        >
          ❯
        </button>
      </div>

      {/* NAVIGATION CONTROLS */}

      <div className="banner-controls">

        <div className="banner-dots">
          {banners.map((_, index) => (
            <button
              type="button"
              key={index}
              className={
                currentSlide === index
                  ? "banner-dot active"
                  : "banner-dot"
              }
              onClick={() => goToSlide(index)}
              aria-label={`Go to banner ${index + 1}`}
              aria-current={
                currentSlide === index ? "true" : undefined
              }
            />
          ))}
        </div>

        {/* AUTOPLAY CONTROL */}

        <button
          type="button"
          className="banner-pause"
          onClick={() => setIsPaused((previous) => !previous)}
          aria-label={
            isPaused
              ? "Resume automatic slideshow"
              : "Pause automatic slideshow"
          }
        >
          {isPaused ? "▶" : "Ⅱ"}
        </button>

      </div>
    </section>
  );
}

export default Banner;
