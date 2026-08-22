import { useState } from "react";
import { Link } from "react-router-dom";
import "./AGV1.css";

import img1 from "../../../assets/AGV-Helmets/LapMattgrey1.png";
import img2 from "../../../assets/AGV-Helmets/LapMattgrey2.png";
import img3 from "../../../assets/AGV-Helmets/LapMattgrey3.png";
import img4 from "../../../assets/AGV-Helmets/LapMattgrey4.png";

const images = [img1, img2, img3, img4];

export default function K1SLAPMATT() {
  const [selected, setSelected] = useState(img1);
  const [open, setOpen] = useState(false);

  return (
    <section className="agv-product-page">
      <div className="agv-container">

        <div className="agv-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/agv">AGV Helmets</Link>
          <span>/</span>
          <p>K1S Lap Matte Grey</p>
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
              <img src={selected} alt="K1S Lap Matte Grey" />
              <div className="zoom-tag">HOVER TO ZOOM</div>
            </div>

          </div>

          <div className="agv-info">

            <div className="status">AVAILABLE</div>

            <p className="brand">AGV HELMETS</p>

            <h1>K1S LAP MATTE GREY</h1>

            <h3>BLACK / GREY / RED</h3>

            <div className="price">
              ₹25,500
              <span>SNM MOTOVERSE</span>
            </div>

            <div className="divider"></div>

            <div className="spec-grid">

              <div className="spec-box">
                <small>SHELL MATERIAL</small>
                <h4>Thermoplastic</h4>
              </div>

              <div className="spec-box">
                <small>WEIGHT</small>
                <h4>1500 ± 50 g</h4>
              </div>

              <div className="spec-box">
                <small>HOMOLOGATION</small>
                <h4>ECE 22.06</h4>
              </div>

              <div className="spec-box">
                <small>SHELLS</small>
                <h4>2 Shell Sizes</h4>
              </div>

            </div>

            <div className="size-section">

              <h2>Size</h2>

              <div className="sizes">
                <button>XS</button>
                <button>S</button>
                <button>M</button>
                <button>L</button>
                <button className="active">XL</button>
                <button>2XL</button>
              </div>

              <p>SNM STOCK SIZE : XL</p>

            </div>

            <div className="about">

              <h2>About the Helmet</h2>

              <p>
                The AGV K1 S Lap Matte Grey is inspired by MotoGP racing.
                Featuring aggressive aerodynamics, premium ventilation,
                scratch-resistant visor and outstanding comfort for everyday
                road riding.
              </p>

            </div>

            <div className="features-title">
              <span>DETAILS</span>
              <h2>What makes it practical</h2>
            </div>

            <div className="feature-grid">

              <div className="feature">
                <h3>Racing Aerodynamics</h3>
                <p>High-speed shell profile tested in wind tunnel.</p>
              </div>

              <div className="feature">
                <h3>Ultra Vision</h3>
                <p>Wide anti-scratch visor ready for Pinlock system.</p>
              </div>

              <div className="feature">
                <h3>Ventilation</h3>
                <p>Front intake and rear exhaust ports for cooling airflow.</p>
              </div>

              <div className="feature">
                <h3>Safety</h3>
                <p>ECE 22.06 certified shell with multi-density EPS.</p>
              </div>

            </div>

            <div className="note">
              <strong>Note:</strong> Always verify your head measurement before
              selecting a helmet size.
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

                  <a
                    href="https://wa.me/917003982332"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>

                  <a
                    href="https://instagram.com/snm_motoverse"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram
                  </a>

                  <a href="tel:+917003982332">
                    Call +91 70039 82332
                  </a>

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