import "./Pants.css";
import { Link } from "react-router-dom";

import SNMbw from "../../../assets/SNMbw.png";

/* ================= DAINESE ================= */
import Drake from "../../../assets/Pants/DaineseDrake1.jpeg";

/* ================= RYNOX ================= */
import AirGT from "../../../assets/Pants/RynoxAirGT1.jpeg";
import Tornado from "../../../assets/Pants/RynoxTornado1.jpeg";

/* ================= DSG ================= */
import RacePro from "../../../assets/Pants/DSGRacePro1.jpeg";
import Apex from "../../../assets/Pants/DSGApexAirFlow1.jpeg";

/* ================= SOLACE ================= */
import IonAir from "../../../assets/Pants/SolaceIonAir1.jpeg";
import CoolPro from "../../../assets/Pants/SolaceCoolPro1.png";
import S30 from "../../../assets/Pants/SolaceS30Pant1.jpeg";

const brands = [
  {
    title: "DAINESE",
    products: [
      {
        name: "DRAKE 2 AIR TEX",
        type: "VENTILATED TOURING",
        price: "₹34,000",
        image: Drake,
        path: "/pants/dainese-drake-2-air-tex",
      },
    ],
  },

  {
    title: "RYNOX",
    products: [
      {
        name: "AIR GT",
        type: "SUMMER TOURING",
        price: "₹6,150",
        image: AirGT,
        path: "/pants/rynox-air-gt",
      },
      {
        name: "TORNADO PRO 4",
        type: "ALL WEATHER TOURING",
        price: "₹8,800",
        image: Tornado,
        path: "/pants/rynox-tornado-pro",
      },
    ],
  },

  {
    title: "DSG",
    products: [
      {
        name: "RACE PRO V2",
        type: "SPORT PERFORMANCE",
        price: "₹11,499",
        image: RacePro,
        path: "/pants/dsg-race-pro-v2",
      },
      {
        name: "APEX AIR FLOW",
        type: "HOT WEATHER MESH",
        price: "₹7,750",
        image: Apex,
        path: "/pants/dsg-apex-air-flow",
      },
    ],
  },

  {
    title: "SOLACE",
    products: [
      {
        name: "ION AIR V3",
        type: "HOT WEATHER TOURING",
        price: "₹7,649",
        image: IonAir,
        path: "/pants/solace-ion-air",
      },
      {
        name: "COOLPRO V3",
        type: "PREMIUM MESH TOURING",
        price: "₹10,549",
        image: CoolPro,
        path: "/pants/solace-coolpro",
      },
      {
        name: "S30 PANT V3",
        type: "4 SEASON TOURING",
        price: "₹8,499",
        image: S30,
        path: "/pants/solace-s30",
      },
    ],
  },
];

export default function Pants() {
  return (
    <section
      className="pants-page"
      style={{ backgroundImage: `url(${SNMbw})` }}
    >
      <div className="pants-overlay"></div>

      <div className="pants-container">
        {/* Heading */}

        <div className="pants-heading">
          <span className="pants-label">SNM MOTOVERSE</span>

          <div className="title-row">
            <span></span>
            <h2>PREMIUM RIDING PANTS</h2>
            <span></span>
          </div>

          <p>
            Premium riding pants for touring, adventure and street riding from
            Dainese, Rynox, DSG and Solace.
          </p>
        </div>

        {/* Brand Sections */}

        {brands.map((brand) => (
          <div className="brand-block" key={brand.title}>
            <div className="brand-title">
              <h3>{brand.title}</h3>
              <div className="brand-line"></div>
            </div>

            <div className="pants-grid">
              {brand.products.map((pant) => (
                <article className="pant-card" key={pant.name}>
                  <div className="pant-image">
                    <img
                      src={pant.image}
                      alt={pant.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="pant-content">
                    <span className="pant-brand">{brand.title}</span>

                    <h4>{pant.name}</h4>

                    <p>{pant.type}</p>

                    <div className="card-divider"></div>

                    <div className="pant-footer">
                      <strong>{pant.price}</strong>

                      <Link
                        to={pant.path}
                        className="pant-btn"
                      >
                        VIEW →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

