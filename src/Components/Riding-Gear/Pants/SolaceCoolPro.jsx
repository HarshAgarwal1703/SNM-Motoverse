import PantProduct from "./PantProduct";

import p1 from "../../../assets/Pants/SolaceCoolPro1.png";

export default function SolaceCoolPro() {
  return (
    <PantProduct
      category="PREMIUM MESH TOURING"
      brand="SOLACE"
      name="COOLPRO PANT V3"
      edition="CE LEVEL 2 HOT WEATHER TOURING PANT"
      price={10549}
      stock="3XL"
      sizes={["2XL", "3XL"]}
      images={[p1]}
      specs={[
        { title: "OUTER FABRIC", value: "700D PolyDura" },
        { title: "MESH", value: "High Flow 3D Mesh" },
        { title: "ARMOUR", value: "SAS-TEC CE Level 2" },
        { title: "WEATHER", value: "Summer Touring" }
      ]}
      description="The Solace CoolPro Pant V3 is designed for riders who prioritize airflow without sacrificing protection. Featuring premium SAS-TEC CE Level 2 armour, extensive 3D mesh ventilation, reinforced abrasion zones and touring ergonomics, it is one of Solace's flagship hot-weather riding pants."
      features={[
        {
          title: "SAS-TEC CE Level 2 Armour",
          desc: "German-engineered flexible knee and hip protectors provide outstanding impact protection."
        },
        {
          title: "High Flow Mesh",
          desc: "Large ventilated mesh panels maximize airflow during city and highway riding."
        },
        {
          title: "700D Abrasion Panels",
          desc: "Reinforced textile protects critical impact areas during slides."
        },
        {
          title: "Ratchet Waist Closure",
          desc: "Micro-adjustable waist system offers a secure and comfortable fit."
        },
        {
          title: "Water Resistant Cargo Pocket",
          desc: "Thigh utility pocket keeps essentials protected during touring."
        },
        {
          title: "Accordion Flex Zones",
          desc: "Stretch sections above the knees improve comfort while seated."
        },
        {
          title: "Boot Entry Zippers",
          desc: "Wide opening cuffs make wearing riding boots effortless."
        },
        {
          title: "Reflective Elements",
          desc: "Subtle reflective trims improve night-time visibility."
        }
      ]}
      note="SNM inventory available in 2XL and 3XL. Best suited for summer touring and long-distance highway riding."
      backLink="/ridinggear"
      backText="BACK TO RIDING PANTS"
    />
  );
}