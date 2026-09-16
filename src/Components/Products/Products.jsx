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
// IMPORT LS2 HELMET IMAGES
// =========================================================

import StreamBY2 from "../../assets/LS2-Helmets/StreamBY2.jpg";
import PioneerYellow2 from "../../assets/LS2-Helmets/PioneerYellow2.jpg";
import StormSilver2 from "../../assets/LS2-Helmets/StormSilver2.jpg";
import StormBlack2 from "../../assets/LS2-Helmets/StormBlack2.jpg";
import StormGreen2 from "../../assets/LS2-Helmets/StormGreen2.jpg";
import VectorWhite2 from "../../assets/LS2-Helmets/VectorWhite2.jpg";
import Godzilla3 from "../../assets/LS2-Helmets/Godzilla3.jpg";
import AdvantX2 from "../../assets/LS2-Helmets/AdvantX2.jpg";

function Products() {
  // =========================================================
  // SHOP BY CATEGORY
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
      link: "#boots",
    },
    {
      name: "ACCESSORIES",
      subtitle: "Bags & Guards",
      image: Acc,
      link: "#accessories",
    },
  ];

  // =========================================================
  // LS2 PRODUCTS
  // =========================================================

  const ls2Products = [
    {
      id: "stream-ii",
      name: "LS2 STREAM II",
      color: "BLACK / YELLOW",
      price: "₹7,300",
      image: StreamBY2,
      available: true,
      link: "/ls2/stream-ii",
    },
    {
      id: "pioneer-ii",
      name: "LS2 MX436 PIONEER II",
      color: "RANGIH-V1S YELLOW",
      price: "₹9,850",
      image: PioneerYellow2,
      available: true,
      link: "/ls2/pioneer-ii",
    },
    {
      id: "storm-ii-silver",
      name: "LS2 FF800 STORM II",
      color: "SPRINTER M SILVER",
      price: "₹11,300",
      image: StormSilver2,
      available: true,
      link: "/ls2/storm-ii-silver",
    },
    {
      id: "storm-ii-black",
      name: "LS2 FF800 STORM II",
      color: "SOLID GLOSS BLACK",
      price: "₹11,300",
      image: StormBlack2,
      available: true,
      link: "/ls2/storm-ii-black",
    },
    {
      id: "vector-ii",
      name: "LS2 FF811 VECTOR II",
      color: "WHITE FLUO RED",
      price: "₹19,500",
      image: VectorWhite2,
      available: true,
      link: "/ls2/vector-ii",
    },
    {
      id: "storm-ii-green",
      name: "LS2 FF800 STORM II",
      color: "BLUE / HI-VIZ YELLOW",
      price: "₹19,500",
      image: StormGreen2,
      available: false,
      link: "/ls2/storm-ii-green",
    },
    {
      id: "godzilla-evo",
      name: "LS2 GODZILLA EVO",
      color: "RED",
      price: "₹10,500",
      image: Godzilla3,
      available: true,
      link: "/ls2/godzilla-evo",
    },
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

  return (
    <section className="products-page" id="products">
      {/* =========================================================
          SHOP BY CATEGORY
      ========================================================= */}

      <section className="product-categories">
        <div className="products-heading">
          <span className="heading-line"></span>

          <div className="heading-content">
            <h2>SHOP BY CATEGORY</h2>
            <p className="products-description">
              Everything you need for your next ride
            </p>
          </div>

          <span className="heading-line"></span>
        </div>

        <div className="product-category-container">
          {categories.map((category) =>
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
                  <h3>{category.name}</h3>
                  <p>{category.subtitle}</p>
                  <span className="shop-now">SHOP NOW →</span>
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
                  <h3>{category.name}</h3>
                  <p>{category.subtitle}</p>
                  <span className="shop-now">SHOP NOW →</span>
                </div>
              </a>
            )
          )}
        </div>
      </section>

      {/* =====================================================
          DAINESE + AGV BRAND SHOWCASE
      ===================================================== */}

      <section className="brand-showcase">
        <div className="brand-showcase-container">
          {/* DAINESE */}
          <a href="#dainese" className="brand-banner">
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
                <h2>DAINESE</h2>
                <p>Explore Dainese Products</p>
                <span className="brand-button">
                  EXPLORE MORE →
                </span>
              </div>
            </div>
          </a>

          {/* AGV */}
          <Link to="/agv" className="brand-banner">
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
                <h2>AGV</h2>
                <p>Explore AGV Helmet Collection</p>
                <span className="brand-button">
                  VIEW HELMETS →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* =====================================================
          LS2 HELMET COLLECTION
      ===================================================== */}

      <section className="ls2-section" id="ls2-helmets">
        <div className="ls2-heading">
          <span className="ls2-heading-line"></span>

          <div className="ls2-heading-content">
            <span className="ls2-small-title">
              LS2 HELMETS
            </span>
            <h2>LS2 HELMET COLLECTION</h2>
            <p>
              Premium protection. Racing performance.
              Everyday comfort.
            </p>
          </div>

          <span className="ls2-heading-line"></span>
        </div>

        <div className="ls2-product-grid">
          {ls2Products.map((product) => (
            <article
              className={`ls2-product-card ${
                !product.available ? "sold-out" : ""
              }`}
              key={product.id}
            >
              <div className="ls2-product-image">
                <img
                  src={product.image}
                  alt={`${product.name} ${product.color}`}
                  loading="lazy"
                />

                {!product.available && (
                  <span className="sold-out-badge">
                    SOLD OUT
                  </span>
                )}

                <Link
                  to={product.link}
                  className="ls2-image-overlay"
                >
                  <span>QUICK VIEW</span>
                </Link>
              </div>

              <div className="ls2-product-details">
                <span className="ls2-brand">
                  LS2 HELMETS
                </span>

                <h3>{product.name}</h3>

                <p className="ls2-color">{product.color}</p>

                <div className="ls2-product-bottom">
                  <strong>{product.price}</strong>

                  {product.available ? (
                    <Link
                      to={product.link}
                      className="ls2-view-button"
                    >
                      VIEW →
                    </Link>
                  ) : (
                    <Link
                      to={product.link}
                      className="ls2-unavailable"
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