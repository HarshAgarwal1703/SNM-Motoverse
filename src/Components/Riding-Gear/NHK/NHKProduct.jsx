import { useEffect, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import "./NHKProducts.css";
import { products, CONTACT } from "./nhkData";

// Shared page used by all 17 NHK helmets – each page file just passes its productKey.
export default function NHKProduct({ productKey }) {
  const p = products[productKey];

  const [colorIdx, setColorIdx] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const contactRef = useRef(null);

  const color = p?.colors[colorIdx];
  // a colour with no photos falls back to the first colour that has some
  const images =
    color?.images?.length ? color.images : p?.colors.find((c) => c.images.length)?.images ?? [];
  const total = images.length;

  const go = (dir) => total && setImgIdx((i) => (i + dir + total) % total);

  // scroll to top when the page opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productKey]);

  // keyboard arrows move through the photos
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // close the contact popup when clicking outside it
  useEffect(() => {
    const onClick = (e) => {
      if (contactRef.current && !contactRef.current.contains(e.target)) setContactOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!p) return <Navigate to="/nhk" replace />;

  const soldOut = p.colors.every((c) => c.available.length === 0);
  const hasContact = CONTACT.whatsapp || CONTACT.phone || CONTACT.instagram;

  const message = encodeURIComponent(
    `Hi, I'm interested in the ${p.name} (${color.name})${size ? `, size ${size}` : ""}.`
  );

  const pickColor = (i) => {
    setColorIdx(i);
    setImgIdx(0);
    setSize(null);
  };

  return (
    <section className="nhkp-product-page">
      <div className="nhkp-container">
        {/* Breadcrumb */}
        <div className="nhkp-breadcrumb">
          <Link to="/">Home</Link>
          <em>/</em>
          <Link to="/nhk">NHK Helmets</Link>
          <em>/</em>
          <span>{p.name}</span>
        </div>

        <div className="nhkp-layout">
          {/* ================= GALLERY ================= */}
          <div className="nhkp-gallery">
            <div className="nhkp-thumbnails">
              {images.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${p.name} view ${i + 1}`}
                  className={i === imgIdx ? "active" : ""}
                  onClick={() => setImgIdx(i)}
                />
              ))}
            </div>

            <div className="nhkp-main-image">
              {total > 1 && (
                <button className="nhkp-arrow left" onClick={() => go(-1)} aria-label="Previous photo">
                  ‹
                </button>
              )}
              {total > 0 && <img src={images[imgIdx]} alt={p.name} />}
              {total > 1 && (
                <button className="nhkp-arrow right" onClick={() => go(1)} aria-label="Next photo">
                  ›
                </button>
              )}
              {total > 0 && <div className="nhkp-counter">{imgIdx + 1} / {total}</div>}
              <div className="nhkp-zoom-tag">HOVER TO ZOOM</div>
            </div>
          </div>

          {/* ================= INFO ================= */}
          <div className="nhkp-info">
            <div className={`nhkp-status ${soldOut ? "out" : ""}`}>
              {soldOut ? "● SOLD OUT" : "● IN STOCK"}
            </div>

            <span className="nhkp-brand">{p.brand} HELMETS</span>
            <h1>{p.name}</h1>
            <h3>{p.type}</h3>
            <p className="nhkp-tagline">{p.tagline}</p>

            {p.badges && (
              <div className="nhkp-badges">
                {p.badges.map((b) => (
                  <span key={b}>{b}</span>
                ))}
              </div>
            )}

            <div className="nhkp-price">{p.price}</div>
            <div className="nhkp-divider" />

            {/* Specs */}
            <div className="nhkp-spec-grid">
              {p.specs.map((s) => (
                <div className="nhkp-spec-box" key={s.label}>
                  <small>{s.label}</small>
                  <h4>{s.value}</h4>
                </div>
              ))}
            </div>

            {/* Colour */}
            <div className="nhkp-color-section">
              <h2>COLOUR</h2>
              <div className="nhkp-colors">
                {p.colors.map((c, i) => (
                  <button
                    key={c.name}
                    className={i === colorIdx ? "active" : ""}
                    onClick={() => pickColor(i)}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="nhkp-size-section">
              <h2>SIZE</h2>
              <div className="nhkp-sizes">
                {p.sizes.map((s) => {
                  const sold = !color.available.includes(s.label);
                  return (
                    <button
                      key={s.label}
                      className={`${size === s.label ? "active" : ""} ${sold ? "sold" : ""}`}
                      onClick={() => !sold && setSize(s.label)}
                      aria-disabled={sold}
                    >
                      <b>{s.label}</b>
                      {s.sub && <small>{s.sub}</small>}
                    </button>
                  );
                })}
              </div>
              <p>
                {soldOut
                  ? "THIS HELMET IS CURRENTLY SOLD OUT"
                  : color.available.length === p.sizes.length
                  ? "ALL SIZES AVAILABLE"
                  : "CROSSED-OUT SIZES ARE SOLD OUT"}
              </p>
            </div>

            {/* About */}
            <div className="nhkp-about">
              <h2>ABOUT THIS HELMET</h2>
              <p>{p.about}</p>
            </div>

            {/* Features */}
            <div className="nhkp-features-title">
              <span>WHY RIDERS PICK IT</span>
              <h2>Key features</h2>
            </div>
            <div className="nhkp-feature-grid">
              {p.features.map((f) => (
                <div className="nhkp-feature" key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>

            {p.note && (
              <div className="nhkp-note">
                <b>NOTE: </b>
                {p.note}
              </div>
            )}

            {/* Contact */}
            {hasContact && (
              <div className="nhkp-contact-wrapper" ref={contactRef}>
                <button className="nhkp-contact-btn" onClick={() => setContactOpen((o) => !o)}>
                  {soldOut ? "ASK ABOUT RESTOCK" : "CONTACT TO BUY"} ▾
                </button>
                {contactOpen && (
                  <div className="nhkp-contact-popup">
                    {CONTACT.whatsapp && (
                      <a
                        href={`https://wa.me/${CONTACT.whatsapp}?text=${message}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        WhatsApp
                      </a>
                    )}
                    {CONTACT.phone && <a href={`tel:${CONTACT.phone}`}>Call {CONTACT.phone}</a>}
                    {CONTACT.instagram && (
                      <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
                        Instagram
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            <Link to="/nhk" className="nhkp-back-btn">
              ← BACK TO NHK HELMETS
            </Link>
          </div>
        </div>

        {/* ================= FULL-WIDTH DETAILS ================= */}
        <div className="nhkp-extra">
          {p.protection && (
            <>
              <div className="nhkp-extra-head" style={{ marginTop: 0 }}>
                <span>CERTIFICATION</span>
                <h2>Certified protection</h2>
              </div>
              <div className="nhkp-protect">
                <div className="nhkp-protect-main">
                  <span>SAFETY STANDARD</span>
                  <h2>{p.protection.standard}</h2>
                  <strong>{p.protection.rating}</strong>
                  <p>{p.protection.note}</p>
                </div>
                {p.protection.levels && (
                  <div className="nhkp-levels">
                    {p.protection.levels.map((l) => (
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

          <div className="nhkp-extra-head">
            <span>DETAILS</span>
            <h2>Build &amp; features</h2>
          </div>
          <div className="nhkp-detail-grid">
            {p.sections.map((s) => (
              <div className="nhkp-detail" key={s.title}>
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {p.bestFor && (
            <div className="nhkp-bestfor">
              <span>BEST FOR</span>
              <div>
                {p.bestFor.map((b) => (
                  <em key={b}>{b}</em>
                ))}
              </div>
            </div>
          )}

          {/* Size chart + care + warranty */}
          <div className="nhkp-accordions">
            {p.sizeChart?.map((chart) => (
              <details key={chart.title} open>
                <summary>{chart.title}</summary>
                <div className="nhkp-table-wrap">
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

            {p.care?.map((block) => (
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
        </div>
      </div>
    </section>
  );
}
