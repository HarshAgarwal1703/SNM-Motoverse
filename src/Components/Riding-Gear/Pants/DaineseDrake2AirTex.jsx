import PantProduct from "./PantProduct";

import p1 from "../../../assets/Pants/DaineseDrake1.jpeg";
import p2 from "../../../assets/Pants/DaineseDrake2.jpeg";
import p3 from "../../../assets/Pants/DaineseDrake3.jpeg";
import p4 from "../../../assets/Pants/DaineseDrake4.jpeg";
import p5 from "../../../assets/Pants/DaineseDrake5.jpeg";
import p6 from "../../../assets/Pants/DaineseDrake6.jpeg";
import p7 from "../../../assets/Pants/DaineseDrake7.jpeg";

export default function DaineseDrake2AirTex() {
  return (
    <PantProduct
      category="PREMIUM ITALIAN TOURING"
      brand="DAINESE"
      name="DRAKE 2 AIR TEX PANT"
      edition="CE CERTIFIED VENTILATED TOURING PANT"
      price={34000}
      stock="48"
      sizes={["48", "50"]}
      images={[p1, p2, p3, p4, p5, p6, p7]}

      specs={[
        { title: "OUTER FABRIC", value: "Cordura® Comfort" },
        { title: "CERTIFICATION", value: "EN 17092 Class A" },
        { title: "KNEE ARMOUR", value: "Composite CE Protectors" },
        { title: "VENTILATION", value: "Closable Air Vents" }
      ]}

      description="The Dainese Drake 2 Air Tex is a premium warm-weather touring pant built from stretch Cordura® Comfort fabric. Designed for exceptional comfort, ventilation and protection, it features adjustable CE-certified knee protectors, Microelastic inserts and a jacket connection system for long-distance riding."

      features={[
        {
          title: "Cordura® Comfort Fabric",
          desc: "Stretch abrasion-resistant textile engineered for touring comfort."
        },
        {
          title: "Composite CE Knee Protectors",
          desc: "Height-adjustable EN 1621.1 certified impact protection."
        },
        {
          title: "Hip Protector Ready",
          desc: "Dedicated pockets for optional Pro-Shape hip protectors."
        },
        {
          title: "Closable Air Vents",
          desc: "Thigh ventilation zippers regulate airflow in changing weather."
        },
        {
          title: "Microelastic Inserts",
          desc: "Improves flexibility while maintaining an ergonomic riding posture."
        },
        {
          title: "Jacket Connection Zip",
          desc: "Compatible with Dainese jackets for a secure touring setup."
        },
        {
          title: "Calf Zip Adjustment",
          desc: "Easy fit over sport and touring riding boots."
        },
        {
          title: "Reflective Inserts",
          desc: "Enhanced visibility during night and low-light riding."
        }
      ]}

      note="Imported genuine Dainese riding pant. SNM Motoverse stock available in European sizes 48 & 50."

      backLink="/ridinggear"
      backText="BACK TO RIDING PANTS"
    />
  );
}