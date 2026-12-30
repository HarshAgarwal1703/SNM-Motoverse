import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./JacketsProducts.css";

// Contact details (from the site header) – change if needed
const WHATSAPP = "917003982332";
const PHONE = "+917003982332";
const INSTAGRAM = "https://instagram.com/snm_motoverse";

export default function JacketProductPage({ product }) {
  const [colorIdx, setColorIdx] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const touchStart = useRef(null);

  const color = product.colors[colorIdx];
  const fallbackImages = product.colors.find((c) => c.images?.length)?.images || [];
  const images = color.images?.length ? color.images : fallbackImages;
  // available: null means stock is not entered yet
  const stockKnown = Array.isArray(color.available);
  const soldOut = stockKnown && color.available.length === 0;
  const hasStock = (label) => !stockKnown || color.available.includes(label);
  const stockSizes = product.sizes.filter((s) => hasStock(s.label));

  const sizeText = (s) => `${s.unit} ${s.label}`.trim();

  // Reset when product changes
  useEffect(() => {
    setColorIdx(0);
    setImgIdx(0);
    setSize(null);
    setContactOpen(false);
    window.scrollTo(0, 0);
  }, [product]);

  // Reset image + size when colour changes
  useEffect(() => {
    setImgIdx(0);
    setSize(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colorIdx, product]);

  const next = () => images.length && setImgIdx((i) => (i + 1) % images.length);
  const prev = () => images.length && setImgIdx((i) => (i - 1 + images.length) % images.length);

  // Keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Swipe on mobile
  const onTouchStart = (e) => (touchStart.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(diff) > 45) diff < 0 ? next() : prev();
    touchStart.current = null;
  };

  const chosen = product.sizes.find((s) => s.label === size);
  const message = encodeURIComponent(
    `Hi SNM Motoverse, I'm interested in ${product.name} (${color.name})${
      chosen ? `, size ${sizeText(chosen)}` : ""
    }.`
  );

  return (
    <section className="jacket-product-page">
      <div className="jacket-container">
        {/* Breadcrumb */}
        <nav className="jacket-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/jackets">Jackets</Link>
          <span>/</span>
          <em>{product.name}</em>
        </nav>

        <div className="jacket-layout">
          {/* ================= GALLERY ================= */}
          <div className="jacket-gallery">
            <div className="jacket-thumbnails">
              {images.map((img, i) => (
                <img
                  key={img + i}
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  className={i === imgIdx ? "active" : ""}
                  onClick={() => setImgIdx(i)}
                />
              ))}
            </div>

            <div className="jacket-main-image" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
              {images.length ? (
                <img src={images[imgIdx]} alt={`${product.name} ${color.name}`} />
              ) : (
                <p className="jacket-no-photo">Photo coming soon</p>
              )}

              {images.length > 1 && (
                <>
                  <button className="jacket-arrow left" onClick={prev} aria-label="Previous image">
                    ‹
                  </button>
                  <button className="jacket-arrow right" onClick={next} aria-label="Next image">
                    ›
                  </button>
                  <div className="jacket-counter">
                    {imgIdx + 1} / {images.length}
                  </div>
                </>
              )}

              <div className="jacket-zoom-tag">HOVER TO ZOOM</div>
            </div>
          </div>

          {/* ================= INFO ================= */}
          <div className="jacket-info">
            <div className={`jacket-status ${soldOut ? "out" : ""}`}>
              {soldOut ? "SOLD OUT" : "AVAILABLE"}
            </div>

            <span className="jacket-brand">{product.brand} JACKETS</span>
            <h1>{product.name}</h1>
            <h3>{color.name}</h3>
            {product.tagline && <p className="jacket-tagline">{product.tagline}</p>}

            <div className="jacket-price">
              {product.price}
              <span>SNM MOTOVERSE</span>
            </div>

            <div className="jacket-divider"></div>

            {/* Badges */}
            {product.badges?.length > 0 && (
              <div className="jacket-badges">
                {product.badges.map((b) => (
                  <span key={b}>{b}</span>
                ))}
              </div>
            )}

            {/* Key information (bulleted) */}
            <div className="jacket-glance">
              <h2>Key information</h2>
              <ul>
                {product.glance.map((g) => (
                  <li key={g.label}>
                    <b>{g.label}:</b> {g.value}
                  </li>
                ))}
              </ul>
            </div>

            {/* Colours (only when the product has more than one) */}
            {product.colors.length > 1 && (
              <div className="jacket-color-section">
                <h2>Colour</h2>
                <div className="jacket-colors">
                  {product.colors.map((c, i) => (
                    <button
                      key={c.name}
                      className={i === colorIdx ? "active" : ""}
                      onClick={() => setColorIdx(i)}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            <div className="jacket-size-section">
              <h2>Size</h2>
              <div className="jacket-sizes">
                {product.sizes.map((s) => {
                  const inStock = hasStock(s.label);
                  return (
                    <button
                      key={s.label}
                      disabled={!inStock}
                      title={inStock ? "" : "Sold out"}
                      aria-pressed={size === s.label}
                      className={`${size === s.label ? "active" : ""} ${inStock ? "" : "sold"}`}
                      onClick={() => setSize(s.label)}
                    >
                      <b>{sizeText(s)}</b>
                    </button>
                  );
                })}
              </div>
              <p>
                {soldOut
                  ? "THIS COLOUR IS CURRENTLY SOLD OUT"
                  : stockKnown
                  ? `SNM STOCK SIZE : ${stockSizes.map(sizeText).join(", ")}`
                  : "CONFIRM LIVE STOCK WITH SNM"}
              </p>
            </div>

            {/* About */}
            <div className="jacket-about">
              <h2>About the Jacket</h2>
              <p>{product.about}</p>
            </div>

            <div className="jacket-note">
              <b>Note:</b> Measure your chest and try the jacket with your riding layers before ordering.
            </div>

            {/* Contact */}
            <div className="jacket-contact-wrapper">
              {contactOpen && (
                <div className="jacket-contact-popup">
                  <a href={`https://wa.me/${WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                  <a href={`tel:${PHONE}`}>Call us</a>
                  <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                    Instagram @snm_motoverse
                  </a>
                </div>
              )}
              <button className="jacket-contact-btn" onClick={() => setContactOpen((o) => !o)}>
                Need this jacket? Contact us {contactOpen ? "▼" : "▲"}
              </button>
            </div>

            <Link to="/jackets" className="jacket-back-btn">
              ← BACK TO JACKETS
            </Link>
          </div>
        </div>

        {/* ================= FULL DETAILS ================= */}
        <section className="jacket-extra">
          {product.protection && (
            <div className="jacket-protect">
              <div className="jacket-protect-main">
                <span>CERTIFIED PROTECTION</span>
                <h2>{product.protection.standard}</h2>
                <strong>{product.protection.rating}</strong>
                {product.protection.note && <p>{product.protection.note}</p>}
              </div>

              {product.protection.levels && (
                <div className="jacket-levels">
                  {product.protection.levels.map((l) => (
                    <div key={l.label}>
                      <b>{l.level}</b>
                      <small>{l.label}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {product.sections?.length > 0 && (
            <>
              <div className="jacket-extra-head">
                <span>FULL SPECIFICATIONS</span>
                <h2>Built in detail</h2>
              </div>

              <div className="jacket-detail-grid">
                {product.sections.map((sec) => (
                  <div className="jacket-detail" key={sec.title}>
                    <h3>{sec.title}</h3>
                    <ul>
                      {sec.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}

          {product.bestFor?.length > 0 && (
            <div className="jacket-bestfor">
              <span>BEST FOR</span>
              <div>
                {product.bestFor.map((b) => (
                  <em key={b}>{b}</em>
                ))}
              </div>
            </div>
          )}

          {(product.sizeChart?.length > 0 || product.care?.length > 0) && (
            <div className="jacket-accordions">
              {product.sizeChart?.map((chart) => (
                <details key={chart.title}>
                  <summary>{chart.title}</summary>
                  <div className="jacket-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          {chart.cols.map((c) => (
                            <th key={c}>{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {chart.rows.map((r) => (
                          <tr key={r.join("-")}>
                            {r.map((cell, i) => (
                              <td key={i}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              ))}

              {product.care?.map((c) => (
                <details key={c.title}>
                  <summary>{c.title}</summary>
                  <ul>
                    {c.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}