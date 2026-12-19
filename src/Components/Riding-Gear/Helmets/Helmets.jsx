
import "./Helmets.css";
import { Link } from "react-router-dom";

// ================= NHK =================
import { products as nhkProducts } from "../NHK/nhkData";

// ================= LS2 =================
import StreamBY2 from "../../../assets/LS2-Helmets/StreamBY2.jpg";
import PioneerYellow2 from "../../../assets/LS2-Helmets/PioneerYellow2.jpg";
import StormSilver2 from "../../../assets/LS2-Helmets/StormSilver2.jpg";
import StormBlack2 from "../../../assets/LS2-Helmets/StormBlack2.jpg";
import StormGreen2 from "../../../assets/LS2-Helmets/StormGreen2.jpg";
import VectorWhite2 from "../../../assets/LS2-Helmets/VectorWhite2.jpg";
import Godzilla3 from "../../../assets/LS2-Helmets/Godzilla3.jpg";
import AdvantX2 from "../../../assets/LS2-Helmets/AdvantX2.jpg";

// ================= AGV =================
import LapMattgrey2 from "../../../assets/AGV-Helmets/LapMattgrey2.png";
import Lion2 from "../../../assets/AGV-Helmets/Lion2.jpg";
import Gladiator2 from "../../../assets/AGV-Helmets/Gladiator2.jpg";
import Lyzard2 from "../../../assets/AGV-Helmets/Lyzard2.png";
import Soleluna2 from "../../../assets/AGV-Helmets/Soleluna2.jpg";
import Bezzecchi2 from "../../../assets/AGV-Helmets/Bezzecchi2.jpg";
import FastlapBlack2 from "../../../assets/AGV-Helmets/FastlapBlack2.jpg";
import FastlapBlue2 from "../../../assets/AGV-Helmets/FastlapBlue2.png";
import RossiW2 from "../../../assets/AGV-Helmets/RossiW2.jpg";

// ================= AGV DATA =================
const agvProducts = [
  {
    name: "K1S LAP MATTE GREY",
    variant: "BLACK / GREY / RED",
    price: "₹25,500",
    image: LapMattgrey2,
    path: "/agv/k1s-lap-matte-grey",
  },
  {
    name: "K1S LION",
    variant: "BLACK / RED / WHITE",
    price: "₹25,500",
    image: Lion2,
    path: "/agv/k1s-lion",
  },
  {
    name: "K1S GLADIATOR",
    variant: "BLACK / GOLD / RED",
    price: "₹25,500",
    image: Gladiator2,
    path: "/agv/k1s-gladiator",
  },
  {
    name: "K1S LYZARD",
    variant: "BLACK / GREY / RED",
    price: "₹25,500",
    image: Lyzard2,
    path: "/agv/k1s-lyzard",
  },
  {
    name: "SOLELUNA 2018",
    variant: "MATTE",
    price: "₹29,500",
    image: Soleluna2,
    path: "/agv/soleluna-2018",
  },
  {
    name: "BEZZECCHI",
    variant: "SPECIAL EDITION",
    price: "₹25,500",
    image: Bezzecchi2,
    path: "/agv/bezzecchi",
  },
  {
    name: "FASTLAP",
    variant: "BLACK / GREY / RED",
    price: "₹25,500",
    image: FastlapBlack2,
    path: "/agv/fastlap-black",
  },
  {
    name: "FASTLAP",
    variant: "BLACK / RED / BLUE",
    price: "₹25,500",
    image: FastlapBlue2,
    path: "/agv/fastlap-blue",
  },
  {
    name: "ROSSI WINTER TEST",
    variant: "LIMITED EDITION",
    price: "₹29,500",
    image: RossiW2,
    path: "/agv/rossi-winter-test",
  },
];

// ================= LS2 DATA =================
const ls2Products = [
  {
    name: "LS2 STREAM II",
    color: "BLACK / YELLOW",
    price: "₹7,300",
    image: StreamBY2,
    available: true,
    link: "/ls2/stream-ii",
  },
  {
    name: "LS2 MX436 PIONEER II",
    color: "RANGIHI-V1S YELLOW",
    price: "₹9,850",
    image: PioneerYellow2,
    available: true,
    link: "/ls2/pioneer-ii",
  },
  {
    name: "LS2 FF800 STORM II",
    color: "SPRINTER M SILVER",
    price: "₹11,300",
    image: StormSilver2,
    available: true,
    link: "/ls2/storm-ii-silver",
  },
  {
    name: "LS2 FF800 STORM II",
    color: "SOLID GLOSS BLACK",
    price: "₹11,300",
    image: StormBlack2,
    available: true,
    link: "/ls2/storm-ii-black",
  },
  {
    name: "LS2 FF811 VECTOR II",
    color: "WHITE FLUO RED",
    price: "₹19,500",
    image: VectorWhite2,
    available: true,
    link: "/ls2/vector-ii",
  },
  {
    name: "LS2 FF800 STORM II",
    color: "BLUE / HI-VIZ YELLOW",
    price: "₹19,500",
    image: StormGreen2,
    available: false,
    link: "/ls2/storm-ii-green",
  },
  {
    name: "LS2 GODZILLA EVO",
    color: "RED",
    price: "₹10,500",
    image: Godzilla3,
    available: true,
    link: "/ls2/godzilla-evo",
  },
  {
    name: "LS2 FF901 ADVANT X",
    color: "CARBON BLACK",
    price: "₹41,000",
    image: AdvantX2,
    available: true,
    link: "/ls2/advant-x",
  },
];

const nhkList = Object.values(nhkProducts);

export default function Helmets() {
  return (
    <section className="helmets-page">

      {/* HERO HEADING */}
      <section className="helmet-hero">

        <span className="helmet-tag">
          SNM MOTOVERSE
        </span>

        <h1>PREMIUM HELMET COLLECTION</h1>

        <div className="helmet-line"></div>

        <p>
          Discover the finest selection of AGV, LS2 and NHK helmets engineered for
          maximum safety, everyday comfort and racing performance.
        </p>

        <div className="helmets-jump">
          <a href="#agv">AGV</a>
          <a href="#ls2">LS2</a>
          <a href="#nhk">NHK</a>
        </div>

      </section>

      {/* ================= AGV ================= */}
      <section className="helmets-section" id="agv">

        <div className="section-heading">
          <span>AGV HELMETS</span>
          <h2>AGV HELMET COLLECTION</h2>
          <p>
            Italian racing heritage. Premium protection. Built for every ride.
          </p>
        </div>

        <div className="agv-grid">

          {agvProducts.map((h) => (
            <article className="agv-card" key={h.name + h.variant}>

              <div className="agv-img">
                <img
                  src={h.image}
                  alt={h.name}
                  loading="lazy"
                />
              </div>

              <div className="agv-content">

                <span>AGV HELMETS</span>

                <h3>{h.name}</h3>

                <p>{h.variant}</p>

                <div className="bottom">
                  <strong>{h.price}</strong>

                  <Link to={h.path} className="view">
                    VIEW →
                  </Link>
                </div>

              </div>
            </article>
          ))}

        </div>
      </section>

      {/* ================= LS2 ================= */}
      <section className="helmets-section" id="ls2">

        <div className="section-heading">
          <span>LS2 HELMETS</span>
          <h2>LS2 HELMET COLLECTION</h2>
          <p>
            Premium protection. Racing performance. Everyday comfort.
          </p>
        </div>

        <div className="ls2-grid">

          {ls2Products.map((p) => (
            <article
              className={`ls2-card ${!p.available ? "sold" : ""}`}
              key={p.name + p.color}
            >

              <div className="ls2-img">

                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                />

                {!p.available && (
                  <div className="sold-badge">
                    SOLD OUT
                  </div>
                )}

              </div>

              <div className="ls2-content">

                <span>LS2 HELMETS</span>

                <h3>{p.name}</h3>

                <p>{p.color}</p>

                <div className="bottom">
                  <strong>{p.price}</strong>

                  <Link to={p.link} className="view">
                    {p.available ? "VIEW →" : "SOLD OUT"}
                  </Link>
                </div>

              </div>
            </article>
          ))}

        </div>
      </section>

      {/* ================= NHK ================= */}
      <section className="helmets-section" id="nhk">

        <div className="section-heading">
          <span>NHK HELMETS</span>
          <h2>NHK HELMET COLLECTION</h2>
          <p>
            Race-inspired graphics. Dual visor comfort. Made for the street.
          </p>
        </div>

        <div className="ls2-grid">

          {nhkList.map((p) => {

            const soldOut = p.colors.every(
              (c) => c.available.length === 0
            );

            return (
              <article className="ls2-card" key={p.path}>

                <div className="ls2-img">

                  <img
                    src={p.colors[0].images[1] || p.colors[0].images[0]}
                    alt={p.name}
                    loading="lazy"
                  />

                  {soldOut && (
                    <div className="sold-badge">
                      SOLD OUT
                    </div>
                  )}

                </div>

                <div className="ls2-content">

                  <span>NHK HELMETS</span>

                  <h3>{p.name}</h3>

                  <p>{p.colors[0].name}</p>

                  <div className="bottom">
                    <strong>{p.price}</strong>

                    <Link to={p.path} className="view">
                      {soldOut ? "SOLD OUT" : "VIEW →"}
                    </Link>
                  </div>

                </div>

              </article>
            );
          })}

        </div>
      </section>

    </section>
  );
}
