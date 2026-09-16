import PantProduct from "./PantProduct";

import p1 from "../../assets/Pants/SolaceIonAir1.jpeg";
import p2 from "../../assets/Pants/SolaceIonAir2.jpeg";
import p3 from "../../assets/Pants/SolaceIonAir3.jpeg";
import p4 from "../../assets/Pants/SolaceIonAir4.jpeg";
import p5 from "../../assets/Pants/SolaceIonAir5.png";

export default function SolaceIonAir() {
  return (
    <PantProduct
      category="HOT WEATHER TOURING"
      brand="SOLACE"
      name="ION AIR PANT V3"
      edition="VENTILATED CE LEVEL 2 TOURING PANT"
      price={7649}
      stock="XL"
      sizes={["XL","2XL","3XL"]}
      images={[p1,p2,p3,p4,p5]}

      specs={[
        {title:"MATERIAL",value:"700D PolyDura"},
        {title:"PROTECTION",value:"CE Level 2"},
        {title:"VENTILATION",value:"3D Air Mesh"},
        {title:"FIT",value:"Touring Ergonomic"}
      ]}

      description="The Solace Ion Air Pant V3 is engineered specifically for Indian summer touring. It combines massive airflow with abrasion resistant construction and CE Level 2 impact protection. Large mesh panels across the thighs keep the rider cool while accordion stretch zones ensure unrestricted movement on long rides."

      features={[
        {
          title:"3D Air Mesh Ventilation",
          desc:"Extra-large mesh panels maximize airflow without compromising durability."
        },
        {
          title:"700D PolyDura Construction",
          desc:"Highly abrasion resistant outer shell built for everyday touring."
        },
        {
          title:"CE Level 2 Knee Armour",
          desc:"Certified protectors absorb higher impact energy during crashes."
        },
        {
          title:"CE Level 2 Hip Protectors",
          desc:"Included flexible hip armour improves side impact safety."
        },
        {
          title:"Velcro Waist Adjustment",
          desc:"Dual side waist adjusters provide a precise customized fit."
        },
        {
          title:"Accordion Stretch Panels",
          desc:"Stretch panels at knees and rear waist improve riding comfort."
        },
        {
          title:"Reflective Visibility",
          desc:"Reflective piping enhances visibility during night rides."
        },
        {
          title:"YKK Ankle Zippers",
          desc:"Makes wearing riding boots quick and convenient."
        }
      ]}

      note="Ideal for riders looking for maximum airflow during city and highway touring. SNM available sizes: XL, 2XL & 3XL."

      backLink="/ridinggear"
      backText="BACK TO RIDING PANTS"
    />
  );
}