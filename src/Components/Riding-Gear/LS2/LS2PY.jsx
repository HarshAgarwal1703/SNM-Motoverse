import { useState } from "react";
import "./LS2.css";

import Pioneer1 from "../../../assets/LS2-Helmets/PioneerYellow1.jpg";
import Pioneer2 from "../../../assets/LS2-Helmets/PioneerYellow2.jpg";
import Pioneer3 from "../../../assets/LS2-Helmets/PioneerYellow3.jpg";
import Pioneer4 from "../../../assets/LS2-Helmets/PioneerYellow4.jpg";

function LS2Pioneer() {

  const images = [
    Pioneer2,
    Pioneer1,
    Pioneer3,
    Pioneer4
  ];

  const [activeImage, setActiveImage] = useState(
    Pioneer2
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
            MX436 Pioneer II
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
                    alt={`Pioneer II view ${index + 1}`}
                  />
                </button>

              ))}

            </div>


            <div className="ls2-main-image-box">

              <img
                className="ls2-main-image"
                src={activeImage}
                alt="LS2 MX436 Pioneer II Ranghi H V1S Yellow"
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
              LS2 MX436 PIONEER II
            </h1>

            <p className="ls2-product-color">
              RANGHI-H V1S YELLOW
            </p>

            <div className="ls2-product-price">
              ₹9,850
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
                  1600 ± 50 g
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Homologation
                </span>
                <span className="ls2-quick-value">
                  ECE 22.06 + BIS ISI
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Helmet Type
                </span>
                <span className="ls2-quick-value">
                  Adventure / Dual Sport
                </span>
              </div>

            </div>


            <div className="ls2-size-section">

              <span className="ls2-section-label">
                Size
              </span>

              <div className="ls2-size-buttons">

                <span className="ls2-size">
                  XXS
                </span>

                <span className="ls2-size">
                  XS
                </span>

                <span className="ls2-size stocked">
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

              </div>

              <div className="ls2-stock-size">
                SNM STOCK: M / XL
              </div>

            </div>


            <div className="ls2-information">

              <h2>
                About the Helmet
              </h2>

              <p>
                The MX436 Pioneer II is a dual-sport
                helmet designed for riders who move between
                road and adventure riding. Its KPA shell,
                adjustable removable peak and wide visor
                give it a versatile adventure-oriented
                character.
              </p>

            </div>


            <div className="ls2-feature-section">

              <div className="ls2-feature-heading">
                <span>DETAILS</span>
                <h2>
                  Adventure-focused design
                </h2>
              </div>


              <div className="ls2-feature-grid">

                <div className="ls2-feature">
                  <h3>
                    Adjustable Peak
                  </h3>
                  <p>
                    The removable and adjustable peak gives
                    the helmet its dual-sport riding profile.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Twin Visor
                  </h3>
                  <p>
                    Wide main visor combined with an
                    integrated drop-down sun visor.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Interior
                  </h3>
                  <p>
                    Removable, washable, breathable and
                    hypoallergenic liner with laser-cut foam.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Ventilation
                  </h3>
                  <p>
                    Multiple top intakes, channelled EPS
                    and multiple exhaust ports.
                  </p>
                </div>

              </div>

            </div>


            <div className="ls2-safety-note">
              <strong>Note:</strong>{" "}
              Size availability shown above reflects the
              SNM inventory you supplied. Manufacturer size
              ranges may be broader.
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

export default LS2Pioneer;