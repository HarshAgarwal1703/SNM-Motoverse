import PantProduct from "./PantProduct";

import p1 from "../../../assets/Pants/RynoxTornado1.jpeg";
import p2 from "../../../assets/Pants/RynoxTornado2.jpeg";
import p3 from "../../../assets/Pants/RynoxTornado3.jpg";
import p4 from "../../../assets/Pants/RynoxTornado4.jpeg";

export default function RynoxTornadoPro() {
  return (
    <PantProduct
      category="ALL WEATHER TOURING"
      brand="RYNOX"
      name="TORNADO PRO 4 PANT"
      edition="PREMIUM CE LEVEL 2 ADVENTURE TOURING PANT"
      price={8800}
      stock="XL"
      sizes={["M","L","XL","XXL"]}
      images={[p1,p2,p3,p4]}
      specs={[
        {title:"OUTER SHELL",value:"600D Polyester + Ripstop"},
        {title:"PROTECTION",value:"CE Level 2 Safe-Tech"},
        {title:"WEATHER",value:"3 Layer All Weather"},
        {title:"CERTIFICATION",value:"EN17092 Class AA"}
      ]}
      description="The Rynox Tornado Pro 4 Pant is built for serious adventure and long-distance touring. Its modular three-layer construction includes a waterproof liner, thermal liner and highly ventilated shell, allowing riders to adapt to changing weather without compromising safety."
      features={[
        {title:"3 Layer Modular Design",desc:"Separate waterproof and thermal liners can be worn independently."},
        {title:"AA Certified Garment",desc:"European EN17092 AA certification for improved abrasion resistance."},
        {title:"CE Level 2 Knee Armour",desc:"Safe-Tech impact protectors with adjustable positioning."},
        {title:"CE Level 2 Hip Armour",desc:"Flexible protectors included as standard."},
        {title:"Ripstop Reinforcement",desc:"High-strength abrasion resistant panels improve durability."},
        {title:"Large Intake & Exhaust Vents",desc:"Excellent airflow during hot weather touring."},
        {title:"Stretch Mobility Panels",desc:"Ergonomic accordion zones improve comfort while standing on pegs."},
        {title:"360° Jacket Connection Zip",desc:"Compatible with Rynox touring jackets."}
      ]}
      note="SNM available sizes: M, L, XL & XXL. Ideal for Ladakh, Spiti and all-season touring."
      backLink="/ridinggear"
      backText="BACK TO RIDING PANTS"
    />
  );
}