import PantProduct from "./PantProduct";

import p1 from "../../../assets/Pants/SolaceS30Pant1.jpeg";
import p2 from "../../../assets/Pants/SolaceS30Pant2.jpeg";
import p3 from "../../../assets/Pants/SolaceS30Pant3.jpeg";
import p4 from "../../../assets/Pants/SolaceS30Pant4.jpeg";
import p5 from "../../../assets/Pants/SolaceS30Pant5.jpeg";

export default function SolaceS30Pant() {
  return (
    <PantProduct
      category="4 SEASON TOURING"
      brand="SOLACE"
      name="S30 PANT V3"
      edition="PREMIUM CE LEVEL 2 TOURING PANT"
      price="₹8,499"
      stock="XL"
      sizes={["XL"]}
      images={[p1, p2, p3, p4, p5]}

      specs={[
        { title: "OUTER FABRIC", value: "700D PolyDura" },
        { title: "REINFORCEMENT", value: "1000D Cordura" },
        { title: "ARMOUR", value: "CE Level 2 Knee & Hip" },
        { title: "WEATHER", value: "4 Season Touring" }
      ]}

      description="The Solace S30 Pant V3 is a premium four-season touring pant designed for adventure and touring riders. It combines heavy-duty abrasion resistant construction, removable waterproof and thermal liners, CE Level 2 protection and ergonomic stretch panels for maximum comfort on long rides."

      features={[
        {
          title: "1000D Cordura Reinforcement",
          desc: "Heavy-duty Cordura panels provide excellent abrasion resistance in impact zones."
        },
        {
          title: "Removable Waterproof Liner",
          desc: "Separate waterproof liner keeps you dry during monsoon and wet weather rides."
        },
        {
          title: "Thermal Winter Liner",
          desc: "Insulated removable liner adds warmth for cold-weather touring."
        },
        {
          title: "CE Level 2 Knee Armour",
          desc: "Height-adjustable knee protectors for improved impact protection."
        },
        {
          title: "CE Level 2 Hip Armour",
          desc: "Flexible hip protectors improve safety without restricting movement."
        },
        {
          title: "Accordion Stretch Panels",
          desc: "Stretch zones behind the waist and above the knees improve riding mobility."
        },
        {
          title: "Cargo Utility Pocket",
          desc: "Large thigh pocket securely stores essentials while touring."
        },
        {
          title: "Boot Friendly Ankle Opening",
          desc: "Wide zippered cuffs fit easily over touring and adventure boots."
        }
      ]}

      note="Ideal for year-round touring. Includes removable waterproof and thermal liners. SNM Motoverse stock available in XL."

      backLink="/pants"
      backText="BACK TO PANTS COLLECTION"
    />
  );
}