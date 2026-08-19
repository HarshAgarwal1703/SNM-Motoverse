import { useState } from "react";
import "./LS2.css";

import Godzilla1 from "../../../assets/LS2-Helmets/Godzilla1.jpg";
import Godzilla2 from "../../../assets/LS2-Helmets/Godzilla2.jpg";
import Godzilla3 from "../../../assets/LS2-Helmets/Godzilla3.jpg";
import Godzilla4 from "../../../assets/LS2-Helmets/Godzilla4.jpg";

function LS2Godzilla() {

  const images = [
    Godzilla2,
    Godzilla1,
    Godzilla3,
    Godzilla4
  ];

  const [activeImage, setActiveImage] = useState(
    Godzilla2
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
            Godzilla EVO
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
                    alt={`Godzilla EVO view ${index + 1}`}
                  />
                </button>

              ))}

            </div>


            <div className="ls2-main-image-box">

              <img
                className="ls2-main-image"
                src={activeImage}
                alt="LS2 Godzilla EVO Red"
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
              LS2 GODZILLA EVO
            </h1>

            <p className="ls2-product-color">
              RED
            </p>

            <div className="ls2-product-price">
              ₹10,500
              <span>SNM MOTOVERSE</span>
            </div>

            <div className="ls2-info-divider"></div>


            <div className="ls2-quick-details">

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Brand
                </span>
                <span className="ls2-quick-value">
                  LS2
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Colour
                </span>
                <span className="ls2-quick-value">
                  Red
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  Category
                </span>
                <span className="ls2-quick-value">
                  Helmet
                </span>
              </div>

              <div className="ls2-quick-item">
                <span className="ls2-quick-label">
                  SNM Status
                </span>
                <span className="ls2-quick-value">
                  Available
                </span>
              </div>

            </div>


            <div className="ls2-size-section">

              <span className="ls2-section-label">
                Size
              </span>

              <div className="ls2-size-buttons">

                <span className="ls2-size stocked">
                  L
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
                The Godzilla EVO graphic is listed in the
                current SNM Motoverse helmet inventory in
                a red finish. This page intentionally limits
                technical claims to information verified in
                the SNM inventory because the exact Godzilla
                EVO model specification could not be reliably
                matched to a current official LS2 technical
                page.
              </p>

            </div>


            <div className="ls2-feature-section">

              <div className="ls2-feature-heading">
                <span>
                  PRODUCT INFORMATION
                </span>

                <h2>
                  Graphic & inventory details
                </h2>
              </div>


              <div className="ls2-feature-grid">

                <div className="ls2-feature">
                  <h3>
                    Graphic
                  </h3>

                  <p>
                    Godzilla EVO graphic in the red colourway
                    shown in the SNM Motoverse inventory.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Stock
                  </h3>

                  <p>
                    SNM inventory currently lists this
                    helmet in size L.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Visual Gallery
                  </h3>

                  <p>
                    Use the thumbnails to inspect different
                    sides and angles of the helmet.
                  </p>
                </div>

                <div className="ls2-feature">
                  <h3>
                    Technical Data
                  </h3>

                  <p>
                    Technical specifications should be
                    confirmed against the exact helmet
                    label or supplier documentation.
                  </p>
                </div>

              </div>

            </div>


            <div className="ls2-safety-note">
              <strong>Important:</strong>{" "}
              Technical specifications for this exact
              Godzilla EVO variant should be verified before
              publishing them as official product claims.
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

export default LS2Godzilla;