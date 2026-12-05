import "./Boots.css";
import { Link } from "react-router-dom";
import { brands, products } from "./bootsData";

const isSoldOut = (p) => p.colors.every((c) => c.available.length === 0);

export default function Boots() {
  return (
    <section className="boots-page">
      {/* HERO */}
      <section className="boots-hero">
        <span className="boots-tag">SNM MOTOVERSE</span>
        <h1>PREMIUM BOOT COLLECTION</h1>
        <div className="boots-line"></div>
        <p>
          Riding boots from BBG, Raida, DSG, Tiger Racing and Hanleh, chosen for protection,
          comfort and grip on every ride.
        </p>

        {/* Jump to brand */}
        <div className="boots-jump">
          {brands.map((b) => (
            <a key={b.id} href={`#${b.id}`}>
              {b.name}
            </a>
          ))}
        </div>
      </section>

      {/* BRAND SECTIONS */}
      {brands.map((b) => (
        <section className="boots-section" id={b.id} key={b.id}>
          <div className="boots-heading">
            <span>{b.name} BOOTS</span>
            <h2>{b.title}</h2>
            <p>{b.tagline}</p>
          </div>

          <div className="boots-grid">
            {b.items.map((key) => {
              const p = products[key];
              const sold = isSoldOut(p);
              return (
                <article className={`boots-card ${sold ? "sold" : ""}`} key={key}>
                  <div className="boots-img">
                    <img src={p.colors[0].images[0]} alt={p.name} />
                    {sold && <div className="boots-sold-badge">SOLD OUT</div>}
                  </div>

                  <div className="boots-content">
                    <span>{p.brand} BOOTS</span>
                    <h3>{p.name}</h3>
                    <p>{p.colors.map((c) => c.name).join("  |  ")}</p>

                    {p.badges && (
                      <div className="boots-chips">
                        {p.badges.slice(0, 2).map((t) => (
                          <i key={t}>{t}</i>
                        ))}
                      </div>
                    )}

                    <div className="boots-bottom">
                      <strong>{p.price}</strong>
                      {sold ? (
                        <span className="boots-view off">SOLD OUT</span>
                      ) : (
                        <Link to={p.path} className="boots-view">
                          VIEW →
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}