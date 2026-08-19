import "./Products.css";

import { Link } from "react-router-dom";


// =========================================================
// IMPORT PRODUCT CATEGORY IMAGES
// =========================================================

import helmetImage from "../../assets/helmet1.png";
import jacketImage from "../../assets/jacket1.png";
import pantsImage from "../../assets/pant1.png";
import glovesImage from "../../assets/gloves1.png";
import bootsImage from "../../assets/boots1.png";
import Acc from "../../assets/Accessories.png";


// =========================================================
// IMPORT BRAND BANNER IMAGES
// =========================================================

import dainese2 from "../../assets/dainese2.png";
import agv1 from "../../assets/agv1.png";


// =========================================================
// IMPORT LS2 HELMET SIDE-PROFILE IMAGES
//
// All LS2 images are JPG files.
//
// Folder:
// src/assets/LS2-Helmets/
//
// =========================================================


// ---------------------------------------------------------
// LS2 STREAM II
// ---------------------------------------------------------

import StreamBY2 from "../../assets/LS2-Helmets/StreamBY2.jpg";


// ---------------------------------------------------------
// LS2 MX436 PIONEER II
// ---------------------------------------------------------

import PioneerYellow2 from "../../assets/LS2-Helmets/PioneerYellow2.jpg";


// ---------------------------------------------------------
// LS2 FF800 STORM II - SILVER
// ---------------------------------------------------------

import StormSilver2 from "../../assets/LS2-Helmets/StormSilver2.jpg";


// ---------------------------------------------------------
// LS2 FF800 STORM II - BLACK
// ---------------------------------------------------------

import StormBlack2 from "../../assets/LS2-Helmets/StormBlack2.jpg";


// ---------------------------------------------------------
// LS2 FF800 STORM II - GREEN
// ---------------------------------------------------------

import StormGreen2 from "../../assets/LS2-Helmets/StormGreen2.jpg";


// ---------------------------------------------------------
// LS2 FF811 VECTOR II
// ---------------------------------------------------------

import VectorWhite2 from "../../assets/LS2-Helmets/VectorWhite2.jpg";


// ---------------------------------------------------------
// LS2 GODZILLA EVO
// ---------------------------------------------------------

import Godzilla3 from "../../assets/LS2-Helmets/Godzilla3.jpg";


// ---------------------------------------------------------
// LS2 FF901 ADVANT X
// ---------------------------------------------------------

import AdvantX2 from "../../assets/LS2-Helmets/AdvantX2.jpg";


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
      link: "#ls2-helmets",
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
      link: "#pants",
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


  // =======================================================
  // LS2 HELMET PRODUCTS
  //
  // IMPORTANT:
  // The "link" values correspond to the React Router
  // routes for your individual JSX pages.
  // =======================================================

  const ls2Products = [

    // =====================================================
    // 1. LS2 STREAM II
    // Component: LS2BY.jsx
    // Route: /ls2/stream-ii
    // =====================================================

    {
      id: "stream-ii",

      name: "LS2 STREAM II",

      color: "BLACK / YELLOW",

      price: "₹7,300",

      image: StreamBY2,

      available: true,

      link: "/ls2/stream-ii",
    },


    // =====================================================
    // 2. LS2 MX436 PIONEER II
    // Component: LS2PY.jsx
    // Route: /ls2/pioneer-ii
    // =====================================================

    {
      id: "pioneer-ii",

      name: "LS2 MX436 PIONEER II",

      color: "RANGIH-V1S YELLOW",

      price: "₹9,850",

      image: PioneerYellow2,

      available: true,

      link: "/ls2/pioneer-ii",
    },


    // =====================================================
    // 3. LS2 FF800 STORM II - SILVER
    // Component: LS2SS.jsx
    // Route: /ls2/storm-ii-silver
    // =====================================================

    {
      id: "storm-ii-silver",

      name: "LS2 FF800 STORM II",

      color: "SPRINTER M SILVER",

      price: "₹11,300",

      image: StormSilver2,

      available: true,

      link: "/ls2/storm-ii-silver",
    },


    // =====================================================
    // 4. LS2 FF800 STORM II - BLACK
    // Component: LS2SB.jsx
    // Route: /ls2/storm-ii-black
    // =====================================================

    {
      id: "storm-ii-black",

      name: "LS2 FF800 STORM II",

      color: "SOLID GLOSS BLACK",

      price: "₹11,300",

      image: StormBlack2,

      available: true,

      link: "/ls2/storm-ii-black",
    },


    // =====================================================
    // 5. LS2 FF811 VECTOR II
    // Component: LS2VW.jsx
    // Route: /ls2/vector-ii
    // =====================================================

    {
      id: "vector-ii",

      name: "LS2 FF811 VECTOR II",

      color: "WHITE FLUO RED",

      price: "₹19,500",

      image: VectorWhite2,

      available: true,

      link: "/ls2/vector-ii",
    },


    // =====================================================
    // 6. LS2 FF800 STORM II - GREEN
    // Component: LS2SG.jsx
    // Route: /ls2/storm-ii-green
    // =====================================================

    {
      id: "storm-ii-green",

      name: "LS2 FF800 STORM II",

      color: "BLUE / HI-VIZ YELLOW",

      price: "₹19,500",

      image: StormGreen2,

      available: false,

      link: "/ls2/storm-ii-green",
    },


    // =====================================================
    // 7. LS2 GODZILLA EVO
    // Component: LS2Godzilla.jsx
    // Route: /ls2/godzilla-evo
    // =====================================================

    {
      id: "godzilla-evo",

      name: "LS2 GODZILLA EVO",

      color: "RED",

      price: "₹10,500",

      image: Godzilla3,

      available: true,

      link: "/ls2/godzilla-evo",
    },


    // =====================================================
    // 8. LS2 FF901 ADVANT X
    // Component: LS2Advant.jsx
    // Route: /ls2/advant-x
    // =====================================================

    {
      id: "advant-x",

      name: "LS2 FF901 ADVANT X",

      color: "CARBON BLACK",

      price: "₹41,000",

      image: AdvantX2,

      available: true,

      link: "/ls2/advant-x",
    },

  ];


  // =======================================================
  // PAGE
  // =======================================================

  return (

    <section
      className="products-page"
      id="products"
    >


      {/* =====================================================
          SHOP BY CATEGORY
      ===================================================== */}

      <section className="product-categories">


        {/* =================================================
            SECTION HEADING
        ================================================= */}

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


        {/* =================================================
            CATEGORY CARDS
        ================================================= */}

        <div className="product-category-container">


          {categories.map((category) => (

            <a
              href={category.link}
              className="product-category"
              key={category.name}
            >


              {/* PRODUCT IMAGE */}

              <div className="product-image">

                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />

              </div>


              {/* PRODUCT INFORMATION */}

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

          ))}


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

          <a
            href="#agv"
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
                  Explore AGV Helmet Library
                </p>


                <span className="brand-button">
                  VIEW HELMETS →
                </span>

              </div>


            </div>

          </a>


        </div>

      </section>



      {/* =====================================================
          LS2 HELMET COLLECTION
      ===================================================== */}

      <section
        className="ls2-section"
        id="ls2-helmets"
      >


        {/* =================================================
            LS2 HEADING
        ================================================= */}

        <div className="ls2-heading">


          <span className="ls2-heading-line"></span>


          <div className="ls2-heading-content">


            <span className="ls2-small-title">
              LS2 HELMETS
            </span>


            <h2>
              LS2 HELMET COLLECTION
            </h2>


            <p>
              Premium protection. Racing performance. Everyday comfort.
            </p>


          </div>


          <span className="ls2-heading-line"></span>


        </div>



        {/* =================================================
            LS2 PRODUCT GRID
        ================================================= */}

        <div className="ls2-product-grid">


          {ls2Products.map((product) => (


            <article
              className={`ls2-product-card ${
                !product.available
                  ? "sold-out"
                  : ""
              }`}
              key={product.id}
            >


              {/* =================================================
                  HELMET IMAGE
              ================================================= */}

              <div className="ls2-product-image">


                <img
                  src={product.image}
                  alt={`${product.name} ${product.color}`}
                  loading="lazy"
                />


                {/* =================================================
                    SOLD OUT BADGE
                ================================================= */}

                {!product.available && (

                  <span className="sold-out-badge">
                    SOLD OUT
                  </span>

                )}


                {/* =================================================
                    QUICK VIEW
                ================================================= */}

                <Link
                  to={product.link}
                  className="ls2-image-overlay"
                  aria-label={`View ${product.name}`}
                >

                  <span>
                    QUICK VIEW
                  </span>

                </Link>


              </div>



              {/* =================================================
                  PRODUCT DETAILS
              ================================================= */}

              <div className="ls2-product-details">


                {/* BRAND */}

                <span className="ls2-brand">
                  LS2 HELMETS
                </span>


                {/* PRODUCT NAME */}

                <h3>
                  {product.name}
                </h3>


                {/* COLOR */}

                <p className="ls2-color">
                  {product.color}
                </p>


                {/* =================================================
                    PRICE + VIEW
                ================================================= */}

                <div className="ls2-product-bottom">


                  {/* PRICE */}

                  <strong>
                    {product.price}
                  </strong>


                  {/* =================================================
                      PRODUCT LINK
                  ================================================= */}

                  {product.available ? (

                    <Link
                      to={product.link}
                      className="ls2-view-button"
                      aria-label={`View details of ${product.name}`}
                    >
                      VIEW →
                    </Link>

                  ) : (

                    <Link
                      to={product.link}
                      className="ls2-unavailable"
                      aria-label={`View details of ${product.name}`}
                    >
                      SOLD OUT
                    </Link>

                  )}


                </div>


              </div>


            </article>

          ))}


        </div>


      </section>


    </section>

  );
}


export default Products;