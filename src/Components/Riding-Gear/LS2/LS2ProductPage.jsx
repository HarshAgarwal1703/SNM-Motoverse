import { useEffect, useMemo, useRef, useState } from "react";
import "./LS2Product.css";
import {
  products,
  CONTACT,
  LINKS,
  LS2_SIZE_CHART,
  HOW_TO_MEASURE,
} from "./LS2Data";

// One page component for every LS2 helmet (same idea as the boots page).
//   <LS2ProductPage productId="storm" color="silver" />
// `color` is optional – it picks which colour is selected when the page opens.

function LS2ProductPage({ productId, color }) {
  const product = products[productId];

  const firstColor = useMemo(() => {
    if (!product) return 0;
    const i = product.colors.findIndex((c) => c.key === color);
    return i >= 0 ? i : 0;
  }, [product, color]);

  const [colorIndex, setColorIndex] = useState(firstColor);
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const contactRef = useRef(null);

  // follow the colour prop if the route changes
  useEffect(() => {
    setColorIndex(firstColor);
    setImageIndex(0);
    setSize(null);
  }, [firstColor, productId]);

  // close the contact popup on outside click / Escape
  useEffect(() => {
    if (!contactOpen) return undefined;
    const onDown = (e) => {
      if (contactRef.current && !contactRef.current.contains(e.target)) {
        setContactOpen(false);
      }
    };
    const onKey = (e) => e.key === "Escape" && setContactOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [contactOpen]);

  if (!product) {
    return (
      <main className="ls2p-product-page">
        <div className="ls2p-container">Helmet not found.</div>
      </main>
    );
  }

  const activeColor = product.colors[colorIndex];
  const available = activeColor.available || [];
  const soldOut = available.length === 0;

  // colours with no photos yet fall back to the first colour that has some
  const images =
    activeColor.images && activeColor.images.length
      ? activeColor.images
      : product.colors.find((c) => c.images && c.images.length)?.images || [];

  const safeIndex = Math.min(imageIndex, Math.max(images.length - 1, 0));
  const price = activeColor.price || product.price;

  const go = (step) =>
    setImageIndex((safeIndex + step + images.length) % images.length);

  const pickColor = (i) => {
    setColorIndex(i);
    setImageIndex(0);
    setSize(null);
  };

  // ---------- contact links ----------
  const message =
    `Hi ${CONTACT.storeName}, I'm interested in the ${product.name} ` +
    `(${activeColor.name})` +
    (size ? `, size ${size}` : "") +
    `. Is it available?`;

  const subject = `${product.name} enquiry`;
  const fillHref = (href) =>
    href
      .replace("{message}", encodeURIComponent(message))
      .replace("{subject}", encodeURIComponent(subject));

  return (
    <main className="ls2p-product-page">
      <div className="ls2p-container">
        {/* ---------- Breadcrumb ---------- */}
        <div className="ls2p-breadcrumb">
          <a href={LINKS.home}>Home</a>
          <span>/</span>
          <a href={LINKS.collection}>{LINKS.collectionLabel}</a>
          <span>/</span>
          <em>{product.shortName}</em>
        </div>

        <section className="ls2p-layout">
          {/* ---------- Gallery ---------- */}
          <div className="ls2p-gallery">
            <div className="ls2p-thumbnails">
              {images.map((src, i) => (
                <img
                  key={`${src}-${i}`}
                  src={src}
                  alt={`${product.name} view ${i + 1}`}
                  className={i === safeIndex ? "active" : ""}
                  onClick={() => setImageIndex(i)}
                />
              ))}
            </div>

            <div className="ls2p-main-image">
              <img
                src={images[safeIndex]}
                alt={`${product.name} ${activeColor.name}`}
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="ls2p-arrow left"
                    aria-label="Previous image"
                    onClick={() => go(-1)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="ls2p-arrow right"
                    aria-label="Next image"
                    onClick={() => go(1)}
                  >
                    ›
                  </button>
                  <span className="ls2p-counter">
                    {safeIndex + 1} / {images.length}
                  </span>
                </>
              )}

              <span className="ls2p-zoom-tag">MOVE OVER IMAGE TO ZOOM</span>
            </div>
          </div>

          {/* ---------- Info ---------- */}
          <div className="ls2p-info">
            <span className={`ls2p-status ${soldOut ? "out" : ""}`}>
              {soldOut ? "SOLD OUT" : "AVAILABLE"}
            </span>

            <span className="ls2p-brand">{product.brand}</span>

            <h1>{product.name}</h1>
            <h3>{activeColor.name}</h3>

            {product.tagline && (
              <p className="ls2p-tagline">{product.tagline}</p>
            )}

            <div className="ls2p-price">
              {price}
              <span>{CONTACT.storeName.toUpperCase()}</span>
            </div>

            {product.badges && (
              <div className="ls2p-badges">
                {product.badges.map((b) => (
                  <span key={b}>{b}</span>
                ))}
              </div>
            )}

            <div className="ls2p-divider"></div>

            {/* Specs */}
            <div className="ls2p-spec-grid">
              {product.specs.map((s) => (
                <div className="ls2p-spec-box" key={s.label}>
                  <small>{s.label}</small>
                  <h4>{s.value}</h4>
                </div>
              ))}
            </div>

            {/* Colour */}
            {product.colors.length > 1 && (
              <div className="ls2p-color-section">
                <h2>Colour</h2>
                <div className="ls2p-colors">
                  {product.colors.map((c, i) => {
                    const out = !c.available || c.available.length === 0;
                    return (
                      <button
                        type="button"
                        key={c.key || c.name}
                        className={`${i === colorIndex ? "active" : ""} ${out ? "sold" : ""}`}
                        onClick={() => pickColor(i)}
                      >
                        {c.name}
                        {out && <small>SOLD OUT</small>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes – anything not in `available` is cut */}
            <div className="ls2p-size-section">
              <h2>Size</h2>
              <div className="ls2p-sizes">
                {product.sizes.map((s) => {
                  const inStock = available.includes(s.label);
                  return (
                    <button
                      type="button"
                      key={s.label}
                      disabled={!inStock}
                      aria-label={`${s.label}${inStock ? "" : " – out of stock"}`}
                      className={
                        !inStock ? "sold" : size === s.label ? "active" : ""
                      }
                      onClick={() => inStock && setSize(s.label)}
                    >
                      <b>{s.label}</b>
                      {s.sub && <small>{s.sub}</small>}
                    </button>
                  );
                })}
              </div>
              <p>
                {soldOut
                  ? "CURRENTLY SOLD OUT IN THIS COLOUR"
                  : `SNM STOCK: ${product.sizes
                      .filter((s) => available.includes(s.label))
                      .map((s) => s.label)
                      .join(" / ")}`}
              </p>
              <p className="ls2p-hint">
                Crossed-out sizes are not currently in stock.
              </p>
            </div>

            {/* About */}
            <div className="ls2p-about">
              <h2>About the Helmet</h2>
              <p>{product.about}</p>
            </div>

            {/* Quick features */}
            <div className="ls2p-features-title">
              <span>DETAILS</span>
              <h2>{product.type}</h2>
            </div>

            <div className="ls2p-feature-grid">
              {product.features.map((f) => (
                <div className="ls2p-feature" key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>

            {/* Note */}
            {product.note && (
              <div className="ls2p-note">
                {product.verify ? <b>Important: </b> : <b>Note: </b>}
                {product.note.replace(/^Important:\s*/, "")}
              </div>
            )}

            {/* Contact */}
            <div className="ls2p-contact-wrapper" ref={contactRef}>
              {contactOpen && (
                <div className="ls2p-contact-popup">
                  {CONTACT.items.map((item) => (
                    <a
                      key={item.label}
                      href={fillHref(item.href)}
                      {...(item.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
              <button
                type="button"
                className="ls2p-contact-btn"
                aria-expanded={contactOpen}
                onClick={() => setContactOpen((o) => !o)}
              >
                {soldOut ? "ASK ABOUT RESTOCK" : "CONTACT US TO BUY"}
              </button>
            </div>

            <a href={LINKS.collection} className="ls2p-back-btn">
              ← BACK TO {LINKS.collectionLabel.toUpperCase()}
            </a>
          </div>
        </section>

        {/* =====================================================
            FULL-WIDTH DETAILS
        ===================================================== */}
        <section className="ls2p-extra">
          {/* Homologation */}
          {product.protection && (
            <>
              <div className="ls2p-extra-head" style={{ marginTop: 0 }}>
                <span>CERTIFIED PROTECTION</span>
                <h2>Safety &amp; certification</h2>
              </div>

              <div className="ls2p-protect">
                <div className="ls2p-protect-main">
                  <span>{product.protection.title || "HOMOLOGATION"}</span>
                  <strong>{product.protection.rating}</strong>
                  {product.protection.note && <p>{product.protection.note}</p>}
                </div>

                {product.protection.levels && (
                  <div className="ls2p-levels">
                    {product.protection.levels.map((l) => (
                      <div key={l.label}>
                        <b>{l.level}</b>
                        <small>{l.label}</small>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* More details */}
          {product.sections && (
            <>
              <div
                className="ls2p-extra-head"
                style={product.protection ? undefined : { marginTop: 0 }}
              >
                <span>MORE DETAILS</span>
                <h2>Built-in features</h2>
              </div>

              <div className="ls2p-detail-grid">
                {product.sections.map((s) => (
                  <div className="ls2p-detail" key={s.title}>
                    <h3>{s.title}</h3>
                    <ul>
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Best for */}
          {product.bestFor && (
            <div className="ls2p-bestfor">
              <span>BEST FOR</span>
              <div>
                {product.bestFor.map((b) => (
                  <em key={b}>{b}</em>
                ))}
              </div>
            </div>
          )}

          {/* Accordions */}
          <div className="ls2p-accordions">
            <details open>
              <summary>{LS2_SIZE_CHART.title}</summary>
              <div className="ls2p-table-wrap">
                <table>
                  <thead>
                    <tr>
                      {LS2_SIZE_CHART.cols.map((c) => (
                        <th key={c}>{c.toUpperCase()}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {LS2_SIZE_CHART.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            <details>
              <summary>{HOW_TO_MEASURE.title}</summary>
              <ul>
                {HOW_TO_MEASURE.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </details>

            {product.care &&
              product.care.map((block) => (
                <details key={block.title}>
                  <summary>{block.title}</summary>
                  <ul>
                    {block.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </details>
              ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default LS2ProductPage;