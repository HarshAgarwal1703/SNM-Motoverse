import { useEffect, useState } from "react";
import "./Banner.css";

import banner1 from "../../assets/banner1.png";
import banner2 from "../../assets/banner2.png";
import banner3 from "../../assets/banner3.png";

function Banner() {

  const banners = [
    {
      image: banner1,
      link: "#products",
      alt: "SNM Motoverse Products"
    },

    {
      image: banner2,
      link: "#riding-gear",
      alt: "SNM Motoverse Riding Gear"
    },

    {
      image: banner3,
      link: "#accessories",
      alt: "SNM Motoverse Accessories"
    }
  ];


  const [currentSlide, setCurrentSlide] = useState(0);


  /* ==========================================
     NEXT SLIDE
  ========================================== */

  const nextSlide = () => {

    setCurrentSlide((previous) => {

      if (previous === banners.length - 1) {
        return 0;
      }

      return previous + 1;

    });

  };


  /* ==========================================
     PREVIOUS SLIDE
  ========================================== */

  const previousSlide = () => {

    setCurrentSlide((previous) => {

      if (previous === 0) {
        return banners.length - 1;
      }

      return previous - 1;

    });

  };


  /* ==========================================
     GO TO SLIDE
  ========================================== */

  const goToSlide = (index) => {

    setCurrentSlide(index);

  };


  /* ==========================================
     AUTO SLIDER
  ========================================== */

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrentSlide((previous) => {

        if (previous === banners.length - 1) {
          return 0;
        }

        return previous + 1;

      });

    }, 5000);


    return () => clearInterval(timer);

  }, []);


  return (

    <section className="banner-slider">

      {/* ======================================
          SLIDES
      ====================================== */}

      <div
        className="banner-track"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`
        }}
      >

        {banners.map((banner, index) => (

          <div
            className="banner-slide"
            key={index}
          >

            {/* CLICKABLE BANNER */}

            <a
              href={banner.link}
              className="banner-link"
              aria-label={banner.alt}
            >

              <img

                src={banner.image}
                className="no-zoom"
                alt={banner.alt}
              />

            </a>

          </div>

        ))}

      </div>


      {/* ======================================
          LEFT ARROW
      ====================================== */}

      <button
        type="button"
        className="banner-arrow banner-arrow-left"
        onClick={previousSlide}
        aria-label="Previous banner"
      >
        ❮
      </button>


      {/* ======================================
          RIGHT ARROW
      ====================================== */}

      <button
        type="button"
        className="banner-arrow banner-arrow-right"
        onClick={nextSlide}
        aria-label="Next banner"
      >
        ❯
      </button>


      {/* ======================================
          DOTS
      ====================================== */}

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
          />

        ))}

      </div>

    </section>

  );
}


export default Banner;