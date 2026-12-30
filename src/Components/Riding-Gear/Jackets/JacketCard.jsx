import { Link } from "react-router-dom";

export const isSoldOut = (p) =>
  p.colors.every((c) => Array.isArray(c.available) && c.available.length === 0);

export default function JacketCard({ product: p }) {
  const sold = isSoldOut(p);
  const cover = p.colors.find((c) => c.images.length)?.images[0];

  return (
    <article className={`jackets-card ${sold ? "sold" : ""}`}>
      <Link to={p.path} className="jackets-img" aria-label={p.name}>
        {cover ? <img src={cover} alt={p.name} loading="lazy" /> : <span>Photo coming soon</span>}
        {sold && <div className="jackets-sold-badge">SOLD OUT</div>}
      </Link>

      <div className="jackets-content">
        <span>{p.brand} JACKETS</span>
        <h3>{p.name}</h3>
        <p>{p.colors.map((c) => c.name).join("  |  ")}</p>
        <div className="jackets-chips">
          {p.badges.slice(0, 2).map((t) => (
            <i key={t}>{t}</i>
          ))}
        </div>
        <div className="jackets-bottom">
          <strong>{p.price}</strong>
          <Link to={p.path} className="jackets-view">VIEW →</Link>
        </div>
      </div>
    </article>
  );
}
