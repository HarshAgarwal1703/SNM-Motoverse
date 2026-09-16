import PantProduct from "./PantProduct";

import p1 from "../../../assets/Pants/DSGApexAirFlow1.jpeg";
import p2 from "../../../assets/Pants/DSGApexAirFlow2.jpeg";
import p3 from "../../../assets/Pants/DSGApexAirFlow3.png";

export default function DSGAirFlow() {
  return (
    <PantProduct
      category="RACE INSPIRED AIRFLOW"
      brand="DSG"
      name="APEX AIR FLOW PANT"
      edition="VENTILATED CE LEVEL 2 SPORT TOURING PANT"
      price={7750}
      stock="32"
      sizes={["30","32","34"]}
      images={[p1,p2,p3]}
      specs={[
        {title:"FABRIC",value:"900D Polyester"},
        {title:"VENTILATION",value:"3D Air Mesh"},
        {title:"PROTECTION",value:"CE Level 2"},
        {title:"FIT",value:"Sport Touring"}
      ]}
      description="The DSG Apex Air Flow Pant combines aggressive sport styling with exceptional airflow. Constructed from 900D abrasion resistant polyester and extensive 3D mesh, it delivers excellent ventilation while maintaining CE Level 2 certified impact protection."
      features={[
        {title:"900D Polyester",desc:"Heavy-duty abrasion resistant outer shell for everyday protection."},
        {title:"3D Air Mesh",desc:"Large mesh zones improve cooling during summer riding."},
        {title:"Duraflex Stretch Fabric",desc:"Flexible crotch and seat panels enhance mobility."},
        {title:"CE Level 2 Knee Protectors",desc:"Certified armour absorbs higher impact energy."},
        {title:"CE Level 2 Hip Armour",desc:"Included flexible hip protectors increase safety."},
        {title:"Dual Button Closure",desc:"Secure front fastening with Velcro reinforcement."},
        {title:"Reflective Thigh Inserts",desc:"Improves visibility during night rides."},
        {title:"Accordion Knee Panels",desc:"Allows unrestricted movement in an aggressive riding position."}
      ]}
      note="SNM stock available in waist sizes 30, 32 & 34. Excellent option for sport and naked motorcycle riders."
      backLink="/ridinggear"
      backText="BACK TO RIDING PANTS"
    />
  );
}