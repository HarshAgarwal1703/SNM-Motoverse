import PantProduct from "./PantProduct";

import p1 from "../../../assets/Pants/SolaceIonAir1.jpeg";
import p2 from "../../../assets/Pants/SolaceIonAir2.jpeg";
import p3 from "../../../assets/Pants/SolaceIonAir3.jpeg";
import p4 from "../../../assets/Pants/SolaceIonAir4.jpeg";
import p5 from "../../../assets/Pants/SolaceIonAir5.png";

export default function SolaceIonAir() {
  return (
    <PantProduct
      category="HOT WEATHER TOURING"
      brand="SOLACE"
      name="ION AIR PANT V3"
      edition="VENTILATED CE LEVEL 2 TOURING PANT"
      price="₹7,649"
      stock="XL | 2XL | 3XL"
      sizes={["XL", "2XL", "3XL"]}
      images={[p1, p2, p3, p4, p5]}

      specs={[
        { title: "OUTER FABRIC", value: "700D PolyDura" },
        { title: "VENTILATION", value: "3D Air Mesh" },
        { title: "ARMOUR", value: "CE Level 2 Knee & Hip" },
        { title: "FIT", value: "Touring Ergonomic" },
      ]}

      description="The Solace Ion Air Pant V3 is engineered specifically for Indian summer touring. Large 3D air mesh panels provide exceptional airflow while 700D abrasion-resistant construction and CE Level 2 armour deliver premium protection for daily commuting and long-distance highway riding."

      features={[
        {
          title: "3D Air Mesh Panels",
          desc: "Maximum airflow across the thighs for superior cooling during hot weather.",
        },
        {
          title: "700D PolyDura Shell",
          desc: "Durable abrasion-resistant textile built for everyday touring.",
        },
        {
          title: "CE Level 2 Knee Armour",
          desc: "Certified impact protectors with ergonomic placement for added safety.",
        },
        {
          title: "CE Level 2 Hip Protectors",
          desc: "Flexible included hip armour improves side-impact protection.",
        },
        {
          title: "Velcro Waist Adjusters",
          desc: "Dual side waist adjustment provides a precise customized fit.",
        },
        {
          title: "Accordion Stretch Zones",
          desc: "Stretch panels above the knees and rear waist improve mobility.",
        },
        {
          title: "Reflective Detailing",
          desc: "Reflective elements increase visibility during night rides.",
        },
        {
          title: "YKK Ankle Zippers",
          desc: "Wide-opening ankle zips make wearing riding boots effortless.",
        },
      ]}

      note="Ideal for riders seeking maximum airflow for city and highway touring. SNM Motoverse stock available in XL, 2XL & 3XL."

      backLink="/pants"
      backText="BACK TO PANTS COLLECTION"
    />
  );
}