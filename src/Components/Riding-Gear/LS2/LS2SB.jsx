import { useState } from "react";
import "./LS2.css";

import Storm1 from "../../../assets/LS2-Helmets/StormBlack1.jpg";
import Storm2 from "../../../assets/LS2-Helmets/StormBlack2.jpg";
import Storm3 from "../../../assets/LS2-Helmets/StormBlack3.jpg";
import Storm4 from "../../../assets/LS2-Helmets/StormBlack4.jpg";

function LS2StormBlack() {

  const images = [
    Storm2,
    Storm1,
    Storm3,
    Storm4
  ];

  const [activeImage, setActiveImage] = useState(
    Storm2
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
            FF800 Storm II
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
                    alt={`Storm II black view ${index + 1}`}
                  />
                </button>

              ))}

            </div>


            <div className="ls2-main-image-box">

              <img
                className="ls2-main-image"
                src={activeImage}
                alt="LS2 FF800 Storm II Solid Gloss Black"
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
              LS2 FF800 STORM II
            </h1>

            <p className="ls2-product-color">
              SOLID GLOSS BLACK
            </p>

            <div className="ls2-product-price">
              ₹11,300
              <span>SNM MOTOVERSE</span>
            </div>

            <div className="ls2-info-divider"></div>


            <div className="ls2-quick-details">

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Shell Material
                </span>
                <span className="ls2-quick-value">
                  KPA
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Weight
                </span>
                <span className="ls2-quick-value">
                  1530 ± 50 g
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
                  Shape
                </span>
                <span className="ls2-quick-value">
                  Oval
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

              </div>

              <div className="ls2-stock-size">
                SNM STOCK SIZE: M / L
              </div>

            </div>


            <div className="ls2-information">

              <h2>
                About the Helmet
              </h2>

              <p>
                The Storm II is designed as a practical
                full-face touring helmet. Its KPA shell,
                multi-density EPS and aerodynamic touring
                profile are paired with a ventilation system
                designed for everyday and highway riding.
              </p>

            </div>


            <div className="ls2-feature-section">

              <div className="ls2-feature-heading">
                <span>DETAILS</span>
                <h2>
                  Built for everyday touring
                </h2>
              </div>


              <div className="ls2-feature-grid">

                <div className="ls2-feature">
                  <h3>
                    KPA Shell
                  </h3>
                  <p>
                    Kinetic Polymer Alloy shell designed to
                    balance resistance and weight.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Multi-Density EPS
                  </h3>
                  <p>
                    Multi-density impact-absorbing EPS forms
                    the protective inner structure.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Twin Visor
                  </h3>
                  <p>
                    Main anti-scratch visor with integrated
                    drop-down sun visor.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Washable Liner
                  </h3>
                  <p>
                    Removable, washable, breathable and
                    hypoallergenic comfort interior.
                  </p>
                </div>

              </div>

            </div>


            <div className="ls2-safety-note">
              <strong>Note:</strong>{" "}
              Always select the helmet according to your
              measured head circumference and the official
              size chart.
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

export default LS2StormBlack;