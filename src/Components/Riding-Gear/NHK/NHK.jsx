import "./NHK.css";
import { Link } from "react-router-dom";
import { brands, products } from "./nhkData";

const isSoldOut = (p) => p.colors.every((c) => c.available.length === 0);

export default function NHK() {
  return (
    <section className="nhk-home-page">
      {/* HERO */}
      <section className="nhk-home-hero">
        <span className="nhk-home-tag">SNM MOTOVERSE</span>
        <h1>NHK HELMET COLLECTION</h1>
        <div className="nhk-home-line"></div>
        <p>
          Genuine NHK helmets imported from Indonesia – the K5R and GP R Tech Street ranges, with
          ECE 22.06 and ISI certified K5R shells, dual visors and race-inspired graphics.
        </p>

        {/* Jump to section */}
        <div className="nhk-home-jump">
          {brands.map((b) => (
            <a key={b.id} href={`#${b.id}`}>
              {b.name}
            </a>
          ))}
        </div>
      </section>

      {/* SECTIONS */}
      {brands.map((b) => (
        <section className="nhk-home-section" id={b.id} key={b.id}>
          <div className="nhk-home-heading">
            <span>NHK · {b.name}</span>
            <h2>{b.title}</h2>
            <p>{b.tagline}</p>
          </div>

          <div className="nhk-home-grid">
            {b.items.map((key) => {
              const p = products[key];
              const sold = isSoldOut(p);
              const photo = p.colors[0].images[0];
              return (
                <article className={`nhk-home-card ${sold ? "sold" : ""}`} key={key}>
                  <div className="nhk-home-img">
                    {photo && <img src={photo} alt={p.name} />}
                    {sold && <div className="nhk-home-sold-badge">SOLD OUT</div>}
                  </div>

                  <div className="nhk-home-content">
                    <span>{p.brand} {p.series}</span>
                    <h3>{p.name}</h3>
                    <p>{p.colors.map((c) => c.name).join("  |  ")}</p>

                    {p.badges && (
                      <div className="nhk-home-chips">
                        {p.badges.slice(0, 2).map((t) => (
                          <i key={t}>{t}</i>
                        ))}
                      </div>
                    )}

                    <div className="nhk-home-bottom">
                      <strong>{p.price}</strong>
                      {sold ? (
                        <span className="nhk-home-view off">SOLD OUT</span>
                      ) : (
                        <Link to={p.path} className="nhk-home-view">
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
