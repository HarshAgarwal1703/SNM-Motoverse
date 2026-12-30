import "./Jackets.css";
import JacketCard from "./JacketCard";
import { brands, products } from "./jacketsData";

export default function Jackets() {
  return (
    <section className="jackets-page">
      <section className="jackets-hero">
        <span className="jackets-tag">SNM MOTOVERSE</span>
        <h1>RIDING JACKET COLLECTION</h1>
        <div className="jackets-line"></div>
        <p>
          Jackets from Dainese, Rynox, DSG, BBG, Lone Ranger and Scala for summer commutes,
          long tours and sport riding.
        </p>
        <div className="jackets-jump">
          {brands.map((b) => (
            <a key={b.id} href={`#${b.id}`}>{b.name}</a>
          ))}
        </div>
      </section>

      {brands.map((b) => (
        <section className="jackets-section" id={b.id} key={b.id}>
          <div className="jackets-heading">
            <span>{b.name}</span>
            <h2>{b.title}</h2>
            <p>{b.tagline}</p>
          </div>
          <div className="jackets-grid">
            {b.items.map((key) => (
              <JacketCard key={key} product={products[key]} />
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
