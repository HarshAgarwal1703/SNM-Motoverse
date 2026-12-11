import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AGV1.css";

const WHATSAPP = "917003982332";
const PHONE = "+917003982332";
const INSTAGRAM = "https://instagram.com/snm_motoverse";

export default function AGVProductPage({ product }) {
  const images = product.colors?.[0]?.images ?? [];
  const sizes = product.sizes ?? [];
  const [imageIndex, setImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("L");
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    setImageIndex(0);
    setSelectedSize("L");
    setContactOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [product.id]);

  const nextImage = () => {
    if (images.length) setImageIndex((current) => (current + 1) % images.length);
  };

  const previousImage = () => {
    if (images.length) setImageIndex((current) => (current - 1 + images.length) % images.length);
  };

  const message = encodeURIComponent(
    `Hi SNM Motoverse, I'm interested in ${product.name} (${product.variant}), size ${selectedSize}. Please confirm availability and price.`
  );

  return (
    <section className="agv-product-page">
      <div className="agv-container">
        <nav className="agv-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span>/</span>
          <Link to="/agv">AGV Helmets</Link><span>/</span>
          <em>{product.name}</em>
        </nav>

        <div className="agv-layout">
          <div className="agv-gallery">
            <div className="agv-thumbnails" aria-label="Product images">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={index === imageIndex ? "active" : ""}
                  onClick={() => setImageIndex(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={index === imageIndex}
                >
                  <img src={image} alt={`${product.name} view ${index + 1}`} loading="lazy" />
                </button>
              ))}
            </div>

            <div className="agv-main-image">
              {images[imageIndex] && (
                <img
                  src={images[imageIndex]}
                  alt={`${product.name} ${product.variant}`}
                  fetchPriority="high"
                />
              )}
              {images.length > 1 && (
                <>
                  <button className="agv-arrow left" type="button" onClick={previousImage} aria-label="Previous image">‹</button>
                  <button className="agv-arrow right" type="button" onClick={nextImage} aria-label="Next image">›</button>
                  <span className="agv-counter">{imageIndex + 1} / {images.length}</span>
                </>
              )}
              <span className="zoom-tag">HOVER TO ZOOM</span>
            </div>
          </div>

          <div className="agv-info">
            <div className="status">SNM MOTOVERSE COLLECTION</div>
            <p className="brand">AGV HELMETS · {product.model}</p>
            <h1>{product.name}</h1>
            <h3>{product.variant}</h3>
            <p className="agv-tagline">{product.tagline}</p>

            <div className="price">{product.price}<span>SNM MOTOVERSE LISTING</span></div>
            <div className="divider" />

            <div className="agv-badges">
              {product.badges.map((badge) => <span key={badge}>{badge}</span>)}
            </div>

            <div className="spec-grid">
              {product.specs.map((spec) => (
                <div className="spec-box" key={spec.label}>
                  <small>{spec.label}</small><h4>{spec.value}</h4>
                </div>
              ))}
            </div>

            <div className="size-section">
              <h2>Select size</h2>
              <div className="sizes">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={selectedSize === size ? "active" : ""}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <p>SIZE OPTIONS SHOWN FOR ENQUIRY — CONFIRM LIVE STOCK WITH SNM</p>
            </div>

            <div className="about">
              <h2>About the Helmet</h2><p>{product.about}</p>
            </div>

            <div className="features-title">
              <span>DETAILS</span><h2>What makes it practical</h2>
            </div>
            <div className="feature-grid">
              {product.features.map((feature) => (
                <article className="feature" key={feature.title}>
                  <h3>{feature.title}</h3><p>{feature.text}</p>
                </article>
              ))}
            </div>

            <div className="note">
              <strong>Product information:</strong> {product.note}
            </div>

            <div className="contact-wrapper">
              <button
                className="contact-btn"
                type="button"
                onClick={() => setContactOpen((open) => !open)}
                aria-expanded={contactOpen}
              >
                Enquire about this helmet {contactOpen ? "▼" : "▲"}
              </button>
              {contactOpen && (
                <div className="contact-popup">
                  <a href={`https://wa.me/${WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer">WhatsApp about this helmet</a>
                  <a href={`tel:${PHONE}`}>Call SNM Motoverse</a>
                  <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram @snm_motoverse</a>
                </div>
              )}
            </div>

            <Link to="/agv" className="back-btn">← BACK TO AGV HELMETS</Link>
          </div>
        </div>

        <section className="agv-extra">
          <div className="agv-extra-heading">
            <span>FULL DETAILS</span>
            <h2>AGV K1 S — product information</h2>
            <p>Core K1 S platform information, shared by the graphic variants in this catalogue.</p>
          </div>
          <div className="agv-detail-grid">
            {product.sections.map((section) => (
              <article className="agv-detail" key={section.title}>
                <h3>{section.title}</h3>
                <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="agv-source-note">
            <strong>Official reference:</strong>{" "}
            <a href="https://www.agv.com/us/en/full-face/k1-s/" target="_blank" rel="noreferrer">AGV K1 S product family</a>.
            The AGV US store may show different prices, graphics and market-specific specifications. SNM prices above are from your existing files, not copied from AGV US.
          </div>
        </section>
      </div>
    </section>
  );
}
