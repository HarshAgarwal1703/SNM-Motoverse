import { useState } from "react";
import { Link } from "react-router-dom";
import "./PantProduct.css";

export default function PantProduct({
  category,
  brand,
  name,
  edition,
  price,
  stock,
  sizes,
  images,
  specs,
  description,
  features,
  note,
  backLink,
  backText,
}) {
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);

  const next = () => setSelected((selected + 1) % images.length);
  const prev = () =>
    setSelected((selected - 1 + images.length) % images.length);

  return (
    <section className="pant-page">
      <div className="pant-container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/pants">Pants</Link>
          <span>/</span>
          <p>{name}</p>
        </div>

        <div className="pant-layout">
          {/* Gallery */}
          <div className="gallery">
            <div className="thumbs">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className={selected === i ? "active" : ""}
                  onClick={() => setSelected(i)}
                />
              ))}
            </div>

            <div className="main-image" onClick={() => setZoom(true)}>
              <img src={images[selected]} alt={name} />
              <div className="zoom-label">CLICK TO ZOOM</div>
            </div>
          </div>

          {/* Info */}
          <div className="info">
            <div className="status">{category}</div>

            <p className="brand">{brand}</p>

            <h1>{name}</h1>
            <h3>{edition}</h3>

            <div className="price">
              {price}
              <span>SNM MOTOVERSE</span>
            </div>

            <div className="divider"></div>

            <div className="spec-grid">
              {specs.map((s, i) => (
                <div className="spec" key={i}>
                  <small>{s.title}</small>
                  <h4>{s.value}</h4>
                </div>
              ))}
            </div>

            <div className="sizes-section">
              <h2>Available Sizes</h2>

              <div className="sizes">
                {sizes.map((size, i) => (
                  <button key={i}>{size}</button>
                ))}
              </div>

              <p>SNM STOCK : {stock}</p>
            </div>

            <div className="about">
              <h2>About this Pant</h2>
              <p>{description}</p>
            </div>

            <div className="feature-title">
              <span>DETAILS</span>
              <h2>Key Features</h2>
            </div>

            <div className="feature-grid">
              {features.map((f, i) => (
                <div className="feature" key={i}>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>

            <div className="note">{note}</div>

            <div className="contact">
              <a
                href="https://wa.me/917003982332"
                target="_blank"
                rel="noreferrer"
              >
                CONTACT ON WHATSAPP
              </a>
            </div>

            <Link className="back" to={backLink}>
              ← {backText}
            </Link>
          </div>
        </div>
      </div>

      {/* Full Screen Zoom */}
      {zoom && (
        <div className="zoom-modal">
          <button className="close-btn" onClick={() => setZoom(false)}>
            ×
          </button>

          {images.length > 1 && (
            <button className="zoom-arrow zoom-left" onClick={prev}>
              ‹
            </button>
          )}

          <img src={images[selected]} alt={name} />

          {images.length > 1 && (
            <button className="zoom-arrow zoom-right" onClick={next}>
              ›
            </button>
          )}

          <div className="zoom-count">
            {selected + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  );
}