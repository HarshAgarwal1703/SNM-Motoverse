import { useState } from "react";
import "./LS2.css";

import Storm1 from "../../../assets/LS2-Helmets/StormSilver1.jpg";
import Storm2 from "../../../assets/LS2-Helmets/StormSilver2.jpg";
import Storm3 from "../../../assets/LS2-Helmets/StormSilver3.jpg";
import Storm4 from "../../../assets/LS2-Helmets/StormSilver4.jpg";

function LS2StormSilver() {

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
                    alt={`Storm II silver view ${index + 1}`}
                  />
                </button>

              ))}

            </div>


            <div className="ls2-main-image-box">

              <img
                className="ls2-main-image"
                src={activeImage}
                alt="LS2 FF800 Storm II Sprinter M Silver"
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
              SPRINTER M SILVER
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
                  Shells
                </span>
                <span className="ls2-quick-value">
                  3 Shell Sizes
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

                <span className="ls2-size">
                  M
                </span>

                <span className="ls2-size">
                  L
                </span>

                <span className="ls2-size stocked">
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
                SNM STOCK SIZE: XL
              </div>

            </div>


            <div className="ls2-information">

              <h2>
                About the Helmet
              </h2>

              <p>
                The FF800 Storm II is a touring-focused
                full-face helmet designed for city riding
                and highway use. The KPA shell balances
                weight and protection while the ventilation
                system is designed to maintain airflow
                during longer rides.
              </p>

            </div>


            <div className="ls2-feature-section">

              <div className="ls2-feature-heading">
                <span>DETAILS</span>
                <h2>
                  Touring-focused equipment
                </h2>
              </div>


              <div className="ls2-feature-grid">

                <div className="ls2-feature">
                  <h3>
                    Pinlock Ready
                  </h3>
                  <p>
                    Anti-scratch visor with Pinlock Max Vision
                    compatibility for improved anti-fog
                    performance.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Sun Visor
                  </h3>
                  <p>
                    Integrated drop-down sun visor for
                    changing light conditions.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Comfort Liner
                  </h3>
                  <p>
                    Breathable, hypoallergenic and washable
                    liner with laser-cut foam.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Airflow
                  </h3>
                  <p>
                    Chin and top ventilation combined with
                    exhaust vents and channelled EPS.
                  </p>
                </div>

              </div>

            </div>


            <div className="ls2-safety-note">
              <strong>Note:</strong>{" "}
              Specifications are based on LS2's published
              Storm II technical information.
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

export default LS2StormSilver;