// =========================================================
//  NHK DATA  – single source of truth for every NHK helmet page
//
//  HOW TO EDIT STOCK:  change the STOCK object just below.
//  Put the sizes you actually have in the array. A size that is
//  missing is cut / struck-through on the product page, and a helmet
//  with an empty array shows SOLD OUT on the front page.
//
//  Product data (prices, descriptions, features, ECE / ISI, sizes,
//  weight) comes from nhkindia.com. Photos come from src/assets/NHK.
// =========================================================

// ---------- Your contact details (leave "" to hide a button) ----------
export const CONTACT = {
  whatsapp: "", // digits only with country code, e.g. "919876543210"
  phone: "",     // e.g. "+919876543210"
  instagram: "", // full URL, e.g. "https://instagram.com/yourshop"
};

// ---------- STOCK (edit me) ----------
// Defaults follow the sizes listed on nhkindia.com. Helmets that nhkindia.com
// shows as sold out are set to S/M/L here because you hold them in your shop –
// please correct these to your real stock.
const ALL = ["S", "M", "L"];
export const STOCK = {
  gprRemy2: ALL,
  alonsoStarwhite8: ALL,
  alonsoBlack11: ALL,
  boBen6: ["S"],
  boBen10: ALL,
  commutrackGreen: ["S", "L"],
  commutrackRed: ALL,
  doodles: ALL,
  glorySpark: ALL,
  kanji1: ALL,
  matteoFerrari2: ALL,
  pesona: ["S"],
  robertBlackBlue: ALL,
  solidMattBlack: ALL,
  triangleBlackBlue: ALL,
  wayangGreyBlack: ALL,
  wingstarRedBlack: ALL,
};

// =========================================================
//  PHOTO LOADER
//  All JPGs in src/assets/NHK are loaded once. Each product asks for
//  its photos by file-name prefix, e.g. pick("NHKK5RDoodles") returns
//  NHKK5RDoodles1.JPG, NHKK5RDoodles2.JPG … in number order.
//  Files must be real JPGs (iPhone HEIC photos will not show in browsers).
//  Path is relative to THIS file: change it if the folder moves.
// =========================================================
const modules = import.meta.glob("../../../assets/NHK/*.{JPG,jpg,JPEG,jpeg}", {
  eager: true,
  import: "default",
});

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9.]/g, "");

const files = Object.entries(modules).map(([path, src]) => ({
  key: norm(path.split("/").pop()),
  src,
}));

// digits: how many digits follow the prefix (the photo number)
const pick = (prefix, digits = "+") => {
  const re = new RegExp(`^${norm(prefix)}\\d${digits === "+" ? "+" : `{${digits}}`}\\.`);
  return files
    .filter((f) => re.test(f.key))
    .sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true }))
    .map((f) => f.src);
};

// ================= SIZE HELPERS =================
const SIZES = [
  { label: "S", unit: "", sub: "55 – 56 cm" },
  { label: "M", unit: "", sub: "57 – 58 cm" },
  { label: "L", unit: "", sub: "59 – 60 cm" },
];

const NHK_CHART = {
  title: "NHK helmet size chart",
  cols: ["Size", "Head circumference (cm)", "Head circumference (in)"],
  rows: [
    ["S", "55 – 56", "21.7 – 22.0"],
    ["M", "57 – 58", "22.4 – 22.8"],
    ["L", "59 – 60", "23.2 – 23.6"],
  ],
};

const HOW_TO_MEASURE = {
  title: "How to measure your head",
  items: [
    "Wrap a soft tape measure around your head, about 2 cm above your eyebrows and ears",
    "Keep the tape level all the way round and note the largest reading in cm",
    "Match that number to the chart above – if you fall between two sizes, try the smaller one first",
    "A correct fit is snug on the cheeks, firm with no pressure points, and the helmet should not rotate when you shake your head",
  ],
};

const CARE = [
  {
    title: "Care & cleaning",
    items: [
      "Wipe the shell with a soft damp cloth and mild soap – no petrol, solvents or abrasive cleaners",
      "Take out the liner and wash it by hand in cool water with mild soap, then air-dry",
      "Clean the visor with water and a soft microfibre cloth only",
      "Store in a cool, dry place away from direct sunlight and never hang it by the chin strap",
      "Replace any helmet that has taken a hard impact, even if it looks fine",
    ],
  },
  {
    title: "Warranty",
    items: [
      "NHK India lists a 5-year shell warranty on its helmets",
      "Full terms are in NHK India's warranty policy – ask us if you need help with a claim",
    ],
  },
];

// ================= SHARED CONTENT =================
const K5R_COMMON = {
  brand: "NHK",
  series: "K5R",
  price: "₹6,799",
  type: "Full-face street helmet",
  sizes: SIZES,
  badges: ["ECE 22.06 · ISI", "DUAL VISOR", "PINLOCK READY"],
  specs: [
    { label: "TYPE", value: "Full-face street helmet" },
    { label: "SHELL", value: "Thermo-polymer" },
    { label: "CERTIFIED", value: "ECE 22.06 + ISI" },
    { label: "VISOR", value: "Dual – Pinlock-ready + sun visor" },
    { label: "RETENTION", value: "Reinforced double D-ring" },
    { label: "LINER", value: "Removable, washable" },
    { label: "WEIGHT", value: "Approx. 1,450 g" },
    { label: "WARRANTY", value: "5-year shell (NHK India)" },
  ],
  features: [
    { title: "DUAL VISOR", text: "Pinlock-ready clear visor plus an internal sun visor." },
    { title: "QUICK-RELEASE VISOR", text: "Swap the visor quickly when you need to." },
    { title: "DOUBLE D-RING", text: "Reinforced retention for a secure, dependable fit." },
    { title: "WASHABLE LINER", text: "Removable hypoallergenic liner, easy to keep fresh." },
  ],
  protection: {
    standard: "ECE 22.06",
    rating: "ECE · ISI",
    note: "Certified to ECE 22.06 and ISI. Designed for street use only.",
  },
  sections: [
    { title: "Shell", items: ["Advanced thermo-polymer shell – lightweight and durable", "Aerodynamic design reduces drag for stable performance at speed", "Approximately 1,450 g to keep neck fatigue down"] },
    { title: "Safety", items: ["ECE 22.06 and ISI certified", "Reinforced double D-ring retention system"] },
    { title: "Ventilation", items: ["Strategically placed air vents for optimised airflow", "Multiple vents for comfort on longer rides"] },
    { title: "Visor", items: ["Dual visor system", "Scratch-resistant, Pinlock-ready main visor", "Internal sun visor for bright days", "Quick-release visor system"] },
    { title: "Interior", items: ["Removable and washable liner", "Hypoallergenic liner material"] },
  ],
  bestFor: ["Daily commuting", "City riding", "Highway rides", "Weekend rides", "Touring"],
  sizeChart: [NHK_CHART],
  care: [HOW_TO_MEASURE, ...CARE],
  note: "Street use only – not suitable for racing tracks. Colour may differ slightly from the photos. Verify your head size before ordering.",
};

const GPR_COMMON = {
  brand: "NHK",
  series: "GP R TECH STREET",
  price: "₹8,699",
  type: "Full-face street helmet (race replica)",
  sizes: SIZES,
  badges: ["RACE REPLICA", "DUAL SHELL OPTIONS", "AERO FLOW"],
  specs: [
    { label: "TYPE", value: "Race-replica street helmet" },
    { label: "SHELL", value: "Thermo-polymer, dual shell sizes" },
    { label: "LINER", value: "Noise-reducing inner lining" },
    { label: "AIRFLOW", value: "Aero-flow system" },
    { label: "VISOR", value: "Central lock + quick change" },
    { label: "PINLOCK", value: "Lens not included" },
    { label: "WEIGHT", value: "Approx. 1,650 g (±50)" },
    { label: "USE", value: "Street only" },
  ],
  features: [
    { title: "RACE REPLICA", text: "Based on the shell NHK uses in championships worldwide." },
    { title: "QUIET LINER", text: "New inner lining for noise reduction and comfort." },
    { title: "AERO FLOW", text: "Airflow system designed to avoid turbulence." },
    { title: "CENTRAL LOCK", text: "Visor lock plus quick-change visor system." },
  ],
  sections: [
    { title: "Shell", items: ["Thermo-polymer shell – a replica of the racing shell, built as the street series", "Two shell versions for a better fit across sizes", "Aerodynamic profile with an aero-flow dynamic system"] },
    { title: "Interior", items: ["New inner lining system for maximum noise reduction", "Cool feeling and optimal comfort on longer rides"] },
    { title: "Visor", items: ["Central locking mechanism for visor security", "Quick-change visor system for easy swaps", "Pinlock anti-fog lens is not included"] },
    { title: "Weight", items: ["Approximately 1,650 g (±50 g)"] },
  ],
  bestFor: ["Sport riding", "Spirited street rides", "Highway rides", "Weekend rides", "Race-look fans"],
  sizeChart: [NHK_CHART],
  care: [HOW_TO_MEASURE, ...CARE],
  note: "Street use only – not suitable for racing tracks. Colour may differ slightly from the photos. Verify your head size before ordering.",
};

// builds a product from a template + the bits that differ
const make = (base, key, o) => {
  const images = pick(o.photos, o.digits);
  if (o.cover) images.unshift(...images.splice(o.cover - 1, 1));
  return {
  ...base,
  ...o,
  path: `/nhk/${o.slug}`,
  colors: [
    {
      name: o.colour,
      images,
      available: STOCK[key] ?? [],
    },
  ],
  };
};

// ================= PRODUCTS =================
export const products = {
  // ---------------- GPR TECH ----------------
  gprRemy2: make(GPR_COMMON, "gprRemy2", {
    slug: "gpr-tech-street-remy-2-tribe",
    name: "NHK GPR TECH STREET REMY #2",
    colour: "TRIBE · GLOSS",
    photos: "NHKGPRTechStreetRemy2TribeGloss",
    tagline: "Race-replica street helmet with a tribal graphic in black, orange, green and blue",
    about:
      "The GP R Tech Street is NHK's replica of the shell used in championships around the world, built for the street. The Remy #2 Tribe Gloss wears a bold tribal graphic over a glossy finish, with a noise-reducing liner, an aero-flow system and a centrally locked, quick-change visor.",
  }),

  // ---------------- K5R · RIDER SERIES ----------------
  alonsoStarwhite8: make(K5R_COMMON, "alonsoStarwhite8", {
    slug: "k5r-alonso-starwhite-8",
    name: "NHK K5R ALONSO STARWHITE #8",
    colour: "STAR WHITE · GLOSSY",
    photos: "NHKK5RAlonsoLopez8",
    digits: 1,
    tagline: "Glossy white and red rider-number graphic",
    about:
      "The K5R Alonso Starwhite #8 pairs a glossy white shell with red graphic work and the rider's number. It has the full K5R kit: dual visor, quick-release system, ventilation and an ECE 22.06 and ISI certified shell.",
  }),
  alonsoBlack11: make(K5R_COMMON, "alonsoBlack11", {
    slug: "k5r-alonso-black-11",
    name: "NHK K5R ALONSO BLACK #11",
    colour: "BLACK · GLOSSY",
    photos: "NHKK5RAlonsoLopez11",
    digits: 1,
    cover: 5, // photo 115 is the front view
    tagline: "Glossy black with neon yellow and pink street graphics",
    about:
      "The K5R Alonso Black #11 is a glossy black helmet with neon yellow, pink and white graphics that stand out at night and in traffic. It carries the same ECE 22.06 and ISI certified shell, dual visor and washable liner as the rest of the K5R range.",
  }),
  boBen6: make(K5R_COMMON, "boBen6", {
    slug: "k5r-bo-bendsneyder-6",
    name: "NHK K5R BO BENDSNEYDER #6",
    colour: "GLOSSY",
    photos: "NHKK5RBoBendsneyder6GlossBlack",
    tagline: "Blue, black and green geometric graphic with the rider's number 64",
    about:
      "The K5R Bo Bendsneyder #6 uses a layered blue, black and green graphic with the rider's 64 number. A thermo-polymer shell, dual visor and double D-ring retention keep it practical for daily riding.",
  }),
  boBen10: make(K5R_COMMON, "boBen10", {
    slug: "k5r-bo-bendsneyder-10",
    name: "NHK K5R BO BENDSNEYDER #10",
    colour: "GLOSSY",
    photos: "NHKK5RBoBendsneyder10GlossBlack",
    tagline: "Comic-style red, green and black graphic",
    about:
      "The K5R Bo Bendsneyder #10 is the loud one: a comic-book graphic in red, green and black with big lettering across the shell. Underneath it is the same ECE 22.06 and ISI certified K5R shell with a dual visor and washable liner.",
  }),
  matteoFerrari2: make(K5R_COMMON, "matteoFerrari2", {
    slug: "k5r-matteo-ferrari-2",
    name: "NHK K5R MATTEO FERRARI #2",
    colour: "WHITE / BLUE · GLOSSY",
    photos: "NHKK5RMatteoFerrari2GlossWhiteBlue",
    tagline: "White shell with Italian tricolour stripes and blue accents",
    about:
      "The K5R Matteo Ferrari #2 has a glossy white shell with green and red tricolour striping, blue accents and the rider's number 11. It uses the standard K5R safety and visor setup.",
  }),
  robertBlackBlue: make(K5R_COMMON, "robertBlackBlue", {
    slug: "k5r-robert-black-blue",
    name: "NHK K5R ROBERT",
    colour: "BLACK / BLUE · GLOSSY",
    photos: "NHKK5RRobertBlackBlueGlossy",
    tagline: "Neon yellow, blue and black racing graphic",
    about:
      "The K5R Robert pairs neon yellow with blue and black in a racing-style graphic that is easy to spot on the road. It has the K5R dual visor, ventilation and ECE 22.06 and ISI certified shell.",
  }),

  // ---------------- K5R · GRAPHICS ----------------
  commutrackGreen: make(K5R_COMMON, "commutrackGreen", {
    slug: "k5r-commutrack-black-green",
    name: "NHK K5R COMMUTRACK",
    colour: "BLACK / GREEN · GLOSSY",
    photos: "NHKK5RCommutrackBlackGreenGlossy",
    tagline: "Black and white with neon green accents",
    about:
      "The K5R Commutrack Black Green mixes a glossy black shell with white panels and neon green lines. It is a clean, sporty look for the daily commute, with the full K5R feature set.",
  }),
  commutrackRed: make(K5R_COMMON, "commutrackRed", {
    slug: "k5r-commutrack-black-red",
    name: "NHK K5R COMMUTRACK",
    colour: "BLACK / RED · GLOSSY",
    photos: "NHKK5RCommutrackBlackRedGlossy",
    tagline: "Black and white with red accents",
    about:
      "The K5R Commutrack Black Red uses the same sporty layout as the green version, finished in glossy black with white panels and red highlights.",
  }),
  doodles: make(K5R_COMMON, "doodles", {
    slug: "k5r-doodles",
    name: "NHK K5R DOODLES",
    colour: "BLACK / GREY",
    photos: "NHKK5RDoodles",
    tagline: "Hand-drawn doodle graphic in black, grey and white",
    about:
      "The K5R Doodles is covered in a playful hand-drawn graphic in black, grey and white. It carries the standard K5R certified shell, dual visor and washable liner.",
  }),
  glorySpark: make(K5R_COMMON, "glorySpark", {
    slug: "k5r-glory-spark",
    name: "NHK K5R GLORY SPARK",
    colour: "BLACK / BLUE · GLOSSY",
    photos: "NHKK5RGlorySpark",
    tagline: "Blue and orange street-art graffiti on black",
    about:
      "The K5R Glory Spark brings blue and orange graffiti-style lettering to a glossy shell. A good pick if you want a street-art look with proper ECE 22.06 and ISI protection.",
  }),
  kanji1: make(K5R_COMMON, "kanji1", {
    slug: "k5r-kanji-1",
    name: "NHK K5R KANJI #1",
    colour: "BLACK · GLOSSY",
    photos: "NHKK5RKanji1BlackGlossy",
    tagline: "Deep glossy black with kanji-style detailing",
    about:
      "The K5R Kanji #1 has a deep glossy black finish with subtle kanji-inspired detail. It has a dual visor with Pinlock-ready main visor, ventilation and a washable liner.",
  }),
  pesona: make(K5R_COMMON, "pesona", {
    slug: "k5r-pesona-technology",
    name: "NHK K5R PESONA TECHNOLOGY",
    colour: "GLOSSY",
    photos: "NHKK5RPesonaTeknologi",
    tagline: "Teal, purple and white ornamental graphic",
    about:
      "The K5R Pesona Technology is decorated with a detailed ornamental pattern in teal, purple, red and white. It follows the standard K5R setup with a certified shell and dual visor.",
  }),
  triangleBlackBlue: make(K5R_COMMON, "triangleBlackBlue", {
    slug: "k5r-triangle-black-blue",
    name: "NHK K5R TRIANGLE",
    colour: "BLACK / BLUE · GLOSSY",
    photos: "NHKK5RTriangleBlackBlue",
    tagline: "Dark navy and black with sharp triangular graphics",
    about:
      "The K5R Triangle Black Blue uses sharp triangular shapes in navy, black and white with red touches around the visor.",
  }),
  wingstarRedBlack: make(K5R_COMMON, "wingstarRedBlack", {
    slug: "k5r-wingstar-red-black",
    name: "NHK K5R WINGSTAR",
    colour: "RED / BLACK · GLOSSY",
    photos: "NHKK5RWingstarBlack",
    tagline: "Glossy black with silver and red wing graphic",
    about:
      "The K5R Wingstar Red Black has a wing-style graphic in silver, red and black across the shell. It carries the full K5R feature list, including the dual visor and ECE 22.06 and ISI certification.",
  }),

  // ---------------- K5R · MATT FINISH ----------------
  solidMattBlack: make(K5R_COMMON, "solidMattBlack", {
    slug: "k5r-solid-black-matt",
    name: "NHK K5R SOLID BLACK",
    colour: "BLACK · MATT",
    photos: "NHKK5RSolidMattBlack",
    tagline: "Plain matt black – simple, stealthy, no graphics",
    about:
      "The K5R Solid Black Matt is a plain matte black helmet. The non-reflective finish resists fingerprints and minor marks, and it suits any motorcycle.",
  }),
  wayangGreyBlack: make(K5R_COMMON, "wayangGreyBlack", {
    slug: "k5r-wayang-grey-black-matt",
    name: "NHK K5R WAYANG",
    colour: "GREY / BLACK · MATT",
    photos: "NHKK5RWayangBlackSilver",
    tagline: "Matt grey and black with wayang-inspired line art",
    about:
      "The K5R Wayang is finished in matte grey and black with fine line art inspired by traditional Indonesian wayang puppetry. A quiet, understated look with the full K5R feature set.",
  }),
};

// ================= FRONT-PAGE SECTIONS =================
export const brands = [
  { id: "gpr", name: "GPR TECH", title: "GP R TECH STREET", tagline: "Race-replica shell, built for the street.", items: ["gprRemy2"] },
  { id: "riders", name: "K5R RIDER SERIES", title: "K5R RIDER SERIES", tagline: "Rider-number graphics from the NHK racing family.", items: ["alonsoStarwhite8", "alonsoBlack11", "boBen6", "boBen10", "matteoFerrari2", "robertBlackBlue"] },
  { id: "graphics", name: "K5R GRAPHICS", title: "K5R GRAPHICS COLLECTION", tagline: "Bold colourways for everyday riding.", items: ["commutrackGreen", "commutrackRed", "wingstarRedBlack", "triangleBlackBlue", "glorySpark", "pesona", "doodles", "kanji1"] },
  { id: "matt", name: "K5R MATT", title: "K5R MATT FINISH", tagline: "Understated matte looks.", items: ["solidMattBlack", "wayangGreyBlack"] },
];
