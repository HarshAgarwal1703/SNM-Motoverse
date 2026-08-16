import "./Products.css";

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


function Products() {

  // =======================================================
  // SHOP BY CATEGORY
  // =======================================================

  const categories = [

    {
      name: "HELMETS",
      subtitle: "Full Face & More",
      image: helmetImage,
      link: "#helmets",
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


  return (

    <section
      className="products-page"
      id="products"
    >

      {/* =====================================================
          SHOP BY CATEGORY
      ===================================================== */}

      <section className="product-categories">

        {/* SECTION HEADING */}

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
          DAINESE + AGV BRAND BANNERS
      ===================================================== */}

      <section className="brand-showcase">

        <div className="brand-showcase-container">


          {/* =================================================
              DAINESE BANNER
          ================================================= */}

          <a
            href="#dainese"
            className="brand-banner"
          >

            <img
              src={dainese2}
              alt="Dainese Products"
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
              AGV BANNER
          ================================================= */}

          <a
            href="#agv"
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

    </section>

  );
}


export default Products;