import "./Products.css";
import { Link } from "react-router-dom";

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

import dainese2 from "../../assets/dainese2.png";
import agv1 from "../../assets/agv1.png";

// =========================================================
// BRAND LOGOS
//
// Using import.meta.glob means you DO NOT need to worry
// whether the files are .png, .jpg, .jpeg, etc.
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

];


// =========================================================
// PRODUCTS COMPONENT
// =========================================================

function Products() {

  // =======================================================
  // SHOP BY CATEGORY
  // =======================================================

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
      link: "#boots",
    },

    {
      name: "ACCESSORIES",
      subtitle: "Bags & Guards",
      image: Acc,
      link: "#accessories",
    },

  ];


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
                    loading="lazy"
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
                    SHOP NOW →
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
                    loading="lazy"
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
                    SHOP NOW →
                  </span>

                </div>

              </a>

            )

          ))}

        </div>

      </section>


      {/* =====================================================
          ANIMATED BRAND SHOWCASE
      ===================================================== */}

      <section className="brand-marquee-section">

        <div className="brand-marquee-heading">

          <span className="marquee-line"></span>


          <div>

            <span className="brand-small-title">
              TRUSTED BRANDS
            </span>

            <h2>
              SHOP YOUR FAVOURITE BRANDS
            </h2>

          </div>


          <span className="marquee-line"></span>

        </div>


        <div className="brand-marquee-wrapper">

          <div className="brand-marquee-track">


            {/* =================================================
                FIRST SET
            ================================================= */}

            {brandPhotos.map(
              (brand, index) => (

                <div
                  className="moving-brand-card"
                  key={`brand-first-${index}`}
                >

                  {brand.image && (

                    <img
                      src={brand.image}
                      alt={brand.name}
                      loading="lazy"
                    />

                  )}

                  <div className="moving-brand-overlay">

                    <span>
                      {brand.name}
                    </span>

                    <b>
                      EXPLORE →
                    </b>

                  </div>

                </div>

              )
            )}


            {/* =================================================
                DUPLICATE SET
                Creates the seamless infinite animation.
            ================================================= */}

            {brandPhotos.map(
              (brand, index) => (

                <div
                  className="moving-brand-card"
                  key={`brand-second-${index}`}
                >

                  {brand.image && (

                    <img
                      src={brand.image}
                      alt={brand.name}
                      loading="lazy"
                    />

                  )}

                  <div className="moving-brand-overlay">

                    <span>
                      {brand.name}
                    </span>

                    <b>
                      EXPLORE →
                    </b>

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      </section>


      {/* =====================================================
          DAINESE + AGV BRAND SHOWCASE
      ===================================================== */}

      <section className="brand-showcase">

        <div className="brand-showcase-container">


          {/* =================================================
              DAINESE
          ================================================= */}

          <a
            href="#dainese"
            className="brand-banner"
          >

            <img
              src={dainese2}
              alt="Dainese Products"
              loading="lazy"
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
                  EXPLORE MORE →
                </span>

              </div>

            </div>

          </a>


          {/* =================================================
              AGV
          ================================================= */}

          <Link
            to="/agv"
            className="brand-banner"
          >

            <img
              src={agv1}
              alt="AGV Helmets"
              loading="lazy"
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
          FOOTER
      ===================================================== */}

      <footer className="products-footer">


        {/* ===================================================
            FOOTER MAIN
        =================================================== */}

        <div className="footer-main">


          {/* =================================================
              BRAND
          ================================================= */}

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

              <a
                href="#instagram"
                aria-label="Instagram"
              >
                ◎
              </a>

              <a
                href="#facebook"
                aria-label="Facebook"
              >
                f
              </a>

              <a
                href="#youtube"
                aria-label="YouTube"
              >
                ▶
              </a>

            </div>

          </div>


          {/* =================================================
              SHOP
          ================================================= */}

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


          {/* =================================================
              BRANDS
          ================================================= */}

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


          {/* =================================================
              HELP
          ================================================= */}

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


          {/* =================================================
              STORE
          ================================================= */}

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


        {/* =====================================================
            CONTACT STRIP
        ===================================================== */}

        <div className="footer-contact-strip">


          <div className="footer-contact-text">

            <span className="footer-contact-icon">
              ●
            </span>


            <div>

              <strong>
                GET RIDING GEAR UPDATES
              </strong>

              <small>
                New arrivals, offers & launches
              </small>

            </div>

          </div>


          <a
            href="https://wa.me/917003982332"
            className="footer-whatsapp"
          >
            CHAT WITH US →
          </a>

        </div>


        {/* =====================================================
            FOOTER BOTTOM
        ===================================================== */}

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