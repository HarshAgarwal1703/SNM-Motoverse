import { useState } from "react";
import "./LS2.css";

import Storm1 from "../../../assets/LS2-Helmets/StormGreen1.jpg";
import Storm2 from "../../../assets/LS2-Helmets/StormGreen2.jpg";
import Storm3 from "../../../assets/LS2-Helmets/StormGreen3.jpg";
import Storm4 from "../../../assets/LS2-Helmets/StormGreen4.jpg";

function LS2StormGreen() {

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
                    alt={`Storm II green view ${index + 1}`}
                  />
                </button>

              ))}

            </div>


            <div className="ls2-main-image-box">

              <img
                className="ls2-main-image"
                src={activeImage}
                alt="LS2 FF800 Storm II Blue Hi Viz Yellow"
              />

              <span className="ls2-zoom-label">
                MOVE OVER IMAGE TO ZOOM
              </span>

            </div>

          </div>


          <div className="ls2-product-info">

            <span className="ls2-status sold-out">
              SOLD OUT
            </span>

            <span className="ls2-product-brand">
              LS2 HELMETS
            </span>

            <h1 className="ls2-product-title">
              LS2 FF800 STORM II
            </h1>

            <p className="ls2-product-color">
              BLUE / HI-VIZ YELLOW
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
                  Status
                </span>
                <span className="ls2-quick-value">
                  Currently Sold Out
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
                SNM INVENTORY SIZE: L
              </div>

            </div>


            <div className="ls2-information">

              <h2>
                About the Helmet
              </h2>

              <p>
                This Storm II graphic uses the same Storm II
                touring platform, combining a KPA shell with
                multi-density EPS, touring ventilation,
                integrated sun visor and Pinlock-compatible
                visor system.
              </p>

            </div>


            <div className="ls2-feature-section">

              <div className="ls2-feature-heading">
                <span>DETAILS</span>
                <h2>
                  Storm II platform
                </h2>
              </div>


              <div className="ls2-feature-grid">

                <div className="ls2-feature">
                  <h3>
                    KPA Shell
                  </h3>
                  <p>
                    KPA construction designed to balance
                    weight and protection.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Touring Ventilation
                  </h3>
                  <p>
                    Top and chin ventilation with exhaust
                    ports and channelled EPS.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Sun Visor
                  </h3>
                  <p>
                    Integrated drop-down sun visor for
                    changing riding conditions.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Washable Interior
                  </h3>
                  <p>
                    Removable, washable, breathable and
                    hypoallergenic comfort liner.
                  </p>
                </div>

              </div>

            </div>


            <div className="ls2-safety-note">
              <strong>Current status:</strong>{" "}
              This colourway is marked SOLD OUT in your
              SNM Motoverse inventory.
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

export default LS2StormGreen;