import "./Products.css";
import { nhkRoutes } from "../Riding-Gear/NHK/nhkRoutes";
import { ScrollExtras, ScrollOrbit, ScrollStrips } from "./ShopFX";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { products as jackets } from "../Riding-Gear/Jackets/jacketsData";
import { products as boots } from "../Riding-Gear/Boots/bootsData";

// Banners
import dainese2 from "../../assets/Dainese2.png";
import agv1 from "../../assets/agv1.png";

// AGV helmet photos
import agvLapMatt from "../../assets/AGV-Helmets/LapMattgrey1.png";
import agvLion from "../../assets/AGV-Helmets/Lion1.jpg";
import agvGladiator from "../../assets/AGV-Helmets/Gladiator1.jpg";
import agvLyzard from "../../assets/AGV-Helmets/Lyzard1.png";
import agvSoleluna from "../../assets/AGV-Helmets/Soleluna1.jpg";
import agvBezzecchi from "../../assets/AGV-Helmets/Bezzecchi1.jpg";
import agvFastlapBlack from "../../assets/AGV-Helmets/FastlapBlack1.jpg";
import agvFastlapBlue from "../../assets/AGV-Helmets/FastlapBlue1.jpg";
import agvRossi from "../../assets/AGV-Helmets/RossiW1.jpg";

// LS2 helmet photos
import ls2Stream from "../../assets/LS2-Helmets/StreamBY2.jpg";
import ls2Pioneer from "../../assets/LS2-Helmets/PioneerYellow2.jpg";
import ls2StormSilver from "../../assets/LS2-Helmets/StormSilver2.jpg";
import ls2StormBlack from "../../assets/LS2-Helmets/StormBlack2.jpg";
import ls2Vector from "../../assets/LS2-Helmets/VectorWhite2.jpg";
import ls2StormGreen from "../../assets/LS2-Helmets/StormGreen2.jpg";
import ls2Godzilla from "../../assets/LS2-Helmets/Godzilla2.jpg";
import ls2Advant from "../../assets/LS2-Helmets/AdvantX2.jpg";

// =========================================================
// BRAND LOGOS
// =========================================================

const brandFiles = import.meta.glob(
  "../../assets/brands/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// =========================================================
// GET BRAND IMAGE
// =========================================================

const getBrandImage = (brandName) => {
  const entry = Object.entries(brandFiles).find(
    ([path]) => {
      const fileName = path
        .split("/")
        .pop()
        .split(".")[0];

      return (
        fileName.toLowerCase() ===
        brandName.toLowerCase()
      );
    }
  );

  return entry ? entry[1] : "";
};

// =========================================================
// BRAND LOGOS
// =========================================================

const brandPhotos = [
  {
    name: "AGV",
    image: getBrandImage("agv"),
  },

  {
    name: "DAINESE",
    image: getBrandImage("Dainese-3"),
  },
  
  {
    name: "DSG",
    image: getBrandImage("DSG"),
  },

  {
    name: "LS2",
    image: getBrandImage("LS2"),
  },

  {
    name: "MT HELMETS",
    image: getBrandImage("MT"),
  },

  {
    name: "NHK",
    image: getBrandImage("NHK"),
  },

  {
    name: "RAIDA",
    image: getBrandImage("Raida"),
  },

  {
    name: "REISE",
    image: getBrandImage("reise"),
  },

  {
    name: "RYNOX",
    image: getBrandImage("Rynox"),
  }
];

// =========================================================
// REAL PRODUCTS
// Jackets and boots come from their data files (name, price, photo).
// Helmets and pants: type a price into "price" to show it on the card.
// =========================================================
const fromData = (p, kind, badge = "") => ({
  name: p.name,
  type: kind,
  price: p.price,
  path: p.path,
  image: p.colors.find((c) => c.images?.length)?.images[0],
  badge,
});

const helmet = (name, path, image, badge = "", price = "") => ({
  name, path, image, badge, price, type: "Full-face helmet",
});

const pant = (name, slug, file = slug, price = "") => ({
  name,
  price,
  badge: "",
  type: "Riding pants",
  path: `/pants/${slug}`,
  image: `/images/pants/${file}.jpg`,
});

const helmets = [
  helmet("AGV K1S GLADIATOR", "/agv/k1s-gladiator", agvGladiator),
  helmet("AGV K1S LION", "/agv/k1s-lion", agvLion),
  helmet("LS2 FF901 ADVANT X", "/ls2/advant-x", ls2Advant),
  helmet("LS2 STREAM II", "/ls2/stream-ii", ls2Stream),
  helmet("AGV SOLELUNA 2018", "/agv/soleluna-2018", agvSoleluna),
  helmet("LS2 GODZILLA EVO", "/ls2/godzilla-evo", ls2Godzilla),
  helmet("AGV BEZZECCHI", "/agv/bezzecchi", agvBezzecchi),
  helmet("LS2 PIONEER II", "/ls2/pioneer-ii", ls2Pioneer),
  helmet("AGV K1S LAP MATTE GREY", "/agv/k1s-lap-matte-grey", agvLapMatt),
  helmet("LS2 STORM II SILVER", "/ls2/storm-ii-silver", ls2StormSilver),
  helmet("AGV K1S LYZARD", "/agv/k1s-lyzard", agvLyzard),
  helmet("LS2 STORM II BLACK", "/ls2/storm-ii-black", ls2StormBlack),
  helmet("AGV FASTLAP BLACK", "/agv/fastlap-black", agvFastlapBlack),
  helmet("LS2 VECTOR II", "/ls2/vector-ii", ls2Vector),
  helmet("AGV FASTLAP BLUE", "/agv/fastlap-blue", agvFastlapBlue),
  helmet("LS2 STORM II GREEN", "/ls2/storm-ii-green", ls2StormGreen),
  helmet("AGV ROSSI WINTER TEST", "/agv/rossi-winter-test", agvRossi),
];

const pants = [
  pant("DAINESE DRAKE 2 AIR TEX", "dainese-drake-2-air-tex"),
  pant("RYNOX AIR GT PANT", "rynox-air-gt"),
  pant("SOLACE COOLPRO V3", "solace-coolpro"),
  pant("DSG APEX AIR FLOW", "dsg-apex-air-flow"),
  pant("RYNOX RACE PRO V2", "dsg-race-pro-v2", "rynox-race-pro-v2"),
  pant("RYNOX TORNADO PRO 4 PANT", "rynox-tornado-pro"),
  pant("SOLACE ION AIR V3", "solace-ion-air"),
  pant("SOLACE S30 V3", "solace-s30"),
];

// ---------------- NHK helmets (built from your NHK routes) ----------------
// If a card shows "NHK" instead of a photo, add its photo here:
//   "route-name": "FileName.jpg"
const NHK_PHOTOS = {};

const nhkFiles = import.meta.glob(
  ["../../assets/*{NHK,Nhk,nhk}*/**/*.{jpg,JPG,jpeg,png,webp}", "../../assets/{NHK,Nhk,nhk}*.{jpg,JPG,jpeg,png,webp}"],
  { eager: true, import: "default" }
);

const plain = (text) =>
  text.toLowerCase().replace(/\.[a-z]+$/, "").replace(/nhk|helmet|\d+$/g, "").replace(/[^a-z0-9]/g, "");

const nhkPhoto = (slug) => {
  const files = Object.keys(nhkFiles).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const name = (path) => path.split("/").pop();
  const hit = NHK_PHOTOS[slug]
    ? files.find((f) => name(f) === NHK_PHOTOS[slug])
    : files.find((f) => plain(name(f)) === plain(slug)); // exact names only, so no wrong photos
  return nhkFiles[hit];
};

const nhkHelmets = nhkRoutes
  .filter((r) => r.path.split("/").filter(Boolean).length > 1)
  .map((r) => {
    const slug = r.path.split("/").filter(Boolean).pop();
    const title = slug.replace(/-/g, " ").toUpperCase().replace(/^NHK /, "");
    return helmet(`NHK ${title}`, r.path, nhkPhoto(slug));
  });

// ---------------- Every product is shown only ONCE ----------------
const allJackets = Object.values(jackets).map((p) => fromData(p, "Riding jacket"));
const allBoots = Object.values(boots).map((p) => fromData(p, "Riding boots"));

const used = new Set();
const take = (list, count, badge = "") =>
  list
    .filter((p) => !used.has(p.path))
    .slice(0, count)
    .map((p) => {
      used.add(p.path);
      return { ...p, badge };
    });

const [helmetTile] = take(helmets.slice(-1), 1);
const [jacketTile] = take(allJackets.slice(-1), 1);
const [pantTile] = take(pants.slice(-1), 1);
const [bootTile] = take(allBoots.slice(-1), 1);

const featured = {
  Jackets: take(allJackets, 4),
  Helmets: take(helmets, 4),
  Boots: take(allBoots, 4),
  Pants: take(pants, 4),
};

const orbitItems = [...take(allJackets, 3), ...take(helmets, 3), ...take(allBoots, 2)];
const newArrivals = [...take(allJackets, 2, "NEW"), ...take(helmets, 2, "NEW")];
const favouriteProducts = [
  ...take(helmets, 2, "FAVOURITE"),
  ...take(allJackets, 1, "FAVOURITE"),
  ...take(allBoots, 1, "FAVOURITE"),
];
const stripItems = take([...allJackets, ...helmets, ...allBoots, ...pants], 99);

const ask = (item) =>
  `https://wa.me/917003982332?text=${encodeURIComponent(`Hi SNM, I want to know about ${item}.`)}`;

const categories = [
  { name: "HELMETS", subtitle: "AGV, LS2, NHK", image: helmetTile.image, link: "/helmets" },
  { name: "JACKETS", subtitle: "Mesh, touring, sport", image: jacketTile.image, link: "/jackets" },
  { name: "PANTS", subtitle: "Riding pants", image: pantTile.image, link: "/pants" },
  { name: "BOOTS", subtitle: "Street & touring", image: bootTile.image, link: "/boots" },
  { name: "GLOVES", subtitle: "Ask us in store", id: "gloves", link: ask("riding gloves") },
  { name: "ACCESSORIES", subtitle: "Bags & guards", id: "accessories", link: ask("riding accessories") },
];

// Quick jump buttons under the strip
const jumps = [
  ["Categories", "riding-gear"], ["Featured", "premium-gear"], ["NHK", "nhk"],
  ["New", "new-arrivals"], ["Favourites", "best-sellers"], ["Visit us", "contact"],
];

// =========================================================
// GOOGLE REVIEWS
// =========================================================

const reviews = [
  {
    name: "Rahul M.",
    location: "Kolkata",
    rating: "★★★★★",
    text:
      "Great collection and genuine products. The helmet arrived perfectly packed and the staff was very helpful.",
  },

  {
    name: "Arjun S.",
    location: "Kolkata",
    rating: "★★★★★",
    text:
      "Very helpful staff and authentic gear. Highly recommended for riders looking for premium riding equipment.",
  },

  {
    name: "Priya K.",
    location: "Kolkata",
    rating: "★★★★★",
    text:
      "Amazing variety of helmets and jackets. Best riding store in Kolkata with great service.",
  },
];

// A card for one real product
function ProductCard({ product }) {
  return (
    <Link to={product.path} className="shop-card">
      {product.badge && <span className="shop-badge">{product.badge}</span>}
      <div className="shop-card-photo">
        <span className="shop-card-fallback">SNM</span>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        )}
      </div>
      <div className="shop-card-info">
        <p>{product.type}</p>
        <h3>{product.name}</h3>
        <div className="shop-card-row">
          <strong>{product.price || "SEE PRICE"}</strong>
          <span>VIEW →</span>
        </div>
      </div>
    </Link>
  );
}

function Heading({ kicker, title }) {
  return (
    <div className="shop-heading">
      <span>{kicker}</span>
      <h2>{title}</h2>
    </div>
  );
}

function BrandMarquee() {
  const track = useRef(null);
  const offset = useRef(0);
  const gesture = useRef(null);
  const resumeAt = useRef(0);
  const [paused, setPaused] = useState(false);

  const paint = () => {
    const el = track.current;
    if (!el) return;
    const period = el.children[brandPhotos.length]?.offsetLeft - el.children[0]?.offsetLeft;
    if (!(period > 0)) return;
    offset.current = ((offset.current % period) + period) % period;
    el.style.transform = `translate3d(${-offset.current}px, 0, 0)`;
  };

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame, last = 0;
    const tick = (now) => {
      const dt = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (!paused && !motion.matches && !gesture.current && now >= resumeAt.current) {
        offset.current += dt * 0.06;
        paint();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const resize = new ResizeObserver(paint);
    if (track.current) resize.observe(track.current);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); };
  }, [paused]);

  const finish = () => {
    gesture.current = null;
    resumeAt.current = performance.now() + 900;
  };

  return (
    <>
      <div className="brand-marquee-wrapper" tabIndex={0}
        role="region" aria-label="Brand logos. Swipe or use left and right arrow keys."
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          gesture.current = { id: e.pointerId, x: e.clientX };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const g = gesture.current;
          if (!g || g.id !== e.pointerId) return;
          offset.current += g.x - e.clientX;
          g.x = e.clientX;
          paint();
        }}
        onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          e.preventDefault();
          offset.current += e.key === 'ArrowRight' ? 160 : -160;
          paint();
          resumeAt.current = performance.now() + 900;
        }}>
        <div className="brand-marquee-track" ref={track}>
          {Array.from({ length: 4 }, () => brandPhotos).flat().map((brand, index) => (
            <div className="moving-brand-card" key={index} aria-hidden={index >= brandPhotos.length}>
              {brand.image && <img src={brand.image} alt={brand.name} draggable={false} />}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="brand-motion-toggle" onClick={() => setPaused(p => !p)}>
        {paused ? 'Resume logos' : 'Pause logos'}
      </button>
    </>
  );
}

function Products() {
  const [tab, setTab] = useState("Jackets");
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (event) => {
    event.preventDefault();

    const cleanEmail = subscriberEmail.trim();

    if (!cleanEmail) {
      setNewsletterStatus("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);
    setNewsletterStatus("");

    try {
      const formData = new URLSearchParams();
      formData.append("email", cleanEmail);

      await fetch(
        "https://script.google.com/macros/s/AKfycbxa309ntjJOW35CNsfSd2lTBve6l1v-df954xGoYmF0EyfV1GGcoYhiIDi-_XN3EtW6/exec",
        {
          method: "POST",
          mode: "no-cors",
          body: formData,
        }
      );

      // With no-cors, the browser cannot read Google's response.
      // This confirms the request was sent, not that the row was verified.
      setNewsletterStatus("Thanks for joining SNM MotoVerse!");
      setSubscriberEmail("");
    } catch (error) {
      console.error("Newsletter signup error:", error);
      setNewsletterStatus("Unable to submit right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="products-page" id="products">
      <ScrollExtras />

      {/* MOVING STRIP */}
      <div className="shop-ticker" aria-hidden="true">
        <div>
          {[0, 1].map((n) => (
            <span key={n}>
              AGV OFFICIAL DEALER ◆ DAINESE OFFICIAL DEALER ◆ HELMETS ◆ JACKETS ◆ BOOTS ◆ PANTS ◆ VISIT US IN LAKE GARDENS ◆&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* QUICK JUMP */}
      <nav className="shop-jump" aria-label="Jump to section">
        {jumps.map(([label, id]) => (
          <button key={id} type="button" onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}>
            {label}
          </button>
        ))}
      </nav>

      {/* CATEGORIES */}
      <section className="shop-block" id="riding-gear">
        <Heading kicker="PICK YOUR GEAR" title="SHOP BY CATEGORY" />
        <div className="shop-categories">
          {categories.map((c) => {
            const inner = (
              <>
                {c.image && <img src={c.image} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />}
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.subtitle}</p>
                </div>
              </>
            );
            return c.link.startsWith("/") ? (
              <Link key={c.name} to={c.link} className="shop-category">{inner}</Link>
            ) : (
              <a key={c.name} id={c.id} href={c.link} target="_blank" rel="noreferrer" className="shop-category plain">{inner}</a>
            );
          })}
        </div>
      </section>

      <ScrollOrbit items={orbitItems} />

      {/* OFFICIAL DEALERS */}
      <section className="shop-block">
        <Heading kicker="SNM MOTOVERSE IS AN OFFICIAL DEALER" title="DAINESE × AGV" />
        <div className="dealer-grid">
          {[
            { to: "/dainese", img: dainese2, name: "DAINESE", text: "Riding jackets and pants", cta: "EXPLORE DAINESE" },
            { to: "/agv", img: agv1, name: "AGV", text: "Racing and road helmets", cta: "VIEW HELMETS" },
          ].map((d) => (
            <Link key={d.name} to={d.to} className="dealer-banner">
              <img src={d.img} alt={d.name} />
              <div>
                <span className="dealer-tag">✓ OFFICIAL DEALER · SNM MOTOVERSE</span>
                <h3>{d.name}</h3>
                <p>{d.text}</p>
                <b>{d.cta} →</b>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="shop-block" id="premium-gear">
        <Heading kicker="GEAR BUILT FOR THE ROAD" title="FEATURED RIDING GEAR" />
        <div className="shop-tabs">
          {Object.keys(featured).map((name) => (
            <button key={name} type="button" className={tab === name ? "active" : ""} aria-pressed={tab === name} onClick={() => setTab(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="shop-grid">
          {featured[tab].map((p) => <ProductCard key={p.path} product={p} />)}
        </div>
        <Link to={`/${tab.toLowerCase()}`} className="shop-button">VIEW ALL {tab.toUpperCase()} →</Link>
      </section>

      {/* =====================================================
          SHOP BY BRAND
      ===================================================== */}

      <section className="brand-marquee-section">

        <div className="brand-marquee-heading">

          <span className="marquee-line"></span>

          <div>

            <span className="brand-small-title">
              PREMIUM BRANDS
            </span>

            <h2>
              SHOP BY BRAND
            </h2>

          </div>

          <span className="marquee-line"></span>

        </div>


        <BrandMarquee />

      </section>


      {/* =====================================================
          WHY RIDERS CHOOSE SNM
      ===================================================== */}

      <section className="why-snm-section">

        <div className="products-heading">

          <span className="heading-line"></span>

          <div className="heading-content">

            <h2>
              WHY RIDERS CHOOSE SNM MOTOVERSE
            </h2>

            <p className="products-description">
              Everything you need for a confident ride
            </p>

          </div>

          <span className="heading-line"></span>

        </div>


        <div className="why-snm-grid">

          <div className="why-card">

            <div className="why-icon">
              ✓
            </div>

            <div>

              <h3>
                AUTHENTIC PRODUCTS
              </h3>

              <p>
                100% genuine riding gear
              </p>

            </div>

          </div>


          <div className="why-card">

            <div className="why-icon">
              ◇
            </div>

            <div>

              <h3>
                TRUSTED BRANDS
              </h3>

              <p>
                Premium riding brands
              </p>

            </div>

          </div>


          <div className="why-card">

            <div className="why-icon">
              🚚
            </div>

            <div>

              <h3>
                FAST DELIVERY
              </h3>

              <p>
                Get your gear quickly
              </p>

            </div>

          </div>


          <div className="why-card">

            <div className="why-icon">
              ♟
            </div>

            <div>

              <h3>
                EXPERT ADVICE
              </h3>

              <p>
                Guidance from fellow riders
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* NHK */}
      <section className="shop-block" id="nhk">
        <Heading kicker={`${nhkHelmets.length} HELMETS`} title="NHK COLLECTION" />
        <div className="shop-grid nhk-grid">
          {nhkHelmets.map((p) => <ProductCard key={p.path} product={p} />)}
        </div>
      </section>

      <ScrollStrips items={stripItems} />

      {/* NEW ARRIVALS */}
      <section className="shop-block" id="new-arrivals">
        <Heading kicker="JUST LANDED" title="NEW ARRIVALS" />
        <div className="shop-grid">
          {newArrivals.map((p) => <ProductCard key={p.path} product={p} />)}
        </div>
      </section>

      {/* FAVOURITES */}
      <section className="shop-block" id="best-sellers">
        <Heading kicker="MOST LOVED BY RIDERS" title="RIDERS' FAVOURITES" />
        <div className="shop-grid">
          {favouriteProducts.map((p) => <ProductCard key={p.path} product={p} />)}
        </div>
      </section>

      {/* =====================================================
          ROAD IS WAITING CTA
      ===================================================== */}

      <section className="road-cta">

        <div className="road-cta-overlay">

          <span>
            GEAR UP. START THE ENGINE.
          </span>

          <h2>
            THE ROAD IS WAITING.
          </h2>

          <p>
            Make every ride count.
          </p>

          <a
            href="#riding-gear"
            className="road-button"
          >
            SHOP RIDING GEAR →
          </a>

        </div>

      </section>


      {/* =====================================================
          GOOGLE REVIEWS
      ===================================================== */}

      <section className="reviews-section">

        <div className="products-heading">

          <span className="heading-line"></span>

          <div className="heading-content">

            <span className="google-kicker">
              GOOGLE REVIEWS
            </span>

            <h2>
              WHAT RIDERS SAY
            </h2>

            <p className="products-description">
              Real experiences from the SNM riding community
            </p>

          </div>

          <span className="heading-line"></span>

        </div>


        <div className="google-rating">

          <strong>
            5.0
          </strong>

          <span>
            ★★★★★
          </span>

          <small>
            Based on Google Reviews
          </small>

        </div>


        <div className="reviews-grid">

          {reviews.map(
            (review, index) => (

              <div
                className="review-card"
                key={index}
              >

                <div className="review-top">

                  <div className="review-avatar">
                    {review.name.charAt(0)}
                  </div>

                  <div>

                    <h3>
                      {review.name}
                    </h3>

                    <small>
                      {review.location}
                    </small>

                  </div>

                  <span className="google-symbol">
                    G
                  </span>

                </div>


                <div className="review-stars">
                  {review.rating}
                </div>


                <p>
                  "{review.text}"
                </p>


                <span className="review-date">
                  Verified Google Review
                </span>

              </div>

            )
          )}

        </div>


        <div className="review-button-container">

          <a
            href="https://www.google.com/search?sca_esv=42c786bd57fb3a9a&hl=en-IN&q=SNM+motoverse+Reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="google-review-button"
          >
            READ MORE REVIEWS →
          </a>

        </div>

      </section>


      {/* =====================================================
          RIDE WITH SNM PHOTO GALLERY
      ===================================================== */}

      <section className="ride-gallery-section">

        <div className="gallery-heading">

          <div>

            <span>
              FOLLOW THE RIDE
            </span>

            <h2>
              RIDE WITH SNM
            </h2>

          </div>


          <a
            href="https://instagram.com/snm_motoverse"
            target="_blank"
            rel="noreferrer"
            className="instagram-button"
          >
            FOLLOW US ON INSTAGRAM →
          </a>

        </div>


      </section>


      {/* =====================================================
          VISIT STORE + GOOGLE MAP
      ===================================================== */}

      <section className="visit-store-section" id="contact">

        {/* ===================================================
            STORE INFORMATION
        =================================================== */}

        <div className="visit-store-content">

          <span className="visit-store-kicker">
            VISIT SNM MOTOVERSE
          </span>

          <h2>
            FIND US IN KOLKATA
          </h2>

          <p className="visit-store-description">
            Visit our store and explore premium motorcycle
            gear, helmets, jackets, pants, gloves and
            accessories in person.
          </p>


          {/* STORE ADDRESS */}

          <div className="store-detail">

            <div className="store-detail-icon">
              📍
            </div>

            <div>

              <strong>
                STORE ADDRESS
              </strong>

              <p>
                162/170, Lake Gardens
                <br />
                Kolkata, West Bengal
              </p>

            </div>

          </div>


          {/* PHONE */}

          <div className="store-detail">

            <div className="store-detail-icon">
              ☎
            </div>

            <div>

              <strong>
                CONTACT US
              </strong>

              <p>
                +91 70039 82332
              </p>

            </div>

          </div>


          {/* STORE BUTTONS */}

          <div className="store-buttons">

            <a
              href="https://www.google.com/maps/search/?api=1&query=SNM%20motoverse"
              target="_blank"
              rel="noopener noreferrer"
              className="store-button"
            >
              📍 GET DIRECTIONS →
            </a>


            <a
              href="tel:+917003982332"
              className="store-button secondary"
            >
              ☎ CALL US
            </a>

          </div>

        </div>


        {/* ===================================================
            GOOGLE MAP
        =================================================== */}

        <div className="store-map-wrapper">

          <div className="store-map-header">

            <div>

              <span>
                SNM MOTOVERSE
              </span>

              <h3>
                OUR LOCATION
              </h3>

            </div>

            <div className="map-location-dot">
              ●
            </div>

          </div>


          <div className="store-map">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.02288920527!2d88.3543244750756!3d22.503324379541148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02714aaa2e8a81%3A0x2c550a7adc57bdff!2sSNM%20motoverse!5e0!3m2!1sen!2sin!4v1790791865046!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="SNM Motoverse Location"
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          WHATSAPP STRIP
      ===================================================== */}

      <section className="whatsapp-strip">

        <div className="whatsapp-message">

          <div className="whatsapp-icon">
            W
          </div>

          <div>

            <strong>
              DON'T MISS THE NEXT RIDE
            </strong>

            <p>
              Get updates on new arrivals, launches and offers.
            </p>

          </div>

        </div>


        <form className="newsletter-box" onSubmit={handleNewsletterSubmit}>

          <input
            type="email"
            placeholder="Enter your email"
            aria-label="Enter your email"
            value={subscriberEmail}
            onChange={(event) => {
              setSubscriberEmail(event.target.value);
              setNewsletterStatus("");
            }}
            required
          />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "JOINING..." : "JOIN →"}
          </button>

          {newsletterStatus && (
            <p
              className="newsletter-status"
              role="status"
              aria-live="polite"
              style={{ width: "100%", margin: "8px 0 0" }}
            >
              {newsletterStatus}
            </p>
          )}

        </form>


        <div className="whatsapp-action">

          <div>

            <strong>
              GET RIDING GEAR UPDATES ON WHATSAPP
            </strong>

            <small>
              Chat with SNM Motoverse
            </small>

          </div>

          <a
            href="https://wa.me/917003982332"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
          >
            CHAT WITH US →
          </a>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="products-footer">

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand">

            <div className="footer-logo">

              SNM

              <span>
                MOTOVERSE
              </span>

            </div>


            <p className="footer-tagline">
              FROM A BIKER, FOR A BIKER.
            </p>


            <p className="footer-description">
              Premium motorcycle gear for riders
              who demand protection, performance
              and style.
            </p>


            <div className="footer-socials">

              <a href="https://instagram.com/snm_motoverse" aria-label="Instagram">
                ◎
              </a>

              <a href="#facebook">
                f
              </a>

              <a href="#youtube">
                ▶
              </a>

            </div>

          </div>


          {/* SHOP */}

          <div className="footer-column">

            <h3>
              SHOP
            </h3>

            <Link to="/helmets">
              Helmets
            </Link>

            <Link to="/jackets">
              Jackets
            </Link>

            <Link to="/pants">
              Pants
            </Link>

            <a href={ask("riding gloves")} target="_blank" rel="noreferrer">
              Gloves
            </a>

            <Link to="/boots">
              Boots
            </Link>

            <a href={ask("riding accessories")} target="_blank" rel="noreferrer">
              Accessories
            </a>

          </div>


          {/* BRANDS */}

          <div className="footer-column">

            <h3>
              BRANDS
            </h3>

            <Link to="/agv">
              AGV
            </Link>

            <Link to="/dainese">
              Dainese
            </Link>

            <a href={ask("Rynox gear")} target="_blank" rel="noreferrer">
              Rynox
            </a>

            <a href={ask("Solace gear")} target="_blank" rel="noreferrer">
              Solace
            </a>

            <a href={ask("LS2 helmets")} target="_blank" rel="noreferrer">
              LS2
            </a>

            <a href={ask("Axor helmets")} target="_blank" rel="noreferrer">
              Axor
            </a>

          </div>


          {/* HELP */}

          <div className="footer-column">

            <h3>
              HELP
            </h3>

            <a href="#contact">
              Contact Us
            </a>

            <a href="#faq">
              FAQs
            </a>

          </div>


          {/* STORE */}

          <div className="footer-column footer-store">

            <h3>
              STORE
            </h3>

            <p>

              <span className="footer-icon">
                ●
              </span>

              162/170, Lake Gardens
              <br />
              Kolkata, West Bengal

            </p>


            <p>

              <span className="footer-icon">
                ☎
              </span>

              +91 70039 82332

            </p>


            <p>

              <span className="footer-icon">
                ◷
              </span>

              Tue - Sat
              <br />
              10:00 AM - 8:00 PM

            </p>

          </div>

        </div>


        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <p>
            © 2026 SNM Motoverse. All Rights Reserved.
          </p>


          <div className="footer-bottom-links">

            <a href="#privacy">
              Privacy Policy
            </a>

            <span>
              |
            </span>

            <a href="#terms">
              Terms & Conditions
            </a>

          </div>

        </div>

      </footer>

    </section>
  );
}

export default Products;
