import { useState } from "react";
import "./LS2.css";

import Advant1 from "../../../assets/LS2-Helmets/AdvantX1.jpg";
import Advant2 from "../../../assets/LS2-Helmets/AdvantX2.jpg";
import Advant3 from "../../../assets/LS2-Helmets/AdvantX3.jpg";
import Advant4 from "../../../assets/LS2-Helmets/AdvantX4.jpg";

function LS2AdvantX() {

  const images = [
    Advant2,
    Advant1,
    Advant3,
    Advant4
  ];

  const [activeImage, setActiveImage] = useState(
    Advant2
  );

  return (
    <main className="ls2-product-page">

      <div className="ls2-product-container">

        <div className="ls2-breadcrumb">
          <a href="#home">Home</a>

          <span className="ls2-breadcrumb-separator">
            /
          </span>

          <a href="#ls2-helmets">
            LS2 Helmets
          </a>

          <span className="ls2-breadcrumb-separator">
            /
          </span>

          <span className="ls2-breadcrumb-current">
            FF901 Advant X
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
                    alt={`Advant X view ${index + 1}`}
                  />
                </button>

              ))}

            </div>


            <div className="ls2-main-image-box">

              <img
                className="ls2-main-image"
                src={activeImage}
                alt="LS2 FF901 Advant X Carbon Black"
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
              LS2 FF901 ADVANT X
            </h1>

            <p className="ls2-product-color">
              CARBON BLACK
            </p>

            <div className="ls2-product-price">
              ₹41,000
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
                  1600 ± 50 g
                </span>
              </div>


              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Homologation
                </span>

                <span className="ls2-quick-value">
                  ECE 22.06 + P/J
                </span>
              </div>


              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Helmet Type
                </span>

                <span className="ls2-quick-value">
                  Convertible Modular
                </span>
              </div>

            </div>


            <div className="ls2-size-section">

              <span className="ls2-section-label">
                Size
              </span>


              <div className="ls2-size-buttons">

                <span className="ls2-size">
                  XS
                </span>

                <span className="ls2-size">
                  S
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

              </div>


              <div className="ls2-stock-size">
                SNM STOCK SIZE: L
              </div>

            </div>


            <div className="ls2-information">

              <h2>
                About the Helmet
              </h2>

              <p>
                The FF901 Advant X is a convertible modular
                helmet built around a 180-degree rotating
                chin bar. The HPFC shell is designed to
                balance lightness and resistance while the
                helmet is equipped for both full-face and
                open riding configurations.
              </p>

            </div>


            <div className="ls2-feature-section">

              <div className="ls2-feature-heading">

                <span>
                  DETAILS
                </span>

                <h2>
                  Advanced modular design
                </h2>

              </div>


              <div className="ls2-feature-grid">

                <div className="ls2-feature">

                  <h3>
                    180° Chin Bar
                  </h3>

                  <p>
                    The rotating chin bar allows the helmet
                    to transition between riding configurations.
                  </p>

                </div>


                <div className="ls2-feature">

                  <h3>
                    HPFC Shell
                  </h3>

                  <p>
                    High-performance composite shell designed
                    for a balance of strength and weight.
                  </p>

                </div>


                <div className="ls2-feature">

                  <h3>
                    Twin Visor
                  </h3>

                  <p>
                    Wide scratch-resistant main visor,
                    internal sun visor and Pinlock Max Vision
                    compatibility.
                  </p>

                </div>


                <div className="ls2-feature">

                  <h3>
                    Comfort Liner
                  </h3>

                  <p>
                    X-Static silver liner fabric with
                    removable, washable, breathable and
                    hypoallergenic materials.
                  </p>

                </div>


                <div className="ls2-feature">

                  <h3>
                    Ventilation
                  </h3>

                  <p>
                    Chin and top vents, exhaust ports,
                    channelled EPS and breath deflector.
                  </p>

                </div>


                <div className="ls2-feature">

                  <h3>
                    Safety System
                  </h3>

                  <p>
                    Emergency release system, multi-density
                    EPS, reinforced chin strap and metal
                    micrometric buckle.
                  </p>

                </div>

              </div>

            </div>


            <div className="ls2-safety-note">

              <strong>
                Note:
              </strong>{" "}
              The FF901 Advant X is different from the
              Advant X Carbon. This SNM product is listed
              as the CARBON BLACK colourway in your inventory,
              while the technical specification above refers
              to the standard HPFC Advant X platform.
              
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

export default LS2AdvantX;