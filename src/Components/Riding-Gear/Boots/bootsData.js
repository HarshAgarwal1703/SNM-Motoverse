// =========================================================
//  BOOTS DATA  – single source of truth for every boot page
//  Edit stock here: move a size in/out of `available` and the
//  product page automatically cuts / un-cuts that size.
//
//  Product fields (all optional except name / price / sizes / colors):
//    badges      short chips under the price
//    specs       the spec boxes (label + value)
//    features    4 quick "what makes it practical" boxes
//    protection  certified-protection panel (standard, rating, levels)
//    sections    detail cards with bullet lists (Construction, Comfort...)
//    bestFor     riding-style chips
//    sizeChart   [{ cols:[...], rows:[[...]] }]
//    care        accordion blocks (title + items)
// =========================================================

// ---------- BBG ----------
import BBGAnkleBlack1 from "../../../assets/Boots/BBGAnkleBlack1.JPG";
import BBGAnkleBlack2 from "../../../assets/Boots/BBGAnkleBlack2.JPG";
import BBGAnkleBlack3 from "../../../assets/Boots/BBGAnkleBlack3.JPG";
import BBGAnkleBlack4 from "../../../assets/Boots/BBGAnkleBlack4.JPG";
import BBGAnkleBlack5 from "../../../assets/Boots/BBGAnkleBlack5.JPG";
import BBGCalfBlack1 from "../../../assets/Boots/BBGCalfBlack1.JPG";
import BBGCalfBlack2 from "../../../assets/Boots/BBGCalfBlack2.JPG";
import BBGCalfBlack3 from "../../../assets/Boots/BBGCalfBlack3.JPG";
import BBGCalfBlack4 from "../../../assets/Boots/BBGCalfBlack4.JPG";
import BBGCalfRed1 from "../../../assets/Boots/BBGCalfRed1.JPG";
import BBGCalfRed2 from "../../../assets/Boots/BBGCalfRed2.JPG";
import BBGCalfRed3 from "../../../assets/Boots/BBGCalfRed3.JPG";
import BBGCalfRed4 from "../../../assets/Boots/BBGCalfRed4.JPG";

// ---------- DSG ----------
import GP1_1 from "../../../assets/Boots/DSG-GP1-BlackGreen1.JPG";
import GP1_2 from "../../../assets/Boots/DSG-GP1-BlackGreen2.JPG";
import GP1_3 from "../../../assets/Boots/DSG-GP1-BlackGreen3.JPG";
import GP1_4 from "../../../assets/Boots/DSG-GP1-BlackGreen4.JPG";
import GP1_5 from "../../../assets/Boots/DSG-GP1-BlackGreen5.JPG";
import GP1_6 from "../../../assets/Boots/DSG-GP1-BlackGreen6.JPG";
import GPX_1 from "../../../assets/Boots/DSG-GPX-BlackGreen1.JPG";
import GPX_2 from "../../../assets/Boots/DSG-GPX-BlackGreen2.JPG";
import GPX_3 from "../../../assets/Boots/DSG-GPX-BlackGreen3.JPG";
import GPX_4 from "../../../assets/Boots/DSG-GPX-BlackGreen4.JPG";

// ---------- HANLEH ----------
import Urbano1 from "../../../assets/Boots/HanlehUrbanoBlack1.JPG";
import Urbano2 from "../../../assets/Boots/HanlehUrbanoBlack2.JPG";
import Urbano3 from "../../../assets/Boots/HanlehUrbanoBlack3.JPG";
import Urbano4 from "../../../assets/Boots/HanlehUrbanoBlack4.JPG";

// ---------- RAIDA ----------
import Evo1 from "../../../assets/Boots/RaidaDiscoverEvoBlack1.JPG";
import Evo2 from "../../../assets/Boots/RaidaDiscoverEvoBlack2.JPG";
import Evo3 from "../../../assets/Boots/RaidaDiscoverEvoBlack3.JPG";
import Evo4 from "../../../assets/Boots/RaidaDiscoverEvoBlack4.JPG";
import Trail1 from "../../../assets/Boots/RaidaTrailCraftBlack1.JPG";
import Trail2 from "../../../assets/Boots/RaidaTrailCraftBlack2.JPG";
import Trail3 from "../../../assets/Boots/RaidaTrailCraftBlack3.JPG";
import Trail4 from "../../../assets/Boots/RaidaTrailCraftBlack4.JPG";

// ---------- TIGER (loaded by pattern, so exact file spelling doesn't matter) ----------
const loadImages = (modules) =>
  Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src]) => src);

const tigerX2Images = loadImages(
  import.meta.glob("../../../assets/Boots/TigerRacing*.{JPG,jpg}", { eager: true, import: "default" })
);
const tigerX1Images = loadImages(
  import.meta.glob("../../../assets/Boots/TigerXone*.{JPG,jpg}", { eager: true, import: "default" })
);

// ================= SIZE HELPERS =================
// rows: [label, optionalSub]  -> { label, unit, sub }
// label is what you list in `available`; unit is shown on the button (EU / UK / US)
const sizes = (unit, rows) =>
  rows.map(([label, sub]) => ({ label: String(label), unit, ...(sub ? { sub } : {}) }));

const BBG_SIZES = sizes("EU", [
  [40, "UK 6"], [41, "UK 7"], [42, "UK 8"], [43, "UK 9"],
  [44, "UK 10"], [45, "UK 11"], [46, "UK 12"], [47, "UK 13"],
]);

// Tiger Racing: stock sheet uses US sizes (US 8 = EU 41). UK from the Tiger size chart.
const TIGER_SIZES = sizes("US", [
  [8, "EU 41 · UK 7"], [9, "EU 42 · UK 7.5"], [10, "EU 43 · UK 8.5"],
  [10.5, "EU 44 · UK 9.5"], [11, "EU 45 · UK 10"], [12, "EU 46 · UK 11"],
]);

const TIGER_CHART = {
  title: "Tiger Racing size chart",
  cols: ["EU", "UK", "US", "Foot length (cm)"],
  rows: [
    ["39", "5.5", "7", "24.5 – 25"],
    ["40", "6", "7.5", "25 – 25.5"],
    ["41", "7", "8", "26 – 26.5"],
    ["42", "7.5", "9", "26.5 – 27"],
    ["43", "8.5", "10", "27 – 27.5"],
    ["44", "9.5", "10.5", "27.5 – 28"],
    ["45", "10", "11", "28 – 28.5"],
    ["46", "11", "12", "28.5 – 29"],
  ],
};

const BBG_CHART = {
  title: "BBG size chart",
  cols: ["EU", "UK"],
  rows: [["40", "6"], ["41", "7"], ["42", "8"], ["43", "9"], ["44", "10"], ["45", "11"], ["46", "12"], ["47", "13"]],
};

const DSG_CARE = [
  {
    title: "Cleaning",
    items: [
      "Wipe gently with a soft, damp cloth after every ride",
      "Use only mild, leather-safe cleaning agents",
      "Avoid detergents, solvents, polishes and harsh chemicals",
    ],
  },
  {
    title: "Drying & storage",
    items: [
      "Air-dry in a cool, ventilated area",
      "Keep away from direct sunlight, heaters and blowers",
      "Store in a cool, dry place and only when fully dry",
    ],
  },
  {
    title: "Usage & maintenance",
    items: [
      "Designed for motorcycle riding, not extended walking",
      "Do not drill, cut, dye, glue or modify the boots",
      "Condition the leather now and then and check zips, straps and flex zones",
    ],
  },
];

const RAIDA_WARRANTY = {
  title: "Warranty",
  items: [
    "1-year limited manufacturer warranty from date of purchase",
    "Covers manufacturing defects in stitching, sole bonding, zips, buckles and materials",
    "Does not cover crash damage, normal wear, water immersion or improper storage",
  ],
};

// ================= PRODUCTS =================
export const products = {
  // ---------------- BBG ----------------
  bbgAnkle: {
    brand: "BBG",
    name: "BBG RIDEPRO ANKLE BOOT",
    path: "/boots/bbg-ankle",
    price: "₹9,950",
    tagline: "Ankle-height boot for touring, commuting and street riding",
    type: "Ankle Riding Boot",
    badges: ["TPU SHIN · ANKLE · HEEL", "ANTI-SLIP SOLE", "NOT WATERPROOF"],
    sizes: BBG_SIZES,
    colors: [
      {
        name: "BLACK",
        images: [BBGAnkleBlack1, BBGAnkleBlack2, BBGAnkleBlack3, BBGAnkleBlack4, BBGAnkleBlack5],
        available: ["41", "42"],
      },
    ],
    about:
      "The BBG RidePro is built for riders who want solid protection without the bulk of a tall boot. Premium leather, molded TPU at the shin, ankle and heel, and a high-grip sole make it a dependable boot for the commute, highway and weekend rides.",
    bestFor: ["Daily commuting", "Touring", "Highway riding", "Street riding", "Track days", "Weekend rides"],
    specs: [
      { label: "TYPE", value: "Ankle-height riding boot" },
      { label: "UPPER", value: "Premium leather" },
      { label: "SHIN", value: "Molded TPU protector" },
      { label: "ANKLE & HEEL", value: "TPU protection" },
      { label: "TOE", value: "Reinforced toe area" },
      { label: "SOLE", value: "Multi-density anti-slip" },
      { label: "CLOSURE", value: "Adjustable closure system" },
      { label: "WATER", value: "Not waterproof" },
    ],
    features: [
      { title: "TPU PROTECTION", text: "Shin, ankle and heel armour." },
      { title: "FOOT PEG GRIP", text: "High-grip sole for a secure contact." },
      { title: "ADJUSTABLE FIT", text: "Closure lets you fine-tune the fit." },
      { title: "EVERYDAY DESIGN", text: "Ankle height, easy to wear all day." },
    ],
    sections: [
      { title: "Construction", items: ["Premium leather upper for structure and durability", "Ergonomic ankle-height riding design", "Flexible movement without the bulk of tall boots"] },
      { title: "Protection", items: ["Molded TPU shin protection", "TPU ankle protection", "TPU heel protection", "Reinforced toe area"] },
      { title: "Sole & Grip", items: ["Multi-density anti-slip sole", "High-grip foot-peg sole", "Practical traction when walking"] },
      { title: "Fit & Closure", items: ["Adjustable closure system", "Keeps the boot positioned securely while riding", "Comfortable for long rides"] },
    ],
    sizeChart: [BBG_CHART],
    care: [
      {
        title: "Care",
        items: [
          "Not waterproof – avoid heavy rain and prolonged water exposure",
          "Water can damage the leather surface and reduce product life",
          "Protect and condition the leather to keep its look and durability",
        ],
      },
    ],
    note: "Not waterproof. Verify your foot size before ordering.",
  },

  bbgCalf: {
    brand: "BBG",
    name: "BBG RACEPRO CALF BOOT",
    path: "/boots/bbg-calf",
    price: "₹12,999",
    tagline: "Calf-height racing boot for track and spirited street riding",
    type: "Calf-length Racing Boot",
    badges: ["TPU SHIN · ANKLE · HEEL", "REPLACEABLE TOE SLIDERS", "NOT WATERPROOF"],
    sizes: BBG_SIZES,
    colors: [
      {
        name: "BLACK",
        images: [BBGCalfBlack1, BBGCalfBlack2, BBGCalfBlack3, BBGCalfBlack4],
        available: ["42", "43", "44", "45"],
      },
      {
        name: "WHITE / RED",
        images: [BBGCalfRed1, BBGCalfRed2, BBGCalfRed3, BBGCalfRed4],
        available: ["43", "44", "45"],
      },
    ],
    about:
      "The BBG RacePro is a calf-height racing boot with reinforced TPU across the shin, ankle, heel and toe, plus replaceable toe sliders. It gives extra lower-leg coverage for track days, spirited rides and long-distance touring.",
    bestFor: ["Track days", "Spirited street riding", "Long-distance touring", "Performance riding", "Weekend canyon rides"],
    specs: [
      { label: "TYPE", value: "Calf-length racing boot" },
      { label: "UPPER", value: "Premium leather" },
      { label: "SHIN & ANKLE", value: "Molded / reinforced TPU" },
      { label: "HEEL", value: "TPU protection" },
      { label: "TOE", value: "Replaceable toe sliders" },
      { label: "SOLE", value: "Multi-density anti-slip" },
      { label: "CLOSURE", value: "Buckle + Velcro" },
      { label: "WATER", value: "Not waterproof" },
    ],
    features: [
      { title: "CALF COVERAGE", text: "Taller cut for more lower-leg protection." },
      { title: "TOE SLIDERS", text: "Replaceable sliders at the toe." },
      { title: "RACE FIT", text: "Ergonomic race-fit construction." },
      { title: "SECURE CLOSURE", text: "Buckle and Velcro for an adjustable fit." },
    ],
    sections: [
      { title: "Construction", items: ["Premium leather upper", "Calf-length racing boot design", "Ergonomic race-fit shape with practical flexibility"] },
      { title: "Protection", items: ["Molded TPU shin protector", "Reinforced TPU ankle protection", "TPU heel protection", "Reinforced toe with replaceable sliders"] },
      { title: "Sole & Grip", items: ["Multi-density anti-slip sole", "High-grip foot-peg sole", "Stable footing for track, street and touring"] },
      { title: "Fit & Closure", items: ["Durable buckle closure", "Velcro closure system", "Adjustable riding fit that keeps the boot in position"] },
    ],
    sizeChart: [BBG_CHART],
    care: [
      {
        title: "Care",
        items: [
          "Not waterproof – avoid heavy rain and prolonged water exposure",
          "Water damage is not covered under the manufacturer's warranty",
          "Condition the leather to protect the surface",
        ],
      },
    ],
    note: "Not waterproof. Verify your foot size before ordering.",
  },

  // ---------------- RAIDA ----------------
  raidaDiscoverEvo: {
    brand: "RAIDA",
    name: "RAIDA DISCOVER EVO",
    path: "/boots/raida-discover-evo",
    price: "₹9,000",
    tagline: "Lightweight touring boot with quick-lacing system",
    type: "Touring Boot",
    badges: ["ISI APPROVED", "QUICK LACING", "REFLECTIVE INSERT"],
    sizes: sizes("UK", [[6], [7], [8], [9], [10], [11], [12]]),
    colors: [{ name: "BLACK", images: [Evo1, Evo2, Evo3, Evo4], available: ["7", "8", "11", "12"] }],
    about:
      "The Discover EVO is a lightweight touring boot with TPU shin and ankle protection, a thermoformed toe cap and a steel-shank sole. A side zip, Velcro and the Fitgo quick-lacing system make it quick to put on and adjustable for larger calves.",
    bestFor: ["Touring", "Daily commuting", "Highway riding", "Weekend rides"],
    specs: [
      { label: "TYPE", value: "Touring boot" },
      { label: "UPPER", value: "Advanced microfibre" },
      { label: "LINING", value: "Breathable mesh + Aqdry" },
      { label: "PROTECTION", value: "TPU shin & ankle" },
      { label: "TOE", value: "Thermoformed toe cap" },
      { label: "SOLE", value: "Anti-slip rubber, steel shank" },
      { label: "CLOSURE", value: "YKK zip + Velcro + Fitgo lacing" },
      { label: "WARRANTY", value: "1 year (manufacturer)" },
    ],
    features: [
      { title: "QUICK ENTRY", text: "Side zip, Velcro and Fitgo quick lacing." },
      { title: "WATER REPELLENT", text: "Handles light rain and splashes." },
      { title: "GEL INSOLE", text: "Memory-foam gel insole for cushioning." },
      { title: "NIGHT VISIBILITY", text: "Rear reflective insert." },
    ],
    protection: {
      standard: "IS 15298 (Part 4) : 2017",
      rating: "ISI APPROVED",
      note: "Indian standard for personal protective footwear.",
    },
    sections: [
      { title: "Material", items: ["Advanced microfibre upper", "Breathable mesh liner", "Aqdry water-resistant lining", "Rugged anti-slip rubber sole", "Technical textured TPU shift pad for grip"] },
      { title: "Protection", items: ["TPU shin protection", "TPU protection at the ankle", "Thermoformed toe cap", "Reinforced heel counter", "Shock-absorbing sole with steel shank"] },
      { title: "Comfort", items: ["Orthopedic gel-padded insole with memory foam", "Lightweight construction", "Stretch panels for flexibility on and off the bike", "Comfort collar"] },
      { title: "Entry & Closure", items: ["YKK side zipper", "Velcro closures", "Fitgo quick-lacing system adjusts for larger calves", "Double-stitched in high-stress areas"] },
    ],
    care: [
      {
        title: "Wash & care",
        items: [
          "Wipe with a damp cloth after each ride",
          "Air-dry naturally – keep away from radiators and hairdryers",
          "Store in a cool, dry place away from direct sunlight",
          "Keep zips clean and lubricate them lightly if needed",
        ],
      },
      RAIDA_WARRANTY,
    ],
    note: "Water-repellent only – not fully waterproof. Verify your foot size before ordering.",
  },

  raidaTrailCraft: {
    brand: "RAIDA",
    name: "RAIDA TRAILCRAFT",
    path: "/boots/raida-trailcraft",
    price: "₹18,999",
    tagline: "CE Level 2 motocross and adventure boot",
    type: "Adventure / MX Boot",
    badges: ["CE EN 13634 LEVEL 2", "ISI APPROVED", "4 MICROMETRIC BUCKLES"],
    sizes: sizes("EU", [[42], [43], [44], [45], [46], [47], [48]]),
    colors: [{ name: "BLACK", images: [Trail1, Trail2, Trail3, Trail4], available: ["45", "46", "48"] }],
    about:
      "The TrailCraft is Raida's CE-certified off-road boot, built for motocross, enduro and adventure riding. TPU shin and ankle armour, plastic calf plates, reinforced toe and heel caps and four micrometric buckles give it strong protection and a secure fit.",
    bestFor: ["Off-road riding", "Adventure touring", "Enduro", "Motocross", "Trail riding"],
    specs: [
      { label: "TYPE", value: "Motocross / adventure boot" },
      { label: "UPPER", value: "Abrasion & oil-resistant microfibre" },
      { label: "LINING", value: "3D mesh + foam padding" },
      { label: "PROTECTION", value: "TPU shin, ankle, toe & heel" },
      { label: "SOLE", value: "Dual-density rubber" },
      { label: "CLOSURE", value: "4 buckles + Velcro" },
      { label: "CERTIFIED", value: "CE EN 13634:2017 Level 2" },
      { label: "WARRANTY", value: "1 year (manufacturer)" },
    ],
    features: [
      { title: "BROAD CALF FIT", text: "Comfortable across a range of calf sizes." },
      { title: "HEAT SHIELD", text: "Suede shield against engine heat." },
      { title: "SLIM TOE BOX", text: "Easier lever shifting, slimmer profile." },
      { title: "VEGAN FRIENDLY", text: "Synthetic upper, no leather." },
    ],
    protection: {
      standard: "EN 13634:2017",
      rating: "LEVEL 2",
      note: "Also ISI approved to IS 15298 (Part 4) : 2017.",
    },
    sections: [
      { title: "Material", items: ["Abrasion & oil-resistant microfibre synthetic upper", "Highly breathable 3D inner mesh lining with foam padding", "Injected and welded dual-density rubber sole", "Moulded EVA insole with antimicrobial treatment"] },
      { title: "Protection", items: ["TPU shin and ankle protection with high-density foam", "Injection-moulded plastic plates at the calf", "Reinforced TPU toe and heel caps", "Suede heat shield", "Double-density rubber sole for grip on foot pegs"] },
      { title: "Fit & Comfort", items: ["Broad calf compatibility", "Stretch panels at the rear for natural movement", "Foam-padded collar", "Generous heel support"] },
      { title: "Closure", items: ["4 micrometric adjustment buckles (replaceable)", "Adjustable Velcro closure", "Secure fit and ride control on rough terrain"] },
    ],
    care: [
      {
        title: "Care",
        items: [
          "Mild cleaning and natural air-drying only",
          "Do not machine wash or dry under direct heat",
          "Not waterproof – water crossings may let moisture in",
          "Do not store the boots damp",
        ],
      },
      RAIDA_WARRANTY,
    ],
    note: "Not waterproof. Raida lists TrailCraft in UK 6–12 – confirm the size you need with us before ordering.",
  },

  // ---------------- DSG ----------------
  dsgGP1: {
    brand: "DSG",
    name: "DSG GP-1 RIDING BOOT",
    path: "/boots/dsg-gp1",
    price: "₹9,500",
    tagline: "DSG's first performance boot – ankle-length, ventilated, CE rated",
    type: "Ankle-length Riding Boot",
    badges: ["CE EN 13634:2017 · 1-2-2-2", "3D AIR MESH", "REPLACEABLE TOE SLIDER"],
    sizes: sizes("UK", [[7], [8], [9], [10], [11], [12]]),
    colors: [
      {
        name: "BLACK / GREEN",
        images: [GP1_1, GP1_2, GP1_3, GP1_4, GP1_5, GP1_6],
        available: ["8", "9", "10", "11"],
      },
      // No Black / Red photos yet – it will show the gallery above until you add some
      { name: "BLACK / RED", images: [], available: ["9", "10", "11"] },
    ],
    about:
      "Developed after years of research and testing, the GP-1 is Dream Sporting Gear's first performance riding boot. Its ankle-length build mixes perforated and solid microfibre leather with 3D Air Mesh panels, TPU protection and a medial-entry closure, which suits spirited road riding and everyday urban use.",
    bestFor: ["Spirited road riding", "Urban riding", "Daily commuting", "Weekend runs"],
    specs: [
      { label: "TYPE", value: "Ankle-length performance boot" },
      { label: "UPPER", value: "Microfibre leather + 3D Air Mesh" },
      { label: "CE RATING", value: "EN 13634:2017 · 1-2-2-2" },
      { label: "PROTECTION", value: "TPU heel, ankle & toe-shift zone" },
      { label: "TOE", value: "Replaceable bi-injected slider" },
      { label: "ENTRY", value: "Medial YKK zip + Velcro strap" },
      { label: "FOOTBED", value: "Removable PU foam" },
      { label: "SOLE", value: "DSG performance rubber" },
    ],
    features: [
      { title: "VENTILATED", text: "Perforated leather and 3D Air Mesh panels." },
      { title: "EASY ENTRY", text: "Medial zip with TPU pull tab for gloved hands." },
      { title: "RIDE CONTROL", text: "Streamlined forefoot for natural feel on controls." },
      { title: "WET GRIP", text: "Tread pattern channels water away." },
    ],
    protection: {
      standard: "EN 13634:2017",
      rating: "1-2-2-2",
      levels: [
        { label: "Height of upper", level: "1" },
        { label: "Abrasion resistance", level: "2" },
        { label: "Impact-cut resistance", level: "2" },
        { label: "Transverse rigidity", level: "2" },
      ],
      note: "Certificate No. CM-63379/1026",
    },
    sections: [
      { title: "Construction", items: ["Abrasion-resistant microfibre leather, perforated and non-perforated panels", "3D Air Mesh panels across the upper", "Ergonomically shaped forefoot and ankle-length profile", "Reinforced stitching and premium YKK zipper"] },
      { title: "Protection", items: ["External TPU on heel, ankle and toe-shift zone", "High-density internal construction around ankle and heel", "Replaceable bi-injected TPU toe slider"] },
      { title: "Comfort & Fit", items: ["Low-cut design for mobility with a secure fit", "High-density 3D mesh padding and lining", "Flexible zones for natural ankle movement", "Removable anatomical PU foam footbed"] },
      { title: "Ventilation", items: ["Perforated microfibre leather panels", "3D Air Mesh across the upper section", "Breathable 3D mesh lining reduces heat build-up"] },
      { title: "Entry & Closure", items: ["Medial-entry YKK zipper", "Angled Velcro ankle strap for an adjustable fit", "Integrated TPU pull tab"] },
      { title: "Sole & Control", items: ["DSG performance rubber sole", "Custom tread channels water away", "Reinforced toe-shift zone for repeated gear changes"] },
    ],
    care: DSG_CARE,
    note: "Verify your foot size before ordering. Sizes are UK.",
  },

  dsgGPX: {
    brand: "DSG",
    name: "DSG GP-X RIDING BOOT",
    path: "/boots/dsg-gpx",
    price: "₹13,500",
    tagline: "Full-length boot for street, touring and track – CE 2-2-2-2",
    type: "Full-length Riding Boot",
    badges: ["CE EN 13634:2017 · 2-2-2-2", "WATER-RESISTANT SHELL", "TPU ARMOUR"],
    sizes: sizes("UK", [[7], [8], [9], [10], [11], [12]]),
    colors: [
      { name: "BLACK / GREEN", images: [GPX_1, GPX_2, GPX_3, GPX_4], available: ["10", "11"] },
      // No Black / Red photos yet – it will show the gallery above until you add some
      { name: "BLACK / RED", images: [], available: ["10"] },
    ],
    about:
      "The GP-X pairs a durable, water-resistant microfibre leather shell with comprehensive TPU protection and a performance-focused fit. Ventilated calf panels, ergonomic flex zones and a replaceable toe slider make it a single boot for street riding, long-distance touring and track use.",
    bestFor: ["Street riding", "Long-distance touring", "Track days", "Highway riding"],
    specs: [
      { label: "TYPE", value: "Full-length performance boot" },
      { label: "SHELL", value: "Water-resistant microfibre leather" },
      { label: "CE RATING", value: "EN 13634:2017 · 2-2-2-2" },
      { label: "ARMOUR", value: "Bi-injected TPU shin, ankle, heel" },
      { label: "TOE", value: "Replaceable bi-injected slider" },
      { label: "ENTRY", value: "Medial YKK zip + Velcro flap" },
      { label: "VENTILATION", value: "Mesh calf panels" },
      { label: "SOLE", value: "DSG performance rubber" },
    ],
    features: [
      { title: "CE LEVEL 2", text: "Level 2 in all four rated categories." },
      { title: "FLEX BELLOWS", text: "Instep and Achilles flex for easy walking." },
      { title: "CALF VENTS", text: "Protective mesh panels for airflow." },
      { title: "ADJUSTABLE CALF", text: "Oversized Velcro flap secures the zip." },
    ],
    protection: {
      standard: "EN 13634:2017",
      rating: "2-2-2-2",
      levels: [
        { label: "Height of upper", level: "2" },
        { label: "Abrasion resistance", level: "2" },
        { label: "Impact-cut resistance", level: "2" },
        { label: "Transverse rigidity", level: "2" },
      ],
      note: "Certificate No. CM-63380/1026",
    },
    sections: [
      { title: "Construction", items: ["Water-resistant microfibre leather outer shell", "Bi-injected TPU armour on shin, ankle and heel", "Concealed reinforcement supports the lateral ankle", "Large TPU DSG Alpha branding on the shin", "Premium YKK zipper and reinforced stitching"] },
      { title: "Protection", items: ["External TPU armour on shin, ankle, toe and heel", "Integrated lateral ankle reinforcement", "High-density internal padding absorbs impact", "Replaceable bi-injected TPU toe slider"] },
      { title: "Comfort & Fit", items: ["Ergonomic last for a precise, performance fit", "Shaped forefoot for natural foot position", "Large flex bellows at instep and Achilles", "Removable anatomical PU foam footbed"] },
      { title: "Ventilation", items: ["Protective mesh panels at the calves", "Ventilated build reduces heat on demanding rides"] },
      { title: "Entry & Closure", items: ["Medial entry for a wide opening", "YKK zipper for secure closure", "Oversized Velcro flap secures the zip and adjusts calf fit"] },
      { title: "Sole & Control", items: ["Exclusive DSG performance rubber compound", "Custom tread channels water away", "Structured sole for stability riding or walking"] },
    ],
    care: DSG_CARE,
    note: "Performance fit – check calf comfort before ordering. Sizes are UK.",
  },

  // ---------------- TIGER ----------------
  tigerX1: {
    brand: "TIGER RACING",
    name: "TIGER X1 PRO",
    path: "/boots/tiger-x1-pro",
    price: "₹13,900",
    tagline: "Road-sport boot with movable dual-shaft system",
    type: "Road-sport Riding Boot",
    badges: ["MOVABLE DUAL SHAFT", "METAL TOE SLIDER", "HEEL VENTILATION"],
    sizes: TIGER_SIZES,
    colors: [{ name: "BLACK", images: tigerX1Images, available: ["8", "9", "10.5", "11", "12"] }],
    about:
      "Built around a movable dual-shaft system and a high-strength protection structure, the TR X-ONE delivers race-like control with real comfort. A light, flexible build makes gear changes and braking precise, which suits road riders who want a sporty boot.",
    bestFor: ["Road-sport riding", "Spirited rides", "Long-distance riding", "Track days"],
    specs: [
      { label: "TYPE", value: "Road-sport riding boot" },
      { label: "UPPER", value: "Microfibre leather" },
      { label: "ANKLE", value: "Movable dual-shaft system" },
      { label: "PROTECTION", value: "TPU shin plate + heel wrap" },
      { label: "TOE", value: "Metal slider + reinforced TPU" },
      { label: "CLOSURE", value: "Hidden zip + Velcro buckle" },
      { label: "SOLE", value: "Composite rubber, anti-slip" },
      { label: "VENTILATION", value: "Heel ventilation system" },
    ],
    features: [
      { title: "FLEX CONTROL", text: "Dual shaft frees the ankle for shifting." },
      { title: "SHIFT PANEL", text: "Rubber anti-slip gear-shifter panel." },
      { title: "SECURE ENTRY", text: "Hidden zip, Velcro and rear buckle." },
      { title: "WET & DRY GRIP", text: "Embossed anti-slip outsole." },
    ],
    sections: [
      { title: "Design", items: ["Aggressive road-sport design with a premium finish", "Microfibre leather upper, resistant to wear and ageing", "Ergonomic profile for natural foot movement", "Elastic flex panels at the upper and heel"] },
      { title: "Protection", items: ["Metal anti-collision toe slider with reinforced TPU", "TPU-reinforced shin plate", "Heel wrap protection", "Movable dual-shaft structure for control"] },
      { title: "Comfort", items: ["Soft breathable lining with thick sponge cushioning", "Heel ventilation for airflow and moisture release", "Elastic flex zones for walking and aggressive riding"] },
      { title: "Sole & Closure", items: ["High-density composite rubber sole", "Embossed pattern for traction and stability", "Hidden zipper + Velcro buckle + rear adjustable buckle", "Suits thicker calves"] },
    ],
    sizeChart: [TIGER_CHART],
    note: "Sizes are shown as US with EU / UK equivalents. Verify your foot size before ordering.",
  },

  tigerX2: {
    brand: "TIGER RACING",
    name: "TIGER X2 PRO",
    path: "/boots/tiger-x2-pro",
    price: "₹13,900",
    tagline: "Racing boot with titanium sliders and dual-pivot ankle",
    type: "Racing Boot",
    badges: ["TITANIUM SLIDERS", "DUAL-PIVOT ANKLE", "INNER BOOT SYSTEM"],
    sizes: TIGER_SIZES,
    colors: [
      { name: "WHITE / BLACK", images: tigerX2Images, available: ["8", "10.5", "12"] },
      // No separate Black / White photos yet – shows the gallery above until you add some
      { name: "BLACK / WHITE", images: [], available: ["9", "10"] },
    ],
    about:
      "The TR Tiger X TWO is a racing boot made for riders who want high protection, comfort and durability on both track and road. It has a TPU protective shell, replaceable titanium alloy sliders, a double-pivot ankle and an integrated inner boot with adjustable lacing.",
    bestFor: ["Track days", "Spirited street riding", "Racing", "Performance riding"],
    specs: [
      { label: "TYPE", value: "Racing boot" },
      { label: "UPPER", value: "Breathable microfibre" },
      { label: "SHELL", value: "TPU shell + PP components" },
      { label: "SLIDERS", value: "Titanium alloy, toe & heel" },
      { label: "ANKLE", value: "Double-pivot movable axis" },
      { label: "GEAR SHIFT", value: "TPU anti-skid plate" },
      { label: "INNER BOOT", value: "Integrated, adjustable lacing" },
      { label: "SOLE", value: "Anti-slip rubber" },
    ],
    features: [
      { title: "TITANIUM SLIDERS", text: "Replaceable sliders at toe and heel." },
      { title: "DUAL PIVOT", text: "Controlled ankle movement, secure position." },
      { title: "VENTED UPPER", text: "Ventilation holes reduce heat and stuffiness." },
      { title: "INNER BOOT", text: "Slide-to-adjust lacing for a snug fit." },
    ],
    sections: [
      { title: "Protection", items: ["TPU protective shell with reinforced impact components", "Replaceable titanium alloy sliders at toe and heel", "Selected PP protective material, light and wear-resistant", "Anti-scalding, heat-insulating layer"] },
      { title: "Ankle & Control", items: ["Double-pivot movable axis for controlled movement", "TPU gear-shift plate, anti-skid and wear-resistant", "Secure, supportive riding position"] },
      { title: "Comfort & Fit", items: ["Breathable microfibre upper with ventilation holes", "Integrated inner boot for a more secure fit", "Adjustable lacing fine-tunes fit around the foot"] },
      { title: "Sole", items: ["Durable rubber outsole", "Textured anti-slip pattern for grip and stability", "Cushioning that eases walking pressure"] },
    ],
    sizeChart: [TIGER_CHART],
    note: "Sizes are shown as US with EU / UK equivalents. Verify your foot size before ordering.",
  },

  // ---------------- HANLEH ----------------
  hanlehUrbano: {
    brand: "HANLEH",
    name: "HANLEH URBANO",
    path: "/boots/hanleh-urbano",
    price: "₹4,999",
    tagline: "Motorcycle sneaker with protection for everyday use",
    type: "Urban Riding Shoe",
    badges: ["CLOUD INSOLE", "EVA MIDSOLE", "RUBBER OUTSOLE"],
    sizes: sizes("UK", [
      [6, "EU 40"], [7, "EU 41"], [8, "EU 42"], [9, "EU 43"], [10, "EU 44"], [11, "EU 45"], [12, "EU 46"],
    ]),
    colors: [
      { name: "BLACK", images: [Urbano1, Urbano2, Urbano3, Urbano4], available: ["6", "8", "9", "10", "11"] },
    ],
    about:
      "The HanLeh Urbano is a versatile motorcycle sneaker for urban riders. It is light and resilient, with the look of a streetwear sneaker and the protection of riding footwear, so it works for the office, café stops and weekend runs.",
    bestFor: ["City commuting", "Café rides", "Weekend runs", "Everyday wear"],
    specs: [
      { label: "TYPE", value: "Urban riding sneaker" },
      { label: "BRAND", value: "HanLeh" },
      { label: "INSOLE", value: "HanLeh Cloud insole" },
      { label: "MIDSOLE", value: "EVA with reinforcement" },
      { label: "OUTSOLE", value: "Rubber, high traction" },
      { label: "STYLE", value: "Streetwear sneaker" },
      { label: "SIZE SYSTEM", value: "UK / EU" },
      { label: "COLOUR", value: "Black" },
    ],
    features: [
      { title: "CLOUD INSOLE", text: "Soft cushioning for longer rides." },
      { title: "EVA MIDSOLE", text: "Reinforced for shock absorption and stability." },
      { title: "GRIP", text: "Rubber outsole grips on any surface." },
      { title: "STREET STYLE", text: "Looks like a sneaker, rides like a boot." },
    ],
    sections: [
      { title: "Comfort", items: ["HanLeh Cloud insole for soft cushioning", "Lightweight, all-day wear", "Sneaker styling for off-bike use"] },
      { title: "Sole", items: ["EVA midsole with reinforcement for shock absorption and stability", "Rubber outsole with excellent grip and traction"] },
    ],
    note: "Verify your foot size before ordering. Sizes are UK with EU equivalents.",
  },
};

// ================= BRAND SECTIONS (order on the front page) =================
export const brands = [
  { id: "bbg", name: "BBG", title: "BBG BOOT COLLECTION", tagline: "Ankle and calf boots for everyday and sport riding.", items: ["bbgAnkle", "bbgCalf"] },
  { id: "raida", name: "RAIDA", title: "RAIDA BOOT COLLECTION", tagline: "Touring and adventure boots built for the long road.", items: ["raidaDiscoverEvo", "raidaTrailCraft"] },
  { id: "dsg", name: "DSG", title: "DSG BOOT COLLECTION", tagline: "Sporty riding boots in bold colourways.", items: ["dsgGP1", "dsgGPX"] },
  { id: "tiger", name: "TIGER RACING", title: "TIGER RACING COLLECTION", tagline: "Race-inspired boots for spirited riders.", items: ["tigerX1", "tigerX2"] },
  { id: "hanleh", name: "HANLEH", title: "HANLEH COLLECTION", tagline: "Urban riding footwear for the city.", items: ["hanlehUrbano"] },
];