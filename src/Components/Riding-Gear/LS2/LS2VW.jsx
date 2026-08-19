import { useState } from "react";
import "./LS2.css";

import Vector1 from "../../../assets/LS2-Helmets/VectorWhite1.jpg";
import Vector2 from "../../../assets/LS2-Helmets/VectorWhite2.jpg";
import Vector3 from "../../../assets/LS2-Helmets/VectorWhite3.jpg";
import Vector4 from "../../../assets/LS2-Helmets/VectorWhite4.jpg";

function LS2Vector() {

  const images = [
    Vector2,
    Vector1,
    Vector3,
    Vector4
  ];

  const [activeImage, setActiveImage] = useState(
    Vector2
  );

  return (
    <main className="ls2-product-page">

      <div className="ls2-product-container">

        <div className="ls2-breadcrumb">
          <a href="#home">Home</a>
          <span className="ls2-breadcrumb-separator">/</span>
          <a href="#ls2-helmets">LS2 Helmets</a>
          <span className="ls2-breadcrumb-separator">/</span>
          <span className="ls2-breadcrumb-current">
            FF811 Vector II
          </span>
        </div>


        <section className="ls2-product-layout">

          <div className="ls2-gallery">

            <div className="ls2-thumbnails">

              {images.map((image, index) => (

                <button
                  type="button"
                  className={`ls2-thumbnail ${
                    activeImage === image
                      ? "active"
                      : ""
                  }`}
                  key={image}
                  onClick={() =>
                    setActiveImage(image)
                  }
                >
                  <img
                    src={image}
                    alt={`Vector II view ${index + 1}`}
                  />
                </button>

              ))}

            </div>


            <div className="ls2-main-image-box">

              <img
                className="ls2-main-image"
                src={activeImage}
                alt="LS2 FF811 Vector II White Fluo Red"
              />

              <span className="ls2-zoom-label">
                MOVE OVER IMAGE TO ZOOM
              </span>

            </div>

          </div>


          <div className="ls2-product-info">

            <span className="ls2-status available">
              AVAILABLE
            </span>

            <span className="ls2-product-brand">
              LS2 HELMETS
            </span>

            <h1 className="ls2-product-title">
              LS2 FF811 VECTOR II
            </h1>

            <p className="ls2-product-color">
              WHITE FLUO RED
            </p>

            <div className="ls2-product-price">
              ₹19,500
              <span>SNM MOTOVERSE</span>
            </div>

            <div className="ls2-info-divider"></div>


            <div className="ls2-quick-details">

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Shell Material
                </span>
                <span className="ls2-quick-value">
                  HPFC
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Weight
                </span>
                <span className="ls2-quick-value">
                  1500 ± 50 g
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Homologation
                </span>
                <span className="ls2-quick-value">
                  ECE 22.06
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Shells
                </span>
                <span className="ls2-quick-value">
                  6 Shell Sizes
                </span>
              </div>

            </div>


            <div className="ls2-size-section">

              <span className="ls2-section-label">
                Size
              </span>

              <div className="ls2-size-buttons">

                <span className="ls2-size">
                  M
                </span>

                <span className="ls2-size stocked">
                  L
                </span>

                <span className="ls2-size">
                  XL
                </span>

                <span className="ls2-size">
                  2XL
                </span>

                <span className="ls2-size">
                  3XL
                </span>

                <span className="ls2-size">
                  4XL
                </span>

              </div>

              <div className="ls2-stock-size">
                SNM STOCK SIZE: M / XL
              </div>

            </div>


            <div className="ls2-information">

              <h2>
                About the Helmet
              </h2>

              <p>
                The FF811 Vector II is a sport-touring
                full-face helmet designed for city and
                highway riding. Its HPFC shell is combined
                with dynamic flow-through ventilation and
                a wide visor system.
              </p>

            </div>


            <div className="ls2-feature-section">

              <div className="ls2-feature-heading">
                <span>DETAILS</span>
                <h2>
                  Sport-touring technology
                </h2>
              </div>


              <div className="ls2-feature-grid">

                <div className="ls2-feature">
                  <h3>
                    HPFC Shell
                  </h3>
                  <p>
                    High-performance fiberglass composite
                    construction focused on strength and
                    reduced weight.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Dynamic Ventilation
                  </h3>
                  <p>
                    Top and chin vents, exhaust ports and
                    channelled EPS support continuous airflow.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Comfort Interior
                  </h3>
                  <p>
                    Removable and washable breathable liner
                    with hypoallergenic materials and
                    laser-cut foam.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Visor System
                  </h3>
                  <p>
                    Wide anti-scratch visor, UV protection,
                    twin shield system and Pinlock-ready
                    configuration.
                  </p>
                </div>

              </div>

            </div>


            <div className="ls2-safety-note">
              <strong>Note:</strong>{" "}
              The SNM stock sizes shown here come from your
              supplied inventory; the manufacturer's complete
              size range can be broader.
            </div>

            <a
              href="#ls2-helmets"
              className="ls2-back-link"
            >
              ← BACK TO LS2 HELMETS
            </a>

          </div>

        </section>

      </div>

    </main>
  );
}

export default LS2Vector;