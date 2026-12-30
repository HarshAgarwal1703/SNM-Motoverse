import "../Riding-Gear/Jackets/Jackets.css";
import "./Dainese.css";
import { Link } from "react-router-dom";
import JacketCard from "../Riding-Gear/Jackets/JacketCard";
import { products as jackets } from "../Riding-Gear/Jackets/jacketsData";
import { products as boots } from "../Riding-Gear/Boots/bootsData";

// Any product with brand "DAINESE" in either data file appears here automatically
const onlyDainese = (list) => Object.values(list).filter((p) => p.brand === "DAINESE");

export default function Dainese() {
  const daineseJackets = onlyDainese(jackets);
  const daineseBoots = onlyDainese(boots);

  return (
    <main className="jackets-page dainese-page">
      <header className="dainese-hero">
        <h1>DAINESE</h1>
        <p>Italian riding gear at SNM Motoverse.</p>
        <nav>
          <a href="#dainese-jackets">Jackets</a>
          <a href="#dainese-boots">Boots</a>
        </nav>
      </header>

      <section className="dainese-section" id="dainese-jackets">
        <h2>Jackets</h2>
        <div className="jackets-grid">
          {daineseJackets.map((p) => (
            <JacketCard key={p.path} product={p} />
          ))}
        </div>
      </section>

      <section className="dainese-section" id="dainese-boots">
        <h2>Boots</h2>
        {daineseBoots.length ? (
          <div className="jackets-grid">
            {daineseBoots.map((p) => (
              <article className="jackets-card" key={p.path}>
                <Link to={p.path} className="jackets-img">
                  <img src={p.colors[0].images[0]} alt={p.name} />
                </Link>
                <div className="jackets-content">
                  <h3>{p.name}</h3>
                  <div className="jackets-bottom">
                    <strong>{p.price}</strong>
                    <Link to={p.path} className="jackets-view">VIEW →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="dainese-empty">
            <p>No Dainese boots are listed yet. Message us to check what we can arrange.</p>
            <a href="https://wa.me/917003982332?text=Hi%20SNM%2C%20do%20you%20have%20Dainese%20boots%3F" target="_blank" rel="noreferrer">
              Ask on WhatsApp
            </a>
            <Link to="/boots">See all boots</Link>
          </div>
        )}
      </section>
    </main>
  );
}
