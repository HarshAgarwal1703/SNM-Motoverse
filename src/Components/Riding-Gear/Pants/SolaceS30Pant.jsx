import PantProduct from "./PantProduct";

import p1 from "../../assets/Pants/SolaceS30Pant1.jpeg";
import p2 from "../../assets/Pants/SolaceS30Pant2.jpeg";
import p3 from "../../assets/Pants/SolaceS30Pant3.jpeg";
import p4 from "../../assets/Pants/SolaceS30Pant4.jpeg";
import p5 from "../../assets/Pants/SolaceS30Pant5.jpeg";

export default function SolaceS30Pant() {
  return (
    <PantProduct
      category="4 SEASON TOURING"
      brand="SOLACE"
      name="S30 PANT V3"
      edition="PREMIUM CE LEVEL 2 TOURING PANT"
      price={8499}
      stock="XL"
      sizes={["XL"]}
      images={[p1,p2,p3,p4,p5]}

      specs={[
        {title:"OUTER FABRIC",value:"700D PolyDura"},
        {title:"REINFORCEMENT",value:"1000D Cordura"},
        {title:"PROTECTION",value:"CE Level 2"},
        {title:"WEATHER",value:"4 Season Touring"}
      ]}

      description="The Solace S30 Pant V3 is a premium four-season touring pant developed for riders who demand protection in every climate. It features Cordura reinforcement, removable waterproof and thermal liners, CE Level 2 armour and extensive stretch zones for superior long-distance comfort."

      features={[
        {
          title:"1000D Cordura Reinforcement",
          desc:"Critical impact zones receive heavy-duty Cordura for exceptional abrasion resistance."
        },
        {
          title:"Removable Rain Liner",
          desc:"Independent waterproof liner keeps you dry during heavy monsoon rides."
        },
        {
          title:"Removable Thermal Liner",
          desc:"Insulated liner provides warmth during winter touring."
        },
        {
          title:"CE Level 2 Knee Armour",
          desc:"Height adjustable protectors allow personalized positioning."
        },
        {
          title:"CE Level 2 Hip Armour",
          desc:"Flexible protectors improve impact absorption without restricting movement."
        },
        {
          title:"Cargo Utility Pocket",
          desc:"Secure thigh storage for wallet, keys and essentials."
        },
        {
          title:"Accordion Flex Construction",
          desc:"Stretch zones behind the waist and above knees reduce fatigue."
        },
        {
          title:"Boot Compatible Cuffs",
          desc:"Wide opening ankle zips fit comfortably over touring boots."
        }
      ]}

      note="Designed for riders who travel year-round. Includes removable waterproof and thermal liners. SNM stock available in XL."

      backLink="/ridinggear"
      backText="BACK TO RIDING PANTS"
    />
  );
}