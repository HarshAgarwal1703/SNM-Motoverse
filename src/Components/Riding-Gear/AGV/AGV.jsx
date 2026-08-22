import "./AGV.css";
import { Link } from "react-router-dom";

// Background
import SNMbw from "../../../assets/SNMbw.png";

// Helmet Images
import LapMattgrey2 from "../../../assets/AGV-Helmets/LapMattgrey2.png";
import Lion2 from "../../../assets/AGV-Helmets/Lion2.jpg";
import Gladiator2 from "../../../assets/AGV-Helmets/Gladiator2.jpg";
import Lyzard2 from "../../../assets/AGV-Helmets/Lyzard2.png";
import Soleluna2 from "../../../assets/AGV-Helmets/Soleluna2.jpg";
import Bezzecchi2 from "../../../assets/AGV-Helmets/Bezzecchi2.jpg";
import FastlapBlack2 from "../../../assets/AGV-Helmets/FastlapBlack2.jpg";
import FastlapBlue2 from "../../../assets/AGV-Helmets/FastlapBlue2.png";
import RossiW2 from "../../../assets/AGV-Helmets/RossiW2.jpg";

const helmets = [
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

function AGVHelmets() {
  return (
    <section
      className="agv-section"
      style={{ backgroundImage: `url(${SNMbw})` }}
    >
      <div className="agv-overlay"></div>

      <div className="agv-heading">
        <span className="agv-label">AGV HELMETS</span>

        <div className="agv-title-row">
          <span className="agv-line"></span>
          <h2>AGV HELMET COLLECTION</h2>
          <span className="agv-line"></span>
        </div>

        <p className="agv-subtitle">
          Precision engineering. Italian racing heritage. Built for every ride.
        </p>
      </div>

      <div className="agv-grid">
        {helmets.map((helmet) => (
          <article
            className="agv-card"
            key={`${helmet.name}-${helmet.variant}`}
          >
            <div className="agv-image">
              <img
                src={helmet.image}
                alt={helmet.name}
                loading="lazy"
              />
            </div>

            <div className="agv-content">
              <span className="brand">AGV HELMETS</span>

              <h3>{helmet.name}</h3>

              <p className="variant">{helmet.variant}</p>

              <div className="divider"></div>

              <div className="agv-bottom">
                <strong>{helmet.price}</strong>

                <Link
                  to={helmet.path}
                  className="view-btn"
                >
                  VIEW →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AGVHelmets;