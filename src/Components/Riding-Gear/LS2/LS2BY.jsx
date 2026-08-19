import { useState } from "react";
import "./LS2.css";

import Stream1 from "../../../assets/LS2-Helmets/StreamBY1.jpg";
import Stream2 from "../../../assets/LS2-Helmets/StreamBY2.jpg";
import Stream3 from "../../../assets/LS2-Helmets/StreamBY3.jpg";
import Stream4 from "../../../assets/LS2-Helmets/StreamBY4.jpg";

function LS2Stream() {

  const images = [
    Stream2,
    Stream1,
    Stream3,
    Stream4
  ];

  const [activeImage, setActiveImage] = useState(
    Stream2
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
            LS2 Stream II
          </span>

        </div>


        <section className="ls2-product-layout">

          {/* IMAGE GALLERY */}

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
                    alt={`LS2 Stream II view ${index + 1}`}
                  />

                </button>

              ))}

            </div>


            <div className="ls2-main-image-box">

              <img
                className="ls2-main-image"
                src={activeImage}
                alt="LS2 Stream II Black Yellow"
              />

              <span className="ls2-zoom-label">
                MOVE OVER IMAGE TO ZOOM
              </span>

            </div>

          </div>


          {/* INFORMATION */}

          <div className="ls2-product-info">

            <span className="ls2-status available">
              AVAILABLE
            </span>

            <span className="ls2-product-brand">
              LS2 HELMETS
            </span>

            <h1 className="ls2-product-title">
              LS2 STREAM II
            </h1>

            <p className="ls2-product-color">
              BLACK / YELLOW
            </p>

            <div className="ls2-product-price">
              ₹7,300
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
                  1550 ± 50 g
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
                  2XS
                </span>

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
                The LS2 Stream II is a full-face helmet
                designed for everyday road and touring use.
                Its KPA shell is paired with multi-density
                EPS for impact management, while the
                removable and washable comfort liner helps
                maintain a clean and comfortable interior.
              </p>

            </div>


            <div className="ls2-feature-section">

              <div className="ls2-feature-heading">

                <span>
                  DETAILS
                </span>

                <h2>
                  What makes it practical
                </h2>

              </div>


              <div className="ls2-feature-grid">

                <div className="ls2-feature">
                  <h3>
                    Comfort Liner
                  </h3>
                  <p>
                    Laser-cut foam, removable and washable
                    liner, breathable material and
                    hypoallergenic construction.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Twin Visor
                  </h3>
                  <p>
                    Integrated sun visor with a main
                    scratch-resistant visor prepared for
                    Pinlock.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Ventilation
                  </h3>
                  <p>
                    Top and chin air intakes with rear
                    exhaust ports and channelled EPS.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Safety
                  </h3>
                  <p>
                    Multi-density EPS, micrometric buckle,
                    reinforced chin strap and reflective
                    safety detailing.
                  </p>
                </div>

              </div>

            </div>


            <div className="ls2-safety-note">
              <strong>
                Note:
              </strong>{" "}
              Helmet fit is safety-critical. Always verify
              your head measurement against the manufacturer's
              size chart before selecting a size.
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

export default LS2Stream;