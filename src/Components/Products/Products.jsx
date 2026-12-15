import "./Products.css";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

// =========================================================
// PRODUCT CATEGORY IMAGES
// =========================================================

import helmetImage from "../../assets/helmet1.png";
import jacketImage from "../../assets/jacket1.png";
import pantsImage from "../../assets/pant1.png";
import glovesImage from "../../assets/gloves1.png";
import bootsImage from "../../assets/boots1.png";
import Acc from "../../assets/Accessories.png";

// =========================================================
// BRAND BANNER IMAGES
// =========================================================

import dainese2 from "../../assets/Dainese2.png";
import agv1 from "../../assets/agv1.png";

// =========================================================
// BRAND LOGOS
// =========================================================

const brandFiles = import.meta.glob(
  "../../assets/brands/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// =========================================================
// GET BRAND IMAGE
// =========================================================

const getBrandImage = (brandName) => {
  const entry = Object.entries(brandFiles).find(
    ([path]) => {
      const fileName = path
        .split("/")
        .pop()
        .split(".")[0];

      return (
        fileName.toLowerCase() ===
        brandName.toLowerCase()
      );
    }
  );

  return entry ? entry[1] : "";
};

// =========================================================
// BRAND LOGOS
// =========================================================

const brandPhotos = [
  {
    name: "AGV",
    image: getBrandImage("agv"),
  },

  {
    name: "BBG",
    image: getBrandImage("BBG"),
  },

  {
    name: "DAINESE",
    image: getBrandImage("Dainese-3"),
  },

  {
    name: "DSG",
    image: getBrandImage("DSG"),
  },

  {
    name: "LS2",
    image: getBrandImage("LS2"),
  },

  {
    name: "MT HELMETS",
    image: getBrandImage("MT"),
  },

  {
    name: "NHK",
    image: getBrandImage("NHK"),
  },

  {
    name: "RAIDA",
    image: getBrandImage("Raida"),
  },

  {
    name: "REISE",
    image: getBrandImage("reise"),
  },

  {
    name: "RYNOX",
    image: getBrandImage("Rynox"),
  },

  {
    name: "VALETERRA",
    image: getBrandImage("Valterra"),
  },
];

// =========================================================
// CATEGORY DATA
// =========================================================

const categories = [
  {
    name: "HELMETS",
    subtitle: "Full Face & More",
    image: helmetImage,
    link: "/Helmets",
  },

  {
    name: "JACKETS",
    subtitle: "Riding Jackets",
    image: jacketImage,
    link: "#jackets",
  },

  {
    name: "PANTS",
    subtitle: "Riding Pants",
    image: pantsImage,
    link: "/pants",
  },

  {
    name: "GLOVES",
    subtitle: "Riding Gloves",
    image: glovesImage,
    link: "#gloves",
  },

  {
    name: "BOOTS",
    subtitle: "Riding Boots",
    image: bootsImage,
    link: "/boots",
  },

  {
    name: "ACCESSORIES",
    subtitle: "Bags & Guards",
    image: Acc,
    link: "#accessories",
  },
];

// =========================================================
// FEATURED PRODUCTS
// =========================================================

const featuredProducts = [
  {
    badge: "BEST SELLER",
    name: "AGV K6 S",
    type: "Gloss Black",
    image: helmetImage,
    price: "₹29,500",
    rating: "★★★★★",
    reviews: "(24)",
  },

  {
    badge: "",
    name: "Dainese Air Frame 3",
    type: "Riding Jacket",
    image: jacketImage,
    price: "₹32,900",
    rating: "★★★★★",
    reviews: "(18)",
  },

  {
    badge: "",
    name: "Rynox Storm EVO",
    type: "Riding Gloves",
    image: glovesImage,
    price: "₹8,950",
    rating: "★★★★★",
    reviews: "(32)",
  },

  {
    badge: "",
    name: "Solace S30",
    type: "Riding Boots",
    image: bootsImage,
    price: "₹13,500",
    rating: "★★★★★",
    reviews: "(16)",
  },
];

// =========================================================
// NEW ARRIVALS
// =========================================================

const newArrivals = [
  {
    badge: "NEW",
    name: "LS2 Stream II",
    type: "Helmet",
    image: helmetImage,
    price: "₹7,300",
  },

  {
    badge: "NEW",
    name: "Rynox Stealth Evo",
    type: "Riding Jacket",
    image: jacketImage,
    price: "₹9,650",
  },

  {
    badge: "",
    name: "Dainese Drake 2",
    type: "Riding Pants",
    image: pantsImage,
    price: "₹28,500",
  },

  {
    badge: "NEW",
    name: "Axor Apex",
    type: "Full Face Helmet",
    image: helmetImage,
    price: "₹6,950",
  },
];

// =========================================================
// RIDERS' FAVOURITES
// =========================================================

const favouriteProducts = [
  {
    badge: "BEST SELLER",
    name: "AGV Pista GP RR",
    type: "Racing Helmet",
    image: helmetImage,
    price: "₹1,25,000",
  },

  {
    badge: "BEST SELLER",
    name: "Dainese Super Speed",
    type: "Riding Jacket",
    image: jacketImage,
    price: "₹48,900",
  },

  {
    badge: "BEST RATED",
    name: "Rynox Air GT",
    type: "Riding Jacket",
    image: jacketImage,
    price: "₹12,950",
  },

  {
    badge: "BEST SELLER",
    name: "LS2 Advant X",
    type: "Modular Helmet",
    image: helmetImage,
    price: "₹41,000",
  },
];

// =========================================================
// GOOGLE REVIEWS
// =========================================================

const reviews = [
  {
    name: "Rahul M.",
    location: "Kolkata",
    rating: "★★★★★",
    text:
      "Great collection and genuine products. The helmet arrived perfectly packed and the staff was very helpful.",
  },

  {
    name: "Arjun S.",
    location: "Kolkata",
    rating: "★★★★★",
    text:
      "Very helpful staff and authentic gear. Highly recommended for riders looking for premium riding equipment.",
  },

  {
    name: "Priya K.",
    location: "Kolkata",
    rating: "★★★★★",
    text:
      "Amazing variety of helmets and jackets. Best riding store in Kolkata with great service.",
  },
];

// =========================================================
// GALLERY
// =========================================================

const galleryImages = [
  helmetImage,
  jacketImage,
  pantsImage,
  glovesImage,
  bootsImage,
  Acc,
  dainese2,
  agv1,
];

// =========================================================
// PRODUCTS COMPONENT
// =========================================================

function BrandMarquee() {
  const track = useRef(null);
  const offset = useRef(0);
  const gesture = useRef(null);
  const resumeAt = useRef(0);
  const [paused, setPaused] = useState(false);

  const paint = () => {
    const el = track.current;
    if (!el) return;
    const period = el.children[brandPhotos.length]?.offsetLeft - el.children[0]?.offsetLeft;
    if (!(period > 0)) return;
    offset.current = ((offset.current % period) + period) % period;
    el.style.transform = `translate3d(${-offset.current}px, 0, 0)`;
  };

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame, last = 0;
    const tick = (now) => {
      const dt = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (!paused && !motion.matches && !gesture.current && now >= resumeAt.current) {
        offset.current += dt * 0.06;
        paint();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const resize = new ResizeObserver(paint);
    if (track.current) resize.observe(track.current);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); };
  }, [paused]);

  const finish = () => {
    gesture.current = null;
    resumeAt.current = performance.now() + 900;
  };

  return (
    <>
      <div className="brand-marquee-wrapper" tabIndex={0}
        role="region" aria-label="Brand logos. Swipe or use left and right arrow keys."
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          gesture.current = { id: e.pointerId, x: e.clientX };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const g = gesture.current;
          if (!g || g.id !== e.pointerId) return;
          offset.current += g.x - e.clientX;
          g.x = e.clientX;
          paint();
        }}
        onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          e.preventDefault();
          offset.current += e.key === 'ArrowRight' ? 160 : -160;
          paint();
          resumeAt.current = performance.now() + 900;
        }}>
        <div className="brand-marquee-track" ref={track}>
          {Array.from({ length: 4 }, () => brandPhotos).flat().map((brand, index) => (
            <div className="moving-brand-card" key={index} aria-hidden={index >= brandPhotos.length}>
              {brand.image && <img src={brand.image} alt={brand.name} draggable={false} />}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="brand-motion-toggle" onClick={() => setPaused(p => !p)}>
        {paused ? 'Resume logos' : 'Pause logos'}
      </button>
    </>
  );
}

function Products() {
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (event) => {
    event.preventDefault();

    const cleanEmail = subscriberEmail.trim();

    if (!cleanEmail) {
      setNewsletterStatus("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);
    setNewsletterStatus("");

    try {
      const formData = new URLSearchParams();
      formData.append("email", cleanEmail);

      await fetch(
        "https://script.google.com/macros/s/AKfycbxa309ntjJOW35CNsfSd2lTBve6l1v-df954xGoYmF0EyfV1GGcoYhiIDi-_XN3EtW6/exec",
        {
          method: "POST",
          mode: "no-cors",
          body: formData,
        }
      );

      // With no-cors, the browser cannot read Google's response.
      // This confirms the request was sent, not that the row was verified.
      setNewsletterStatus("Thanks for joining SNM MotoVerse!");
      setSubscriberEmail("");
    } catch (error) {
      console.error("Newsletter signup error:", error);
      setNewsletterStatus("Unable to submit right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="products-page"
      id="products"
    >

      {/* =====================================================
          SHOP BY CATEGORY
      ===================================================== */}

      <section className="product-categories">

        <div className="products-heading">

          <span className="heading-line"></span>

          <div className="heading-content">

            <h2>
              SHOP BY CATEGORY
            </h2>

            <p className="products-description">
              Everything you need for your next ride
            </p>

          </div>

          <span className="heading-line"></span>

        </div>


        <div className="product-category-container">

          {categories.map((category) => (

            category.link.startsWith("/") ? (

              <Link
                to={category.link}
                className="product-category"
                key={category.name}
              >

                <div className="product-image">

                  <img
                    src={category.image}
                    alt={category.name}
                  />

                </div>


                <div className="product-info">

                  <h3>
                    {category.name}
                  </h3>

                  <p>
                    {category.subtitle}
                  </p>

                  <span className="shop-now">
                    EXPLORE →
                  </span>

                </div>

              </Link>

            ) : (

              <a
                href={category.link}
                className="product-category"
                key={category.name}
              >

                <div className="product-image">

                  <img
                    src={category.image}
                    alt={category.name}
                  />

                </div>


                <div className="product-info">

                  <h3>
                    {category.name}
                  </h3>

                  <p>
                    {category.subtitle}
                  </p>

                  <span className="shop-now">
                    EXPLORE →
                  </span>

                </div>

              </a>

            )

          ))}

        </div>

      </section>


      {/* =====================================================
          FEATURED RIDING GEAR
      ===================================================== */}

      <section className="featured-section">

        <div className="section-heading-row">

          <div className="section-heading-center">

            <span className="section-kicker">
              GEAR BUILT FOR THE ROAD
            </span>

            <h2>
              FEATURED RIDING GEAR
            </h2>

            <p>
              Protection without compromising style.
            </p>

          </div>


          <Link
            to="/products"
            className="view-all-button"
          >
            VIEW ALL PRODUCTS →
          </Link>

        </div>


        <div className="featured-products-grid">

          {featuredProducts.map(
            (product, index) => (

              <div
                className="featured-product-card"
                key={index}
              >

                {product.badge && (
                  <span className="product-badge">
                    {product.badge}
                  </span>
                )}


                <button
                  className="wishlist-button"
                  aria-label="Add to wishlist"
                >
                  ♡
                </button>


                <div className="featured-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                </div>


                <div className="featured-product-info">

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    {product.type}
                  </p>


                  <div className="rating-row">

                    <span>
                      {product.rating}
                    </span>

                    <small>
                      {product.reviews}
                    </small>

                  </div>


                  <div className="product-bottom-row">

                    <strong>
                      {product.price}
                    </strong>

                    <button>
                      VIEW PRODUCT →
                    </button>

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* =====================================================
          SHOP BY BRAND
      ===================================================== */}

      <section className="brand-marquee-section">

        <div className="brand-marquee-heading">

          <span className="marquee-line"></span>

          <div>

            <span className="brand-small-title">
              PREMIUM BRANDS
            </span>

            <h2>
              SHOP BY BRAND
            </h2>

          </div>

          <span className="marquee-line"></span>

        </div>


        <BrandMarquee />

      </section>


      {/* =====================================================
          DAINESE + AGV
      ===================================================== */}

      <section className="brand-showcase">

        <div className="brand-showcase-container">

          <a
            href="#dainese"
            className="brand-banner"
          >

            <img
              src={dainese2}
              alt="Dainese"
            />


            <div className="brand-banner-overlay">

              <div className="brand-content">

                <span className="brand-label">
                  PREMIUM RIDING GEAR
                </span>

                <h2>
                  DAINESE
                </h2>

                <p>
                  Explore Dainese Products
                </p>

                <span className="brand-button">
                  EXPLORE COLLECTION →
                </span>

              </div>

            </div>

          </a>


          <Link
            to="/agv"
            className="brand-banner"
          >

            <img
              src={agv1}
              alt="AGV Helmets"
            />


            <div className="brand-banner-overlay">

              <div className="brand-content">

                <span className="brand-label">
                  RACING & PERFORMANCE
                </span>

                <h2>
                  AGV
                </h2>

                <p>
                  Explore AGV Helmet Collection
                </p>

                <span className="brand-button">
                  VIEW HELMETS →
                </span>

              </div>

            </div>

          </Link>

        </div>

      </section>


      {/* =====================================================
          WHY RIDERS CHOOSE SNM
      ===================================================== */}

      <section className="why-snm-section">

        <div className="products-heading">

          <span className="heading-line"></span>

          <div className="heading-content">

            <h2>
              WHY RIDERS CHOOSE SNM MOTOVERSE
            </h2>

            <p className="products-description">
              Everything you need for a confident ride
            </p>

          </div>

          <span className="heading-line"></span>

        </div>


        <div className="why-snm-grid">

          <div className="why-card">

            <div className="why-icon">
              ✓
            </div>

            <div>

              <h3>
                AUTHENTIC PRODUCTS
              </h3>

              <p>
                100% genuine riding gear
              </p>

            </div>

          </div>


          <div className="why-card">

            <div className="why-icon">
              ◇
            </div>

            <div>

              <h3>
                TRUSTED BRANDS
              </h3>

              <p>
                Premium riding brands
              </p>

            </div>

          </div>


          <div className="why-card">

            <div className="why-icon">
              🚚
            </div>

            <div>

              <h3>
                FAST DELIVERY
              </h3>

              <p>
                Get your gear quickly
              </p>

            </div>

          </div>


          <div className="why-card">

            <div className="why-icon">
              ♟
            </div>

            <div>

              <h3>
                EXPERT ADVICE
              </h3>

              <p>
                Guidance from fellow riders
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          NEW ARRIVALS
      ===================================================== */}

      <section className="product-list-section">

        <div className="product-list-heading">

          <div>

            <span className="list-kicker">
              JUST LANDED
            </span>

            <h2>
              NEW ARRIVALS
            </h2>

          </div>


          <Link
            to="/products"
            className="small-view-all"
          >
            VIEW ALL →
          </Link>

        </div>


        <div className="small-products-grid">

          {newArrivals.map(
            (product, index) => (

              <div
                className="small-product-card"
                key={index}
              >

                {product.badge && (

                  <span className="small-product-badge">
                    {product.badge}
                  </span>

                )}


                <button
                  className="small-heart"
                  aria-label="Add to wishlist"
                >
                  ♡
                </button>


                <div className="small-product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                </div>


                <div className="small-product-info">

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    {product.type}
                  </p>

                  <strong>
                    {product.price}
                  </strong>

                  <button className="small-view-product">
                    VIEW PRODUCT →
                  </button>

                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* =====================================================
          RIDERS' FAVOURITES
      ===================================================== */}

      <section className="product-list-section favourites-section">

        <div className="product-list-heading">

          <div>

            <span className="list-kicker">
              MOST LOVED BY RIDERS
            </span>

            <h2>
              RIDERS' FAVOURITES
            </h2>

          </div>


          <Link
            to="/products"
            className="small-view-all"
          >
            VIEW ALL →
          </Link>

        </div>


        <div className="small-products-grid">

          {favouriteProducts.map(
            (product, index) => (

              <div
                className="small-product-card"
                key={index}
              >

                <span className="small-product-badge">
                  {product.badge}
                </span>


                <button
                  className="small-heart"
                  aria-label="Add to wishlist"
                >
                  ♡
                </button>


                <div className="small-product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                </div>


                <div className="small-product-info">

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    {product.type}
                  </p>

                  <strong>
                    {product.price}
                  </strong>

                  <button className="small-view-product">
                    VIEW PRODUCT →
                  </button>

                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* =====================================================
          ROAD IS WAITING CTA
      ===================================================== */}

      <section className="road-cta">

        <div className="road-cta-overlay">

          <span>
            GEAR UP. START THE ENGINE.
          </span>

          <h2>
            THE ROAD IS WAITING.
          </h2>

          <p>
            Make every ride count.
          </p>

          <a
            href="#riding-gear"
            className="road-button"
          >
            SHOP RIDING GEAR →
          </a>

        </div>

      </section>


      {/* =====================================================
          GOOGLE REVIEWS
      ===================================================== */}

      <section className="reviews-section">

        <div className="products-heading">

          <span className="heading-line"></span>

          <div className="heading-content">

            <span className="google-kicker">
              GOOGLE REVIEWS
            </span>

            <h2>
              WHAT RIDERS SAY
            </h2>

            <p className="products-description">
              Real experiences from the SNM riding community
            </p>

          </div>

          <span className="heading-line"></span>

        </div>


        <div className="google-rating">

          <strong>
            5.0
          </strong>

          <span>
            ★★★★★
          </span>

          <small>
            Based on Google Reviews
          </small>

        </div>


        <div className="reviews-grid">

          {reviews.map(
            (review, index) => (

              <div
                className="review-card"
                key={index}
              >

                <div className="review-top">

                  <div className="review-avatar">
                    {review.name.charAt(0)}
                  </div>

                  <div>

                    <h3>
                      {review.name}
                    </h3>

                    <small>
                      {review.location}
                    </small>

                  </div>

                  <span className="google-symbol">
                    G
                  </span>

                </div>


                <div className="review-stars">
                  {review.rating}
                </div>


                <p>
                  "{review.text}"
                </p>


                <span className="review-date">
                  Verified Google Review
                </span>

              </div>

            )
          )}

        </div>


        <div className="review-button-container">

          <a
            href="https://www.google.com/search?sca_esv=42c786bd57fb3a9a&hl=en-IN&q=SNM+motoverse+Reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="google-review-button"
          >
            READ MORE REVIEWS →
          </a>

        </div>

      </section>


      {/* =====================================================
          RIDE WITH SNM PHOTO GALLERY
      ===================================================== */}

      <section className="ride-gallery-section">

        <div className="gallery-heading">

          <div>

            <span>
              FOLLOW THE RIDE
            </span>

            <h2>
              RIDE WITH SNM
            </h2>

          </div>


          <a
            href="#instagram"
            className="instagram-button"
          >
            FOLLOW US ON INSTAGRAM →
          </a>

        </div>


        <div className="ride-gallery">

          {galleryImages.map(
            (image, index) => (

              <div
                className="gallery-photo"
                key={index}
              >

                <img
                  src={image}
                  alt={`SNM Motoverse rider ${index + 1}`}
                />

                <div className="gallery-photo-overlay">
                  VIEW →
                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* =====================================================
          VISIT STORE + GOOGLE MAP
      ===================================================== */}

      <section className="visit-store-section">

        {/* ===================================================
            STORE INFORMATION
        =================================================== */}

        <div className="visit-store-content">

          <span className="visit-store-kicker">
            VISIT SNM MOTOVERSE
          </span>

          <h2>
            FIND US IN KOLKATA
          </h2>

          <p className="visit-store-description">
            Visit our store and explore premium motorcycle
            gear, helmets, jackets, pants, gloves and
            accessories in person.
          </p>


          {/* STORE ADDRESS */}

          <div className="store-detail">

            <div className="store-detail-icon">
              📍
            </div>

            <div>

              <strong>
                STORE ADDRESS
              </strong>

              <p>
                162/170, Lake Gardens
                <br />
                Kolkata, West Bengal
              </p>

            </div>

          </div>


          {/* PHONE */}

          <div className="store-detail">

            <div className="store-detail-icon">
              ☎
            </div>

            <div>

              <strong>
                CONTACT US
              </strong>

              <p>
                +91 70039 82332
              </p>

            </div>

          </div>


          {/* STORE BUTTONS */}

          <div className="store-buttons">

            <a
              href="https://www.google.com/maps/search/?api=1&query=SNM%20motoverse"
              target="_blank"
              rel="noopener noreferrer"
              className="store-button"
            >
              📍 GET DIRECTIONS →
            </a>


            <a
              href="tel:+917003982332"
              className="store-button secondary"
            >
              ☎ CALL US
            </a>

          </div>

        </div>


        {/* ===================================================
            GOOGLE MAP
        =================================================== */}

        <div className="store-map-wrapper">

          <div className="store-map-header">

            <div>

              <span>
                SNM MOTOVERSE
              </span>

              <h3>
                OUR LOCATION
              </h3>

            </div>

            <div className="map-location-dot">
              ●
            </div>

          </div>


          <div className="store-map">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.02288920527!2d88.3543244750756!3d22.503324379541148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02714aaa2e8a81%3A0x2c550a7adc57bdff!2sSNM%20motoverse!5e0!3m2!1sen!2sin!4v1790791865046!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="SNM Motoverse Location"
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          WHATSAPP STRIP
      ===================================================== */}

      <section className="whatsapp-strip">

        <div className="whatsapp-message">

          <div className="whatsapp-icon">
            W
          </div>

          <div>

            <strong>
              DON'T MISS THE NEXT RIDE
            </strong>

            <p>
              Get updates on new arrivals, launches and offers.
            </p>

          </div>

        </div>


        <form className="newsletter-box" onSubmit={handleNewsletterSubmit}>

          <input
            type="email"
            placeholder="Enter your email"
            aria-label="Enter your email"
            value={subscriberEmail}
            onChange={(event) => {
              setSubscriberEmail(event.target.value);
              setNewsletterStatus("");
            }}
            required
          />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "JOINING..." : "JOIN →"}
          </button>

          {newsletterStatus && (
            <p
              className="newsletter-status"
              role="status"
              aria-live="polite"
              style={{ width: "100%", margin: "8px 0 0" }}
            >
              {newsletterStatus}
            </p>
          )}

        </form>


        <div className="whatsapp-action">

          <div>

            <strong>
              GET RIDING GEAR UPDATES ON WHATSAPP
            </strong>

            <small>
              Chat with SNM Motoverse
            </small>

          </div>

          <a
            href="https://wa.me/917003982332"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
          >
            CHAT WITH US →
          </a>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="products-footer">

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand">

            <div className="footer-logo">

              SNM

              <span>
                MOTOVERSE
              </span>

            </div>


            <p className="footer-tagline">
              FROM A BIKER, FOR A BIKER.
            </p>


            <p className="footer-description">
              Premium motorcycle gear for riders
              who demand protection, performance
              and style.
            </p>


            <div className="footer-socials">

              <a href="#instagram">
                ◎
              </a>

              <a href="#facebook">
                f
              </a>

              <a href="#youtube">
                ▶
              </a>

            </div>

          </div>


          {/* SHOP */}

          <div className="footer-column">

            <h3>
              SHOP
            </h3>

            <Link to="/Helmets">
              Helmets
            </Link>

            <a href="#jackets">
              Jackets
            </a>

            <Link to="/pants">
              Pants
            </Link>

            <a href="#gloves">
              Gloves
            </a>

            <a href="#boots">
              Boots
            </a>

            <a href="#accessories">
              Accessories
            </a>

          </div>


          {/* BRANDS */}

          <div className="footer-column">

            <h3>
              BRANDS
            </h3>

            <Link to="/agv">
              AGV
            </Link>

            <a href="#dainese">
              Dainese
            </a>

            <a href="#rynox">
              Rynox
            </a>

            <a href="#solace">
              Solace
            </a>

            <a href="#ls2">
              LS2
            </a>

            <a href="#axor">
              Axor
            </a>

          </div>


          {/* HELP */}

          <div className="footer-column">

            <h3>
              HELP
            </h3>

            <a href="#contact">
              Contact Us
            </a>

            <a href="#faq">
              FAQs
            </a>

          </div>


          {/* STORE */}

          <div className="footer-column footer-store">

            <h3>
              STORE
            </h3>

            <p>

              <span className="footer-icon">
                ●
              </span>

              162/170, Lake Gardens
              <br />
              Kolkata, West Bengal

            </p>


            <p>

              <span className="footer-icon">
                ☎
              </span>

              +91 70039 82332

            </p>


            <p>

              <span className="footer-icon">
                ◷
              </span>

              Tue - Sat
              <br />
              10:00 AM - 8:00 PM

            </p>

          </div>

        </div>


        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <p>
            © 2026 SNM Motoverse. All Rights Reserved.
          </p>


          <div className="footer-bottom-links">

            <a href="#privacy">
              Privacy Policy
            </a>

            <span>
              |
            </span>

            <a href="#terms">
              Terms & Conditions
            </a>

          </div>

        </div>

      </footer>

    </section>
  );
}

export default Products;