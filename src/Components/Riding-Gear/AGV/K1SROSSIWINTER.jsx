import { useState } from "react";
import { Link } from "react-router-dom";
import "./AGV1.css";

import img1 from "../../../assets/AGV-Helmets/RossiW1.jpg";
import img2 from "../../../assets/AGV-Helmets/RossiW2.jpg";
import img3 from "../../../assets/AGV-Helmets/RossiW3.jpg";
import img4 from "../../../assets/AGV-Helmets/RossiW4.jpg";

const images = [img1, img2, img3, img4];

export default function ROSSIWINTER() {
  const [selected, setSelected] = useState(img1);
  const [open, setOpen] = useState(false);

  return (
    <section className="agv-product-page">
      <div className="agv-container">

        <div className="agv-breadcrumb">
          <Link to="/">Home</Link><span>/</span>
          <Link to="/agv">AGV Helmets</Link><span>/</span>
          <p>Rossi Winter Test</p>
        </div>

        <div className="agv-layout">

          <div className="agv-gallery">
            <div className="agv-thumbnails">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  className={selected === img ? "active" : ""}
                  onClick={() => setSelected(img)}
                />
              ))}
            </div>

            <div className="agv-main-image">
              <img src={selected} alt="Rossi Winter Test" />
              <div className="zoom-tag">HOVER TO ZOOM</div>
            </div>
          </div>

          <div className="agv-info">
            <div className="status">LIMITED EDITION</div>

            <p className="brand">AGV HELMETS</p>

            <h1>ROSSI WINTER TEST</h1>
            <h3>LIMITED EDITION</h3>

            <div className="price">
              ₹29,500
              <span>SNM MOTOVERSE</span>
            </div>

            <div className="divider"></div>

            <div className="spec-grid">
              <div className="spec-box"><small>SHELL</small><h4>Thermoplastic</h4></div>
              <div className="spec-box"><small>WEIGHT</small><h4>1500 ± 50 g</h4></div>
              <div className="spec-box"><small>ECE</small><h4>22.06</h4></div>
              <div className="spec-box"><small>VISOR</small><h4>Pinlock Ready</h4></div>
            </div>

            <div className="size-section">
              <h2>Size</h2>

              <div className="sizes">
                <button>M</button>
                <button>L</button>
                <button className="active">XL</button>
              </div>

              <p>SNM STOCK SIZE : XL</p>
            </div>

            <div className="about">
              <h2>About the Helmet</h2>
              <p>
                An iconic Valentino Rossi Winter Test replica featuring exclusive
                MotoGP artwork, exceptional comfort and premium AGV racing protection.
              </p>
            </div>

            <div className="features-title">
              <span>DETAILS</span>
              <h2>What makes it practical</h2>
            </div>

            <div className="feature-grid">
              <div className="feature">
                <h3>Rossi Artwork</h3>
                <p>Legendary Winter Test graphics.</p>
              </div>

              <div className="feature">
                <h3>Premium Finish</h3>
                <p>Exclusive limited edition detailing.</p>
              </div>

              <div className="feature">
                <h3>Race Comfort</h3>
                <p>Soft removable interior liner.</p>
              </div>

              <div className="feature">
                <h3>ECE 22.06</h3>
                <p>International safety certified.</p>
              </div>
            </div>

            <div className="note">
              <strong>Note:</strong> Limited edition availability may vary by size.
            </div>

            <div className="contact-wrapper">
              <button
                className="contact-btn"
                onClick={() => setOpen(!open)}
              >
                Need this helmet? Contact us ▲
              </button>

              {open && (
                <div className="contact-popup">
                  <a href="https://wa.me/917003982332" target="_blank" rel="noreferrer">WhatsApp</a>
                  <a href="https://instagram.com/snm_motoverse" target="_blank" rel="noreferrer">Instagram</a>
                  <a href="tel:+917003982332">Call +91 70039 82332</a>
                </div>
              )}
            </div>

            <Link to="/agv" className="back-btn">
              ← BACK TO AGV HELMETS
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}