// =========================================================
//  JACKETS DATA – single source of truth for every jacket page
//
//  PHOTOS: every colour has photos("FileNameWithoutNumber").
//  It picks up  src/assets/Jackets/FileNameWithoutNumber1.jpg, 2.jpg ...
//
//  STOCK: available: null  -> "confirm stock with us"
//         available: ["M","L"] -> only those sizes, others are cut
//         available: []   -> colour shows SOLD OUT
//
//  PRICES: Indian listings checked December 2026. Verify before going live.
// =========================================================

const files = import.meta.glob("../../../assets/Jackets/*.{jpg,JPG,jpeg,JPEG,png}", {
  eager: true,
  import: "default",
});

const photos = (prefix) => {
  const match = new RegExp(`/${prefix}\\d+'?\\.(jpe?g|png)$`, "i");
  return Object.keys(files)
    .filter((path) => match.test(path))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => files[path]);
};

const alpha = (list) => list.map((label) => ({ label, unit: "" }));
const euro = (list) => list.map((n) => ({ label: String(n), unit: "EU" }));

const CARE = [
  {
    title: "Care",
    items: [
      "Remove all protectors before washing",
      "Close zips and hook-and-loop flaps first",
      "Follow the care label; do not tumble dry, iron or bleach",
      "Dry in shade and store only when fully dry",
    ],
  },
];

export const products = {
  // ---------------- DAINESE AIR FRAME 3 TEX ----------------
  daineseAirFrame3: {
    brand: "DAINESE",
    name: "DAINESE AIR FRAME 3 TEX",
    path: "/jackets/dainese-air-frame-3-tex",
    price: "₹33,499",
    type: "Summer mesh jacket",
    tagline: "Mesh summer jacket with a removable windproof liner",
    badges: ["EN 17092 CLASS A", "MESH", "REMOVABLE WIND LINER"],
    sizes: euro([46,48,50,52,54,56,58]),
    colors: [
      { name: "BLACK / RED", images: photos("DaineseAirFrame3TexJacketBlackRed"), available: null },
      { name: "ARMY GREEN", images: photos("DaineseAirFrame3TexJacketArmyGreen"), available: null },
    ],
    about: "A hot-weather jacket built around open mesh. Zip in the windproof liner for cooler mornings and take it out when the day heats up.",
    glance: [
      { label: "Type", value: "Summer textile riding jacket" },
      { label: "Certification", value: "CE, EN 17092 Class A" },
      { label: "Armour", value: "Shoulders and elbows, EN 1621-1" },
      { label: "Weather", value: "Hot and temperate climates" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "Removable composite shoulder protectors",
          "Removable composite elbow protectors",
          "Pocket for a G1 or G2 back protector (sold separately)",
          "Pockets for Pro-Armor chest protectors (sold separately)",
        ],
      },
      {
        title: "Ventilation",
        items: [
          "Mesh main construction for high airflow",
          "Detachable windproof liner",
        ],
      },
      {
        title: "Fit and adjustment",
        items: [
          "Neck, waist and wrist adjusters",
          "Sleeve adjusters that limit flapping",
          "Zip to connect with riding trousers",
        ],
      },
      {
        title: "Storage and visibility",
        items: [
          "2 outer pockets",
          "1 inner waterproof pocket",
          "Reflective inserts",
        ],
      },
    ],
    protection: { standard: "EN 17092", rating: "CLASS A", note: "Certified motorcycle garment" },
    bestFor: ["Summer touring", "City commuting", "Weekend rides"],
    care: CARE,
  },

  // ---------------- DAINESE HEROSPHERE AIR TEX ----------------
  daineseHerosphere: {
    brand: "DAINESE",
    name: "DAINESE HEROSPHERE AIR TEX",
    path: "/jackets/dainese-herosphere-air-tex",
    price: "₹19,999",
    type: "Summer mesh jacket",
    tagline: "Light, sporty mesh jacket for warm-weather riding",
    badges: ["EN 17092 CLASS A", "PRO-ARMOR", "MESH"],
    sizes: euro([46,48,50,52,54,56,58]),
    colors: [
      { name: "BLACK / RED DIAMOND", images: photos("DaineseHerosphereAirTexJacketBlackRedDiamond"), available: null },
      { name: "BLACK / RED", images: photos("DaineseHerosphereAirTexJacketBlackRed"), available: null },
      { name: "BLACK / GREEN", images: photos("DaineseHerosphereAirTexJacketBlackGreen"), available: null },
    ],
    about: "A lightweight mesh jacket with bold graphics, soft armour at the shoulders and elbows and room to add chest and back protection.",
    glance: [
      { label: "Type", value: "Summer textile riding jacket" },
      { label: "Certification", value: "EN 17092 Class A" },
      { label: "Armour", value: "Pro-Armor at shoulders and elbows" },
      { label: "Fit", value: "Sporty cut" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "Removable soft Pro-Armor shoulder protectors",
          "Removable soft Pro-Armor elbow protectors",
          "Pockets for optional chest and back protectors",
        ],
      },
      {
        title: "Ventilation",
        items: [
          "Mesh fabric construction",
          "Fixed mesh lining",
        ],
      },
      {
        title: "Fit and adjustment",
        items: [
          "Wrist adjusters",
          "Hip adjusters",
          "Loop to fasten the jacket to trousers",
        ],
      },
      {
        title: "Storage",
        items: [
          "2 front pockets",
          "Waterproof inner pocket",
        ],
      },
    ],
    protection: { standard: "EN 17092", rating: "CLASS A", note: "Certified motorcycle garment" },
    bestFor: ["Summer riding", "Daily commuting", "Short tours"],
    care: CARE,
  },

  // ---------------- RYNOX ADVENTO PRO ----------------
  rynoxAdventoPro: {
    brand: "RYNOX",
    name: "RYNOX ADVENTO PRO",
    path: "/jackets/rynox-advento-pro",
    price: "₹14,700",
    type: "Adventure touring jacket",
    tagline: "Lightweight adventure jacket with RHEON Level 2 armour",
    badges: ["RHEON LEVEL 2", "CORDURA PANELS", "VENTILATED"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / GREY", images: photos("RynoxAdventoProJacketBlackGrey"), available: null },
      { name: "GREY / BLUE", images: photos("RynoxAdventoProJacketGreyBlue"), available: null },
      { name: "BLACK / GREEN", images: photos("RynoxAdventoProJacketBlackGreen"), available: null },
      { name: "BLACK / BLUE", images: photos("RynoxAdventoProJacketBlackBlue"), available: null },
    ],
    about: "An adventure jacket that keeps weight down and airflow up, with reinforced shoulders and elbows for rough roads and long days.",
    glance: [
      { label: "Type", value: "Adventure touring jacket" },
      { label: "Shell", value: "100% nylon with DWR coating" },
      { label: "Reinforcement", value: "500D Cordura at shoulders and elbows" },
      { label: "Warranty", value: "6 months, manufacturer" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "RHEON CE Level 2 shoulder protectors",
          "RHEON CE Level 2 elbow protectors",
          "Back protector included",
          "2 chest protectors included",
        ],
      },
      {
        title: "Ventilation",
        items: [
          "2 large chest intake panels",
          "2 zipped arm intake vents",
        ],
      },
      {
        title: "Weather and storage",
        items: [
          "Water-repellent (DWR) outer, not a waterproof jacket",
          "DryCore waterproof stash pocket",
          "Works with Rynox rain and winter layers",
        ],
      },
    ],
    bestFor: ["Adventure touring", "Long highway rides", "Trails"],
    care: CARE,
  },

  // ---------------- RYNOX DELTA GT ----------------
  rynoxDeltaGT: {
    brand: "RYNOX",
    name: "RYNOX DELTA GT",
    path: "/jackets/rynox-delta-gt",
    price: "₹9,450",
    type: "Sport riding jacket",
    tagline: "Sport-fit jacket with a removable back hump",
    badges: ["LEVEL 2 ARMOUR", "SHOULDER SLIDERS", "BACK HUMP"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / HI-VIZ GREEN", images: photos("RynoxDeltaGTJacketBlackHiVizGreen"), available: null },
    ],
    about: "A race-styled jacket for spirited road riding, with fixed shoulder sliders, stretch panels and large mesh sections.",
    glance: [
      { label: "Type", value: "Sport riding jacket" },
      { label: "Shell", value: "600D polyester in abrasion zones" },
      { label: "Fit", value: "Urban sport, aerodynamic" },
      { label: "Warranty", value: "6 months, manufacturer" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "CERROS Zero-G Level 2 shoulder and elbow protectors",
          "CERROS Level 2 chest protectors",
          "Back protector included",
          "FAST-R fixed shoulder sliders",
          "Single-piece elbow-to-cuff panel",
        ],
      },
      {
        title: "Comfort and ventilation",
        items: [
          "Large 3D mesh panels",
          "Accordion stretch panels",
          "Neoprene trims",
          "Removable back hump",
        ],
      },
      {
        title: "Layering",
        items: [
          "Compatible with the Rynox Modulayer rain and winter layers",
        ],
      },
    ],
    bestFor: ["Spirited road riding", "City riding", "Weekend runs"],
    sizeChart: [{"title": "Size chart (chest)", "cols": ["Size", "Chest (cm)"], "rows": [["S", "93 – 97"], ["M", "97 – 101"], ["L", "101 – 105"], ["XL", "105 – 109"], ["XXL", "109 – 113"]]}],
    care: CARE,
  },

  // ---------------- RYNOX TORNADO PRO 4 ----------------
  rynoxTornadoPro4: {
    brand: "RYNOX",
    name: "RYNOX TORNADO PRO 4",
    path: "/jackets/rynox-tornado-pro-4",
    price: "₹9,850",
    type: "All-round touring jacket",
    tagline: "Class A all-rounder for commuting and touring",
    badges: ["CE CLASS A", "LEVEL 2 ARMOUR", "NOT WATERPROOF"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "ALL BLACK", images: photos("RynoxTornadoPro4JacketAllBlack"), available: null },
    ],
    about: "Rynox's do-it-all jacket, equally at home in traffic and on a long trip, with mesh airflow and plenty of adjustment.",
    glance: [
      { label: "Type", value: "Touring jacket" },
      { label: "Certification", value: "EN 17092-4:2020 Class A" },
      { label: "Shell", value: "600D polyester with DWR coating" },
      { label: "Warranty", value: "1 year, manufacturer" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "RHEON CE Level 2 shoulder and elbow protectors",
          "CE Level 2 back protector",
          "Pair of chest protectors",
        ],
      },
      {
        title: "Comfort and ventilation",
        items: [
          "Intake, cross and exhaust vents",
          "Accordion panels for movement",
          "Adjusters at wrists, forearms, upper arms and waist",
        ],
      },
      {
        title: "Storage and weather",
        items: [
          "3 external pockets",
          "Not waterproof; add a rain layer in the monsoon",
        ],
      },
    ],
    protection: { standard: "EN 17092-4:2020", rating: "CLASS A", note: "Whole garment certified" },
    bestFor: ["Daily commuting", "Touring", "Highway riding"],
    care: CARE,
  },

  // ---------------- RYNOX APEX EVO ----------------
  rynoxApexEvo: {
    brand: "RYNOX",
    name: "RYNOX APEX EVO",
    path: "/jackets/rynox-apex-evo",
    price: "₹15,750",
    type: "Supersport jacket",
    tagline: "Class AA supersport jacket with shoulder and elbow sliders",
    badges: ["CE CLASS AA", "RHEON ARMOUR", "FAST-R SLIDERS"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / HI-VIZ GREEN", images: photos("RynoxApexEvoJacketBlackHiVizGreen"), available: null },
    ],
    about: "Rynox's focused sport jacket, cut close for a tucked riding position and fitted with external sliders.",
    glance: [
      { label: "Type", value: "Supersport riding jacket" },
      { label: "Certification", value: "CE Class AA" },
      { label: "Shell", value: "600D PU-coated polyester" },
      { label: "Warranty", value: "1 year, manufacturer" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "RHEON ventilated impact protectors",
          "FAST-R fixed shoulder sliders",
          "FAST-R removable elbow sliders",
        ],
      },
      {
        title: "Fit",
        items: [
          "Snug, race-inspired cut",
          "Waist adjuster",
        ],
      },
      {
        title: "Layering",
        items: [
          "Compatible with the Rynox Modulayer layers",
        ],
      },
    ],
    protection: { standard: "EN 17092", rating: "CLASS AA", note: "Whole garment certified" },
    bestFor: ["Sport riding", "Track days", "Spirited weekend rides"],
    care: CARE,
  },

  // ---------------- RYNOX AIR GT 4 ----------------
  rynoxAirGT4: {
    brand: "RYNOX",
    name: "RYNOX AIR GT 4",
    path: "/jackets/rynox-air-gt-4",
    price: "₹8,350",
    type: "Mesh riding jacket",
    tagline: "Sporty mesh jacket for daily rides",
    badges: ["CE CLASS A", "LEVEL 2 ARMOUR", "MESH"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / HI-VIZ GREEN", images: photos("RynoxAirGT4JacketBlackHiVizGreen"), available: null },
    ],
    about: "The fourth Air GT: a sportier cut with mesh airflow, made for the daily commute and weekend rides.",
    glance: [
      { label: "Type", value: "Mesh riding jacket" },
      { label: "Certification", value: "EN 17092-4:2020 Class A" },
      { label: "Shell", value: "600D PU-coated polyester and mesh" },
      { label: "Fit", value: "Sporty" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "CE Level 2 shoulder protectors",
          "CE Level 2 elbow protectors",
          "Back protector included",
          "2 chest protectors included",
        ],
      },
      {
        title: "Comfort",
        items: [
          "Mesh panels for hot weather",
          "Adjustable fit",
        ],
      },
      {
        title: "Good to know",
        items: [
          "Ask us about the warranty period on this batch",
          "Not a waterproof jacket",
        ],
      },
    ],
    protection: { standard: "EN 17092-4:2020", rating: "CLASS A", note: "Whole garment certified" },
    bestFor: ["Daily commuting", "Summer riding", "Weekend rides"],
    care: CARE,
  },

  // ---------------- DSG RACE PRO SPORT ----------------
  dsgRaceProSport: {
    brand: "DSG",
    name: "DSG RACE PRO SPORT",
    path: "/jackets/dsg-race-pro-sport",
    price: "₹16,500",
    type: "Race-fit jacket",
    tagline: "DSG's premium sport jacket",
    badges: ["SPORT FIT", "CE ARMOUR", "BASE LAYER INCLUDED"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / RED / GOLD", images: photos("DSGRaceProSportRidingJacketBlackRedGold"), available: null },
    ],
    about: "The top of DSG's Race Pro line, with a closer sport fit and motorsport styling for road and track.",
    glance: [
      { label: "Type", value: "Sport / track riding jacket" },
      { label: "Fit", value: "Enhanced sport fit" },
      { label: "Included", value: "DSG performance base layer" },
      { label: "Sizes", value: "S to XXL" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "CE-rated impact protectors",
          "Ask us to confirm the armour level for your piece",
        ],
      },
      {
        title: "Riding use",
        items: [
          "Built for aggressive road riding and track days",
          "Pairs with DSG Race Pro trousers",
        ],
      },
    ],
    bestFor: ["Track days", "Sport riding", "Highway blasts"],
    care: CARE,
  },

  // ---------------- DSG RACE PRO V3 ----------------
  dsgRaceProV3: {
    brand: "DSG",
    name: "DSG RACE PRO V3",
    path: "/jackets/dsg-race-pro-v3",
    price: "₹13,000",
    type: "Sport-fit jacket",
    tagline: "Slim sport jacket with TPU sliders",
    badges: ["CE LEVEL 2", "TPU SLIDERS", "900D POLYESTER"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK", images: photos("DSGRaceProV3RidingJacketBlack"), available: null },
    ],
    about: "A slim, ventilated sport jacket with external sliders, made for fast road riding and long days.",
    glance: [
      { label: "Type", value: "Sport riding jacket" },
      { label: "Shell", value: "900D polyester" },
      { label: "Fit", value: "Slim sport fit" },
      { label: "Included", value: "DSG Lycra base layer" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "CE Level 2 protectors",
          "External TPU sliders",
        ],
      },
      {
        title: "Comfort and storage",
        items: [
          "Ventilated construction",
          "2 torso pockets",
        ],
      },
    ],
    bestFor: ["Sport riding", "Highway riding", "Weekend rides"],
    sizeChart: [{"title": "Size chart (body chest)", "cols": ["Size", "Chest (in)"], "rows": [["S", "34 – 36"], ["M", "38 – 40"], ["L", "42 – 44"], ["XL", "46 – 48"], ["XXL", "49 – 50"]]}],
    care: CARE,
  },

  // ---------------- DSG APEX V2 ----------------
  dsgApexV2: {
    brand: "DSG",
    name: "DSG APEX V2",
    path: "/jackets/dsg-apex-v2",
    price: "₹11,000",
    type: "Ventilated race-fit jacket",
    tagline: "High-airflow race-fit jacket",
    badges: ["CE CLASS AA", "TPU SHOULDER SLIDERS", "900D POLYESTER"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / BLUE / YELLOW FLUO", images: photos("DSGApexV2RidingJacketBlackBlueYellowFluo"), available: null },
    ],
    about: "The successor to the Apex Airflow, keeping the open, ventilated feel and adding sharper styling and upgraded shoulder sliders.",
    glance: [
      { label: "Type", value: "Ventilated sport jacket" },
      { label: "Certification", value: "CE Class AA (retailer listing)" },
      { label: "Shell", value: "900D polyester" },
      { label: "Fit", value: "Race fit" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "Upgraded TPU shoulder sliders",
          "CE-rated protectors",
        ],
      },
      {
        title: "Comfort and visibility",
        items: [
          "Ventilation panels for hot weather",
          "Reflective panels",
          "Multiple pockets including waterproof inner storage",
        ],
      },
    ],
    bestFor: ["Summer riding", "Sport riding", "City rides"],
    care: CARE,
  },

  // ---------------- DSG GP-X JACKET ----------------
  dsgGPX: {
    brand: "DSG",
    name: "DSG GP-X JACKET",
    path: "/jackets/dsg-gpx",
    price: "₹9,450",
    type: "Sport-fit jacket",
    tagline: "Four-zone Level 2 armour in a slim sport cut",
    badges: ["FLEXION LEVEL 2", "CHEST ARMOUR", "TPU SLIDERS"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / RED", images: photos("DSGGPXRidingJacketBlackRed"), available: null },
    ],
    about: "A separately wearable sport jacket with DSG's Flexion armour at all the key zones, including a divided chest insert.",
    glance: [
      { label: "Type", value: "Sport riding jacket" },
      { label: "Shell", value: "900D polyester with 3D air mesh" },
      { label: "Armour", value: "Shoulder, elbow, back and chest" },
      { label: "Fit", value: "Slim sport fit" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "DSG Flexion CE Level 2 shoulder protectors",
          "DSG Flexion CE Level 2 elbow protectors",
          "DSG Flexion CE Level 2 back protector",
          "DSG Flexion CE Level 2 divided chest inserts",
          "TPU shoulder sliders",
        ],
      },
      {
        title: "Ventilation",
        items: [
          "3D air mesh on the torso, sides and back",
        ],
      },
      {
        title: "Fit and adjustment",
        items: [
          "Accordion panels at shoulders and back",
          "Stretch panels at wrists, neck and waist",
          "Hook-and-loop waist strap",
          "Button adjusters at elbows",
          "Zipped wrists",
        ],
      },
    ],
    bestFor: ["Spirited road riding", "Track days", "Daily riding"],
    care: CARE,
  },

  // ---------------- DSG BIONIC PLUS ARMOUR ----------------
  dsgBionicPlus: {
    brand: "DSG",
    name: "DSG BIONIC PLUS ARMOUR",
    path: "/jackets/dsg-bionic-plus-armour",
    price: "₹4,750",
    type: "Body armour jacket",
    tagline: "Wearable armour for under a jersey or riding shell",
    badges: ["BODY ARMOUR", "UNDER-LAYER", "TRAIL READY"],
    sizes: alpha(["S/M","L/XL","XXL"]),
    colors: [
      { name: "BLACK", images: photos("DSGBionicPlusArmourJacketBlack"), available: null },
    ],
    about: "A protector jacket that holds armour close to the body. Wear it under a jersey off-road or under a shell on tour.",
    glance: [
      { label: "Type", value: "Armoured protection jacket" },
      { label: "Coverage", value: "Chest, spine, shoulders and back" },
      { label: "Wear", value: "Under a jacket or jersey" },
      { label: "Note", value: "An impact layer, not an abrasion-resistant outer" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "Multi-panel armour at chest, shoulders and back",
          "Spine coverage",
        ],
      },
      {
        title: "Fit",
        items: [
          "Adjustable straps",
          "Low-profile shape for layering",
        ],
      },
    ],
    bestFor: ["Off-road riding", "Adventure touring", "Layering"],
    care: CARE,
  },

  // ---------------- BBG MARSHAL RIDING JACKET ----------------
  bbgMarshal: {
    brand: "BBG",
    name: "BBG MARSHAL RIDING JACKET",
    path: "/jackets/bbg-marshal",
    price: "PRICE ON REQUEST",
    type: "Textile riding jacket",
    tagline: "Textile riding jacket in black and grey",
    badges: ["TEXTILE", "BLACK / GREY"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / GREY", images: photos("BBGMarshalRidingJacketBlackGrey"), available: null },
    ],
    about: "BBG's Marshal textile jacket. Visit or message us to check the armour, liners and fit in person.",
    glance: [
      { label: "Type", value: "Textile riding jacket" },
      { label: "Brand", value: "BBG" },
      { label: "Colour", value: "Black / grey" },
      { label: "Armour", value: "Ask us to confirm type and level" },
    ],
    sections: [
      {
        title: "Before you buy",
        items: [
          "Check which protectors are included",
          "Ask about rain and thermal liners",
          "Try it on with your riding layers",
        ],
      },
    ],
    bestFor: ["Commuting", "Touring"],
    care: CARE,
  },

  // ---------------- LONE RANGER ADDON PRO ----------------
  loneRangerAddonPro: {
    brand: "LONE RANGER",
    name: "LONE RANGER ADDON PRO",
    path: "/jackets/lone-ranger-addon-pro",
    price: "₹5,849",
    type: "Mesh touring jacket",
    tagline: "Full Level 2 armour at a friendly price",
    badges: ["LEVEL 2 ARMOUR", "SHOULDER SLIDERS", "600D"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / NEON GREEN", images: photos("LoneRangerAddonProJacketBlackNeonGreen"), available: null },
      { name: "BLACK / GREY", images: photos("LoneRangerAddonProJacketBlackGrey"), available: null },
    ],
    about: "A sturdy mesh jacket for Indian summers that comes with chest and back armour in the box.",
    glance: [
      { label: "Type", value: "Mesh touring jacket" },
      { label: "Shell", value: "600D coated polyester" },
      { label: "Armour", value: "Shoulder, elbow, back and chest" },
      { label: "Warranty", value: "6 months, manufacturer" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "CE Level 2 shoulder and elbow protectors",
          "CE Level 2 back protector",
          "CE Level 2 chest protectors",
          "External TPU shoulder sliders",
        ],
      },
      {
        title: "Comfort",
        items: [
          "Large mesh panels for airflow",
          "Suited to hot-weather touring",
        ],
      },
    ],
    bestFor: ["Daily commuting", "Summer touring", "Highway riding"],
    care: CARE,
  },

  // ---------------- SCALA BLAZE RIDING JACKET ----------------
  scalaBlaze: {
    brand: "SCALA",
    name: "SCALA BLAZE RIDING JACKET",
    path: "/jackets/scala-blaze",
    price: "₹4,499",
    type: "Urban riding jacket",
    tagline: "Everyday city jacket with Level 2 armour",
    badges: ["CE LEVEL 2", "600D POLYESTER", "REFLECTIVE"],
    sizes: alpha(["S","M","L","XL","XXL"]),
    colors: [
      { name: "BLACK / NEON", images: photos("ScalaBlazeRidingJacketBlackNeon"), available: null },
      { name: "BLACK / RED", images: photos("ScalaBlazeRidingJacketBlackRed"), available: null },
      { name: "BLACK", images: photos("ScalaBlazeRidingJacketBlack"), available: null },
    ],
    about: "A clean, simple jacket for commuting, with reflective details and easy adjustment.",
    glance: [
      { label: "Type", value: "Urban riding jacket" },
      { label: "Shell", value: "600D polyester" },
      { label: "Armour", value: "CE Level 2 protectors" },
      { label: "Visibility", value: "Reflective on shoulders, front and back" },
    ],
    sections: [
      {
        title: "Protection",
        items: [
          "CE Level 2 protectors",
          "Soft foam back pad",
        ],
      },
      {
        title: "Fit and storage",
        items: [
          "Hook-and-loop adjusters at waist and cuffs",
          "Multiple pockets",
          "Liners included (confirm with us)",
        ],
      },
    ],
    bestFor: ["City commuting", "Short rides", "New riders"],
    care: CARE,
  },

};

// ================= BRAND SECTIONS (order on the Jackets page) =================
export const brands = [
  { id: "dainese", name: "DAINESE", title: "DAINESE JACKETS", tagline: "Italian mesh jackets for hot-weather riding.", items: ["daineseAirFrame3", "daineseHerosphere"] },
  { id: "rynox", name: "RYNOX", title: "RYNOX JACKETS", tagline: "Touring, adventure and sport jackets.", items: ["rynoxAdventoPro", "rynoxDeltaGT", "rynoxTornadoPro4", "rynoxApexEvo", "rynoxAirGT4"] },
  { id: "dsg", name: "DSG", title: "DSG JACKETS", tagline: "Sport-fit jackets and body armour.", items: ["dsgRaceProSport", "dsgRaceProV3", "dsgApexV2", "dsgGPX", "dsgBionicPlus"] },
  { id: "bbg", name: "BBG", title: "BBG JACKETS", tagline: "Textile riding jackets.", items: ["bbgMarshal"] },
  { id: "lone-ranger", name: "LONE RANGER", title: "LONE RANGER JACKETS", tagline: "Value touring protection.", items: ["loneRangerAddonPro"] },
  { id: "scala", name: "SCALA", title: "SCALA JACKETS", tagline: "Everyday city riding.", items: ["scalaBlaze"] },
];
