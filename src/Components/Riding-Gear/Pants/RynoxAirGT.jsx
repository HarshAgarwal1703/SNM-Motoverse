import PantProduct from "./PantProduct";

import p1 from "../../../assets/Pants/RynoxAirGT1.jpeg";
import p2 from "../../../assets/Pants/RynoxAirGT2.jpeg";
import p3 from "../../../assets/Pants/RynoxAirGT3.jpeg";
import p4 from "../../../assets/Pants/RynoxAirGT4.jpeg";
import p5 from "../../../assets/Pants/RynoxAirGT5.jpeg";
import p6 from "../../../assets/Pants/RynoxAirGT6.png";

export default function RynoxAirGT() {
  return (
    <PantProduct
      category="VENTILATED TOURING"
      brand="RYNOX"
      name="AIR GT PANT"
      edition="CE LEVEL 2 SUMMER TOURING PANT"
      price={6150}
      stock="XL"
      sizes={["M", "L", "XL", "XXL"]}
      images={[p1, p2, p3, p4, p5,p6]}
      specs={[
        { title: "CONSTRUCTION", value: "600D Polyester" },
        { title: "PROTECTION", value: "CE Level 2 Safe-Tech" },
        { title: "VENTILATION", value: "Air Mesh Panels" },
        { title: "USE", value: "Urban & Touring" }
      ]}
      description="The Rynox Air GT Pant is a lightweight ventilated touring pant engineered for everyday riders. It combines durable polyester construction, CE Level 2 protection, ergonomic stretch panels and excellent airflow, making it ideal for Indian weather conditions."
      features={[
        {
          title: "CE Level 2 Knee Protectors",
          desc: "Safe-Tech certified impact protectors provide superior crash protection."
        },
        {
          title: "CE Hip Armour Ready",
          desc: "Integrated hip protector pockets with included CE protectors."
        },
        {
          title: "Air Mesh Ventilation",
          desc: "Strategically placed mesh panels maintain continuous airflow."
        },
        {
          title: "600D Polyester Shell",
          desc: "Abrasion resistant textile construction balances durability and comfort."
        },
        {
          title: "Waist Adjustment",
          desc: "Dual Velcro waist straps ensure a personalized fit."
        },
        {
          title: "Accordion Stretch",
          desc: "Elastic panels behind the knees and waist improve riding mobility."
        },
        {
          title: "Reflective Detailing",
          desc: "Reflective inserts increase visibility during low-light conditions."
        },
        {
          title: "Jacket Connection Zip",
          desc: "Compatible with Rynox riding jackets for a complete touring setup."
        }
      ]}
      note="SNM stock available in M, L, XL and XXL. Excellent choice for daily commuting and weekend touring."
      backLink="/ridinggear"
      backText="BACK TO RIDING PANTS"
    />
  );
}