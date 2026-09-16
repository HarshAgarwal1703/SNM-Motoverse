import PantProduct from "./PantProduct";

import p1 from "../../../assets/Pants/DSGRacePro1.jpeg";
import p2 from "../../../assets/Pants/DSGRacePro2.jpeg";
import p3 from "../../../assets/Pants/DSGRacePro3.jpeg";
import p4 from "../../../assets/Pants/DSGRacePro4.jpeg";
import p5 from "../../../assets/Pants/DSGRacePro5.jpeg";

export default function DSGRaceProV2() {
  return (
    <PantProduct
      category="SPORT | RACE SERIES"
      brand="DSG"
      name="RACE PRO V2 PANT"
      edition="PREMIUM CE LEVEL 2 PERFORMANCE PANT"
      price={11499}
      stock="32"
      sizes={["30","32","34","36","38"]}
      images={[p1,p2,p3,p4,p5]}
      specs={[
        {title:"FABRIC",value:"900D Polyester"},
        {title:"PROTECTION",value:"CE Level 2"},
        {title:"SLIDERS",value:"Removable TPU"},
        {title:"FIT",value:"Race Ergonomic"}
      ]}
      description="The DSG Race Pro V2 is a race-inspired riding pant developed for aggressive street and track-style riding. It combines 900D abrasion-resistant construction, extensive mesh ventilation, TPU knee sliders and CE Level 2 armour to deliver high performance with everyday usability."
      features={[
        {
          title:"Removable TPU Knee Sliders",
          desc:"Replaceable external sliders provide additional protection during spirited riding."
        },
        {
          title:"CE Level 2 Knee Armour",
          desc:"Certified protectors absorb high-impact energy while maintaining flexibility."
        },
        {
          title:"CE Level 2 Hip Protection",
          desc:"Integrated flexible hip armour enhances side-impact safety."
        },
        {
          title:"900D Abrasion Resistant Shell",
          desc:"Heavy-duty textile construction offers excellent durability during slides."
        },
        {
          title:"Large Air Mesh Panels",
          desc:"Ventilation zones across the thighs keep the rider cool in hot weather."
        },
        {
          title:"Accordion Stretch Panels",
          desc:"Improves mobility while leaning and cornering."
        },
        {
          title:"Double Waist Lock System",
          desc:"Button and Velcro closure provide a secure fit."
        },
        {
          title:"Reflective Rear Detailing",
          desc:"Improves visibility during night rides without affecting aesthetics."
        }
      ]}
      note="SNM available waist sizes: 30, 32, 34, 36 & 38. Perfect for sport bikes, naked bikes and spirited touring."
      backLink="/ridinggear"
      backText="BACK TO RIDING PANTS"
    />
  );
}