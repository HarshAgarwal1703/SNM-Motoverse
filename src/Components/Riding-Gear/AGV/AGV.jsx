import { Link } from "react-router-dom";
import { agvProducts } from "./agvData";
import "./AGV.css";

export default function AGV() {
  return (
    <section className="agv-section">
      <div className="agv-overlay" />

      <div className="agv-heading">
        <span className="agv-label">AGV HELMETS</span>
        <div className="agv-title-row">
          <span className="agv-line" />
          <h2>AGV HELMET COLLECTION</h2>
          <span className="agv-line" />
        </div>
        <p className="agv-subtitle">
          Precision engineering. Italian racing heritage. Built for every ride.
        </p>
      </div>

      <div className="agv-grid">
        {agvProducts.map((product) => {
          const cardImage = product.colors?.[0]?.images?.[1] ?? product.colors?.[0]?.images?.[0];

          return (
            <article className="agv-card" key={product.id}>
              <Link
                to={product.path}
                className="agv-card-image-link"
                aria-label={`View ${product.name}`}
              >
                <div className="agv-image">
                  <img
                    src={cardImage}
                    alt={`${product.name} ${product.variant}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </Link>

              <div className="agv-content">
                <span className="brand">AGV HELMETS · {product.model}</span>
                <h3>{product.name}</h3>
                <p className="variant">{product.variant}</p>
                <div className="divider" />
                <div className="agv-bottom">
                  <strong>{product.price}</strong>
                  <Link to={product.path} className="view-btn">
                    VIEW DETAILS →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
