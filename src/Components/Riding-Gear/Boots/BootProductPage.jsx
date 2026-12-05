import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./BootsProducts.css";

// Contact details (from the site header) – change if needed
const WHATSAPP = "917003982332";
const PHONE = "+917003982332";
const INSTAGRAM = "https://instagram.com/snm_motoverse";

export default function BootProductPage({ product }) {
  const [colorIdx, setColorIdx] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const touchStart = useRef(null);

  const color = product.colors[colorIdx];
  const fallbackImages = product.colors.find((c) => c.images?.length)?.images || [];
  const images = color.images?.length ? color.images : fallbackImages;
  const soldOut = color.available.length === 0;
  const stockSizes = product.sizes.filter((s) => color.available.includes(s.label));

  const sizeText = (s) => (s.sub ? `${s.unit} ${s.label} / ${s.sub}` : `${s.unit} ${s.label}`);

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
    setSize(stockSizes[0]?.label ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colorIdx, product]);

  const next = () => setImgIdx((i) => (i + 1) % images.length);
  const prev = () => setImgIdx((i) => (i - 1 + images.length) % images.length);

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
    <section className="boot-product-page">
      <div className="boot-container">
        {/* Breadcrumb */}
        <nav className="boot-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/boots">Boots</Link>
          <span>/</span>
          <em>{product.name}</em>
        </nav>

        <div className="boot-layout">
          {/* ================= GALLERY ================= */}
          <div className="boot-gallery">
            <div className="boot-thumbnails">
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

            <div className="boot-main-image" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
              <img src={images[imgIdx]} alt={`${product.name} ${color.name}`} />

              {images.length > 1 && (
                <>
                  <button className="boot-arrow left" onClick={prev} aria-label="Previous image">
                    ‹
                  </button>
                  <button className="boot-arrow right" onClick={next} aria-label="Next image">
                    ›
                  </button>
                  <div className="boot-counter">
                    {imgIdx + 1} / {images.length}
                  </div>
                </>
              )}

              <div className="boot-zoom-tag">HOVER TO ZOOM</div>
            </div>
          </div>

          {/* ================= INFO ================= */}
          <div className="boot-info">
            <div className={`boot-status ${soldOut ? "out" : ""}`}>
              {soldOut ? "SOLD OUT" : "AVAILABLE"}
            </div>

            <span className="boot-brand">{product.brand} BOOTS</span>
            <h1>{product.name}</h1>
            <h3>{color.name}</h3>
            {product.tagline && <p className="boot-tagline">{product.tagline}</p>}

            <div className="boot-price">
              {product.price}
              <span>SNM MOTOVERSE</span>
            </div>

            <div className="boot-divider"></div>

            {/* Badges */}
            {product.badges?.length > 0 && (
              <div className="boot-badges">
                {product.badges.map((b) => (
                  <span key={b}>{b}</span>
                ))}
              </div>
            )}

            {/* Specs */}
            <div className="boot-spec-grid">
              {product.specs.map((s) => (
                <div className="boot-spec-box" key={s.label}>
                  <small>{s.label}</small>
                  <h4>{s.value}</h4>
                </div>
              ))}
            </div>

            {/* Colours (only when the product has more than one) */}
            {product.colors.length > 1 && (
              <div className="boot-color-section">
                <h2>Colour</h2>
                <div className="boot-colors">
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
            <div className="boot-size-section">
              <h2>Size</h2>
              <div className="boot-sizes">
                {product.sizes.map((s) => {
                  const inStock = color.available.includes(s.label);
                  return (
                    <button
                      key={s.label}
                      disabled={!inStock}
                      title={inStock ? "" : "Sold out"}
                      className={`${size === s.label ? "active" : ""} ${inStock ? "" : "sold"}`}
                      onClick={() => setSize(s.label)}
                    >
                      <b>
                        {s.unit} {s.label}
                      </b>
                      {s.sub && <small>{s.sub}</small>}
                    </button>
                  );
                })}
              </div>
              <p>
                {soldOut
                  ? "THIS COLOUR IS CURRENTLY SOLD OUT"
                  : `SNM STOCK SIZE : ${stockSizes.map((s) => s.label).join(", ")} ${stockSizes[0].unit}`}
              </p>
            </div>

            {/* About */}
            <div className="boot-about">
              <h2>About the Boot</h2>
              <p>{product.about}</p>
            </div>

            {/* Features */}
            <div className="boot-features-title">
              <span>DETAILS</span>
              <h2>What makes it practical</h2>
            </div>

            <div className="boot-feature-grid">
              {product.features.map((f) => (
                <div className="boot-feature" key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>

            <div className="boot-note">
              <b>Note:</b> {product.note || "Verify your foot size before ordering."}
            </div>

            {/* Contact */}
            <div className="boot-contact-wrapper">
              {contactOpen && (
                <div className="boot-contact-popup">
                  <a href={`https://wa.me/${WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                  <a href={`tel:${PHONE}`}>Call us</a>
                  <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                    Instagram @snm_motoverse
                  </a>
                </div>
              )}
              <button className="boot-contact-btn" onClick={() => setContactOpen((o) => !o)}>
                Need these boots? Contact us {contactOpen ? "▼" : "▲"}
              </button>
            </div>

            <Link to="/boots" className="boot-back-btn">
              ← BACK TO BOOTS
            </Link>
          </div>
        </div>

        {/* ================= FULL DETAILS ================= */}
        <section className="boot-extra">
          {product.protection && (
            <div className="boot-protect">
              <div className="boot-protect-main">
                <span>CERTIFIED PROTECTION</span>
                <h2>{product.protection.standard}</h2>
                <strong>{product.protection.rating}</strong>
                {product.protection.note && <p>{product.protection.note}</p>}
              </div>

              {product.protection.levels && (
                <div className="boot-levels">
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
              <div className="boot-extra-head">
                <span>FULL SPECIFICATIONS</span>
                <h2>Built in detail</h2>
              </div>

              <div className="boot-detail-grid">
                {product.sections.map((sec) => (
                  <div className="boot-detail" key={sec.title}>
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
            <div className="boot-bestfor">
              <span>BEST FOR</span>
              <div>
                {product.bestFor.map((b) => (
                  <em key={b}>{b}</em>
                ))}
              </div>
            </div>
          )}

          {(product.sizeChart?.length > 0 || product.care?.length > 0) && (
            <div className="boot-accordions">
              {product.sizeChart?.map((chart) => (
                <details key={chart.title}>
                  <summary>{chart.title}</summary>
                  <div className="boot-table-wrap">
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