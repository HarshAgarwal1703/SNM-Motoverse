import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// Runs "update" on every scroll / resize, at most once per frame
function useOnScroll(update) {
  useEffect(() => {
    let frame = 0;
    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    run();
    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", run);
      window.removeEventListener("resize", run);
    };
  });
}

/* ---------- Progress bar, reveal on scroll, back to top ---------- */
export function ScrollExtras() {
  const bar = useRef(null);
  const top = useRef(null);

  useOnScroll(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    top.current?.classList.toggle("show", window.scrollY > 900);
  });

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const blocks = document.querySelectorAll(
      ".products-page .shop-block, .products-page .why-snm-section, .products-page .reviews-section, .products-page .ride-gallery-section, .products-page .visit-store-section"
    );
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            watcher.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    blocks.forEach((b) => {
      b.classList.add("reveal");
      watcher.observe(b);
    });
    return () => watcher.disconnect();
  }, []);

  return (
    <>
      <div className="scroll-progress" ref={bar} />
      <button
        type="button"
        ref={top}
        className="back-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}

/* ---------- Products revolving in a diagonal circle ---------- */
export function ScrollOrbit({ items }) {
  const section = useRef(null);
  const cards = useRef([]);

  useOnScroll(() => {
    const el = section.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const travel = box.height - window.innerHeight;
    const progress = Math.min(1, Math.max(0, -box.top / travel));

    const phone = window.innerWidth <= 600;
    const rx = phone ? window.innerWidth * 0.36 : Math.min(window.innerWidth * 0.36, 540);
    const ry = phone ? window.innerHeight * 0.15 : Math.min(window.innerHeight * 0.2, 180);
    const tilt = ((phone ? -38 : -22) * Math.PI) / 180;

    cards.current.forEach((card, i) => {
      if (!card) return;
      const angle = (i / items.length) * Math.PI * 2 + progress * Math.PI * 2;
      const x = Math.cos(angle) * rx;
      const y = Math.sin(angle) * ry;
      const depth = (Math.sin(angle) + 1) / 2; // 0 = back, 1 = front
      const dx = x * Math.cos(tilt) - y * Math.sin(tilt);
      const dy = x * Math.sin(tilt) + y * Math.cos(tilt);
      card.style.transform = `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${0.6 + depth * 0.55})`;
      card.style.zIndex = Math.round(depth * 100);
      card.style.opacity = 0.45 + depth * 0.55;
    });
  });

  return (
    <section className="orbit" ref={section}>
      <div className="orbit-stage">
        <div className="orbit-title">
          <span>KEEP SCROLLING</span>
          <h2>GEAR IN ORBIT</h2>
        </div>
        <div className="orbit-ring">
          {items.map((p, i) => (
            <Link key={p.path} to={p.path} className="orbit-card" ref={(el) => (cards.current[i] = el)}>
              <img src={p.image} alt={p.name} />
              <b>{p.name}</b>
              <small>{p.price || "SEE PRICE"}</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Two rows that slide sideways as you scroll ---------- */
export function ScrollStrips({ items }) {
  const section = useRef(null);
  const rows = useRef([]);

  useOnScroll(() => {
    const el = section.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (window.innerHeight - box.top) / (window.innerHeight + box.height)));
    rows.current.forEach((row, i) => {
      if (!row) return;
      const extra = Math.max(0, row.scrollWidth - el.clientWidth);
      row.style.transform = `translateX(${-extra * (i === 0 ? progress : 1 - progress)}px)`;
    });
  });

  const half = Math.ceil(items.length / 2);
  return (
    <section className="strips" ref={section}>
      <div className="shop-heading">
        <span>EVERY BRAND · ONE STORE</span>
        <h2>ROLLING COLLECTION</h2>
      </div>
      {[items.slice(0, half), items.slice(half)].map((list, r) => (
        <div className="strip-window" key={r}>
          <div className="strip-row" ref={(el) => (rows.current[r] = el)}>
            {list.map((p) => (
              <Link key={p.path} to={p.path} className="strip-card">
                {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <span className="strip-none">SNM</span>}
                <div>
                  <small>{p.name.split(" ")[0]}</small>
                  <b>{p.name}</b>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
