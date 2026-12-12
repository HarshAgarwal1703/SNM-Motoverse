// =========================================================
//  LS2 HELMETS DATA  – single source of truth for every LS2 page
//  Same idea as the boots data file.
//
//  STOCK: edit `available` on a colour. Any size listed in the
//  product's `sizes` but NOT in `available` is automatically
//  cut / crossed out on the page. Leave `available: []` and the
//  colour shows SOLD OUT with every size cut.
//
//  Product fields (all optional except name / price / sizes / colors):
//    badges      short chips under the price
//    specs       the spec boxes (label + value)
//    features    quick "what makes it practical" boxes
//    protection  certification panel (rating + key facts)
//    sections    detail cards with bullet lists
//    bestFor     riding-style chips
//    care        accordion blocks (title + items)
//    verify      true = show the "verify before publishing" warning
// =========================================================

// ---------- Pioneer II ----------
import Pioneer1 from "../../../assets/LS2-Helmets/PioneerYellow1.jpg";
import Pioneer2 from "../../../assets/LS2-Helmets/PioneerYellow2.jpg";
import Pioneer3 from "../../../assets/LS2-Helmets/PioneerYellow3.jpg";
import Pioneer4 from "../../../assets/LS2-Helmets/PioneerYellow4.jpg";

// ---------- Vector II ----------
import Vector1 from "../../../assets/LS2-Helmets/VectorWhite1.jpg";
import Vector2 from "../../../assets/LS2-Helmets/VectorWhite2.jpg";
import Vector3 from "../../../assets/LS2-Helmets/VectorWhite3.jpg";
import Vector4 from "../../../assets/LS2-Helmets/VectorWhite4.jpg";

// ---------- Storm II (3 colours) ----------
import StormB1 from "../../../assets/LS2-Helmets/StormBlack1.jpg";
import StormB2 from "../../../assets/LS2-Helmets/StormBlack2.jpg";
import StormB3 from "../../../assets/LS2-Helmets/StormBlack3.jpg";
import StormB4 from "../../../assets/LS2-Helmets/StormBlack4.jpg";
import StormS1 from "../../../assets/LS2-Helmets/StormSilver1.jpg";
import StormS2 from "../../../assets/LS2-Helmets/StormSilver2.jpg";
import StormS3 from "../../../assets/LS2-Helmets/StormSilver3.jpg";
import StormS4 from "../../../assets/LS2-Helmets/StormSilver4.jpg";
import StormG1 from "../../../assets/LS2-Helmets/StormGreen1.jpg";
import StormG2 from "../../../assets/LS2-Helmets/StormGreen2.jpg";
import StormG3 from "../../../assets/LS2-Helmets/StormGreen3.jpg";
import StormG4 from "../../../assets/LS2-Helmets/StormGreen4.jpg";

// ---------- Stream II ----------
import Stream1 from "../../../assets/LS2-Helmets/StreamBY1.jpg";
import Stream2 from "../../../assets/LS2-Helmets/StreamBY2.jpg";
import Stream3 from "../../../assets/LS2-Helmets/StreamBY3.jpg";
import Stream4 from "../../../assets/LS2-Helmets/StreamBY4.jpg";

// ---------- Advant X ----------
import Advant1 from "../../../assets/LS2-Helmets/AdvantX1.jpg";
import Advant2 from "../../../assets/LS2-Helmets/AdvantX2.jpg";
import Advant3 from "../../../assets/LS2-Helmets/AdvantX3.jpg";
import Advant4 from "../../../assets/LS2-Helmets/AdvantX4.jpg";

// ---------- Godzilla EVO ----------
import Godzilla1 from "../../../assets/LS2-Helmets/Godzilla1.jpg";
import Godzilla2 from "../../../assets/LS2-Helmets/Godzilla2.jpg";
import Godzilla3 from "../../../assets/LS2-Helmets/Godzilla3.jpg";
import Godzilla4 from "../../../assets/LS2-Helmets/Godzilla4.jpg";

// ================= CONTACT (shown in the "Contact us" popup) =================
// Same contact details as the boots page.
const WHATSAPP = "https://wa.me/917003982332";
const PHONE = "+917003982332";
const INSTAGRAM = "https://instagram.com/snm_motoverse";

// One entry = one row in the popup.
//   {message} is replaced with "Hi SNM Motoverse, I'm interested in <helmet>
//   (<colour>), size <size>. Is it available?" so WhatsApp opens with the
//   chat already typed for the customer.
export const CONTACT = {
  storeName: "SNM Motoverse",
  items: [
    { label: "WhatsApp us about this helmet", href: `${WHATSAPP}?text={message}`, external: true },
    { label: "Call us", href: `tel:${PHONE}` },
    { label: "Instagram", href: INSTAGRAM, external: true },
  ],
};

export const LINKS = {
  home: "#home",
  collection: "#ls2-helmets",
  collectionLabel: "LS2 Helmets",
};

// ================= SIZE HELPERS =================
// LS2 head-circumference chart (cm). Used for the size buttons and the chart.
export const LS2_SIZE_CHART = {
  title: "LS2 helmet size chart",
  cols: ["Size", "Head (cm)", "Head (in)"],
  rows: [
    ["2XS", "51 – 52", "20.1 – 20.5"],
    ["XS", "53 – 54", "20.9 – 21.3"],
    ["S", "55 – 56", "21.7 – 22.0"],
    ["M", "57 – 58", "22.4 – 22.8"],
    ["L", "59 – 60", "23.2 – 23.6"],
    ["XL", "61 – 62", "24.0 – 24.4"],
    ["2XL", "63 – 64", "24.8 – 25.2"],
    ["3XL", "65 – 66", "25.6 – 26.0"],
    ["4XL", "67 – 68", "26.4 – 26.8"],
  ],
};

const HEAD_CM = Object.fromEntries(
  LS2_SIZE_CHART.rows.map(([size, cm]) => [size, `${cm.replace(/ /g, "")} cm`])
);

// labels -> [{ label, sub }]  (sub = head circumference shown on the button)
const sizes = (labels) => labels.map((label) => ({ label, sub: HEAD_CM[label] }));

export const HOW_TO_MEASURE = {
  title: "How to measure your head",
  items: [
    "Wrap a soft tape measure around your head about 1 cm above your eyebrows and ears",
    "Keep the tape level and run it over the fullest part at the back of your head",
    "Measure two or three times and use the largest number",
    "Match the number to the chart – if you sit between two sizes, try the smaller one first",
    "A good fit is snug all round: cheeks gently pressed, no pressure points and no sliding when you shake your head",
  ],
};

// Shared care / safety accordions
const HELMET_CARE = [
  {
    title: "Cleaning & care",
    items: [
      "Wipe the shell with a soft cloth, mild soap and lukewarm water",
      "Never use petrol, thinners, solvents or harsh cleaners – they can weaken the shell and visor",
      "Take out the removable liner and cheek pads and hand-wash them in lukewarm water with mild soap",
      "Air-dry the liner away from heaters and direct sun before refitting",
    ],
  },
  {
    title: "Visor care",
    items: [
      "Clean the visor with water and a soft cloth – no abrasive cloths or chemicals",
      "Replace a scratched or cracked visor; it reduces vision, especially at night",
      "Use a clear visor at night and in tunnels",
      "Handle the Pinlock insert gently and keep its seal clean",
    ],
  },
  {
    title: "Safety & replacement",
    items: [
      "Replace the helmet after any hard impact or drop, even if no damage is visible",
      "Helmets age – replacing every 5 years is the commonly recommended guideline, sooner if worn or damaged",
      "Do not paint, drill or use strong adhesives or stickers on the shell",
      "Fasten the chin strap snugly on every ride",
    ],
  },
  {
    title: "Storage",
    items: [
      "Store in a cool, dry place away from direct sunlight and heat",
      "Never leave it on a hot dashboard or rear shelf of a car",
      "Do not hang it on a mirror or handlebar end – the padding can get damaged",
      "Keep it in a soft helmet bag to protect the shell and visor",
    ],
  },
];

// ================= PRODUCTS =================
export const products = {
  // ---------------- PIONEER II ----------------
  pioneer: {
    brand: "LS2 HELMETS",
    name: "LS2 MX436 PIONEER II",
    shortName: "MX436 Pioneer II",
    price: "₹9,850",
    tagline: "Adventure / dual-sport helmet with adjustable peak and built-in sun visor",
    type: "Adventure / Dual-sport Helmet",
    badges: ["ECE 22.06 + BIS ISI", "KPA SHELL", "ADJUSTABLE PEAK", "DROP-DOWN SUN VISOR"],
    sizes: sizes(["2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"]),
    colors: [
      {
        key: "yellow",
        name: "RANGHI-H V1S YELLOW",
        images: [Pioneer2, Pioneer1, Pioneer3, Pioneer4],
        available: ["M", "XL"],
      },
    ],
    about:
      "The MX436 Pioneer II is a dual-sport helmet for riders who split their time between tarmac and trails. Its KPA shell keeps weight down, the removable and adjustable peak gives it the adventure look and shade, and the wide visor works together with a drop-down internal sun visor so you can handle changing light without stopping. It is certified to the current ECE 22.06 standard.",
    bestFor: ["Adventure touring", "Dual-sport riding", "Daily commuting", "Highway riding", "Weekend trail rides", "Mixed road & light off-road"],
    specs: [
      { label: "TYPE", value: "Adventure / dual-sport" },
      { label: "SHELL", value: "KPA (Kinetic Polymer Alloy)" },
      { label: "WEIGHT", value: "1600 ± 50 g" },
      { label: "HOMOLOGATION", value: "ECE 22.06 + BIS ISI" },
      { label: "PEAK", value: "Removable & adjustable" },
      { label: "VISOR", value: "Wide visor + drop-down sun visor" },
      { label: "LINER", value: "Removable, washable, hypoallergenic" },
      { label: "VENTILATION", value: "Top intakes + channelled EPS" },
    ],
    features: [
      { title: "ADJUSTABLE PEAK", text: "Removable and adjustable for a dual-sport profile and sun shade." },
      { title: "TWIN VISOR", text: "Wide main visor with an integrated drop-down sun visor." },
      { title: "WASHABLE LINER", text: "Laser-cut foam liner you can take out and wash." },
      { title: "AIRFLOW", text: "Multiple top intakes, channelled EPS and rear exhaust ports." },
    ],
    protection: {
      title: "Homologation",
      rating: "ECE 22.06",
      note: "Also carries BIS ISI certification for the Indian market.",
      levels: [
        { label: "Shell", level: "KPA" },
        { label: "Weight", level: "1.6 kg" },
        { label: "Sun visor", level: "Built-in" },
        { label: "Peak", level: "Removable" },
      ],
    },
    sections: [
      { title: "Shell & Protection", items: ["KPA shell – a polycarbonate / thermoplastic blend built for low weight and energy absorption", "Certified to ECE 22.06, which adds rotational-impact testing", "BIS ISI certified for the Indian market", "Channelled EPS liner for impact management and airflow"] },
      { title: "Visor System", items: ["Wide main visor that works with the peak fitted", "Integrated drop-down internal sun visor", "Twin Shield System lets you adapt to changing light", "Scratch-resistant visor"] },
      { title: "Peak & Dual-sport Use", items: ["Peak is removable and adjustable", "Fit it for sun and rain cover on trail days", "Remove it for a cleaner street profile", "Always refit the peak securely before riding"] },
      { title: "Comfort & Interior", items: ["Removable and washable liner", "Breathable, hypoallergenic fabrics", "Laser-cut foam for a comfortable fit"] },
      { title: "Ventilation", items: ["Multiple top intake ports", "Internal channelling through the EPS", "Multiple exhaust ports at the rear of the shell"] },
      { title: "Fit & Sizing", items: ["Size by measured head circumference – see the chart below", "Fit varies between head shapes, so confirm with us if you are between sizes", "Check the chin strap sits snug under the chin on every ride"] },
    ],
    care: HELMET_CARE,
    note: "Size availability shown above reflects SNM Motoverse stock. LS2's full size range can be wider. Always select by your measured head circumference.",
  },

  // ---------------- VECTOR II ----------------
  vector: {
    brand: "LS2 HELMETS",
    name: "LS2 FF811 VECTOR II",
    shortName: "FF811 Vector II",
    price: "₹19,500",
    tagline: "Sport-touring full-face in lightweight HPFC fibreglass composite",
    type: "Sport-touring Full-face Helmet",
    badges: ["ECE 22.06", "HPFC FIBREGLASS SHELL", "6 SHELL SIZES", "TWIN VISOR · PINLOCK READY"],
    sizes: sizes(["2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"]),
    colors: [
      {
        key: "white",
        name: "WHITE FLUO RED",
        images: [Vector2, Vector1, Vector3, Vector4],
        // NOTE: your old page highlighted size L but the stock line said "M / XL".
        // Change this one line to match your real stock.
        available: ["L"],
      },
    ],
    about:
      "The FF811 Vector II is a sport-touring full-face helmet for city streets and long highway runs. The HPFC fibreglass-composite shell is light and rigid, dynamic flow-through ventilation keeps air moving, and the wide anti-scratch visor with built-in sun visor handles changing conditions. Six shell sizes mean the fit stays compact across the whole range.",
    bestFor: ["City commuting", "Highway riding", "Sport-touring", "Long-distance touring", "Weekend rides"],
    specs: [
      { label: "TYPE", value: "Sport-touring full-face" },
      { label: "SHELL", value: "HPFC fibreglass composite" },
      { label: "WEIGHT", value: "1500 ± 50 g" },
      { label: "HOMOLOGATION", value: "ECE 22.06" },
      { label: "SHELL SIZES", value: "6 shells" },
      { label: "SHAPE", value: "Long oval" },
      { label: "VISOR", value: "Wide, anti-scratch, Pinlock ready" },
      { label: "SUN VISOR", value: "Drop-down internal" },
    ],
    features: [
      { title: "HPFC SHELL", text: "Fibreglass composite built for strength at low weight." },
      { title: "DYNAMIC AIRFLOW", text: "Top and chin vents, exhaust ports and channelled EPS." },
      { title: "COMFORT INTERIOR", text: "Removable, washable, hypoallergenic liner with laser-cut foam." },
      { title: "VISOR SYSTEM", text: "Wide anti-scratch visor, UV protection and sun visor." },
    ],
    protection: {
      title: "Homologation",
      rating: "ECE 22.06",
      note: "Includes an emergency release system for the cheek pads.",
      levels: [
        { label: "Shell", level: "HPFC" },
        { label: "Shell sizes", level: "6" },
        { label: "Weight", level: "1.5 kg" },
        { label: "Buckle", level: "Metal" },
      ],
    },
    sections: [
      { title: "Shell & Protection", items: ["HPFC – a fibreglass weave with resin for a strong, light, rigid shell", "Multi-density EPS for impact absorption", "Reinforced chin strap", "Metal micrometric ratchet buckle", "Emergency release system for the cheek pads", "Reflective safety detailing"] },
      { title: "Visor System", items: ["Wide anti-scratch, UV-resistant visor", "Quick-release visor mechanism", "Pinlock Max Vision ready – ask us if an insert is included with your unit", "Integrated drop-down sun visor (twin shield system)"] },
      { title: "Comfort & Interior", items: ["Removable, washable, breathable liner", "Hypoallergenic fabrics", "Laser-cut foam for comfort and fit", "Breath deflector to reduce visor fogging"] },
      { title: "Ventilation", items: ["Dynamic flow-through ventilation", "Top and chin air intakes", "Rear exhaust ports", "Channelled EPS to move air through the shell"] },
      { title: "Fit & Sizing", items: ["Six shell sizes with matching EPS for a compact, proportional fit", "Long-oval head shape", "Check the chart below – size by measured head circumference"] },
      { title: "Connectivity", items: ["Prepared for LS2 communication systems", "Compatible with the LS2 Spectrum intercom"] },
    ],
    care: HELMET_CARE,
    note: "Stock shown comes from SNM Motoverse inventory; LS2's full size range is wider. Always choose by your measured head size.",
  },

  // ---------------- STORM II (3 colours) ----------------
  storm: {
    brand: "LS2 HELMETS",
    name: "LS2 FF800 STORM II",
    shortName: "FF800 Storm II",
    price: "₹11,300",
    tagline: "Practical touring full-face with KPA shell, built-in sun visor and Pinlock",
    type: "Touring Full-face Helmet",
    badges: ["ECE 22.06", "KPA SHELL", "3 SHELL SIZES", "TWIN VISOR · PINLOCK READY"],
    sizes: sizes(["XS", "S", "M", "L", "XL", "2XL", "3XL"]),
    colors: [
      {
        key: "black",
        name: "SOLID GLOSS BLACK",
        price: "₹11,300",
        images: [StormB2, StormB1, StormB3, StormB4],
        available: ["M", "L"],
      },
      {
        key: "silver",
        name: "SPRINTER M SILVER",
        price: "₹11,300",
        images: [StormS2, StormS1, StormS3, StormS4],
        available: ["XL"],
      },
      {
        key: "blue",
        name: "BLUE / HI-VIZ YELLOW",
        price: "₹19,500",
        images: [StormG2, StormG1, StormG3, StormG4],
        available: [], // sold out
      },
    ],
    about:
      "The FF800 Storm II is a touring-focused full-face helmet for city riding and highway use. The KPA shell balances weight and protection, the large top intake and chin vent keep air flowing on long rides, and the integrated drop-down sun visor means you do not need to swap visors as the light changes. It is certified to ECE 22.06.",
    bestFor: ["Daily commuting", "City riding", "Highway touring", "Weekend rides", "Long-distance riding"],
    specs: [
      { label: "TYPE", value: "Touring full-face" },
      { label: "SHELL", value: "KPA (Kinetic Polymer Alloy)" },
      { label: "WEIGHT", value: "1530 ± 50 g" },
      { label: "HOMOLOGATION", value: "ECE 22.06" },
      { label: "SHELL SIZES", value: "3 (XS-S / M-L / XL-3XL)" },
      { label: "SHAPE", value: "Oval" },
      { label: "VISOR", value: "Anti-scratch, quick release" },
      { label: "SUN VISOR", value: "Drop-down internal" },
    ],
    features: [
      { title: "KPA SHELL", text: "Kinetic Polymer Alloy balances resistance and weight." },
      { title: "TWIN VISOR", text: "Main anti-scratch visor plus integrated drop-down sun visor." },
      { title: "AIRFLOW", text: "Chin and top ventilation with exhaust vents and channelled EPS." },
      { title: "WASHABLE LINER", text: "Removable, breathable and hypoallergenic comfort interior." },
    ],
    protection: {
      title: "Homologation",
      rating: "ECE 22.06",
      note: "ECE 22.06 includes rotational-impact (glancing-off) testing.",
      levels: [
        { label: "Shell", level: "KPA" },
        { label: "Shell sizes", level: "3" },
        { label: "Weight", level: "1.53 kg" },
        { label: "Buckle", level: "Metal" },
      ],
    },
    sections: [
      { title: "Shell & Protection", items: ["KPA shell – polycarbonate and thermoplastic blend for strength with low weight", "Multi-density EPS impact liner", "Reinforced chin strap", "Micrometric metal buckle", "Reflective labels"] },
      { title: "Visor System", items: ["Quick-release, anti-scratch visor", "Pinlock Max Vision compatible for anti-fog", "Integrated drop-down sun visor", "Class A polycarbonate optics"] },
      { title: "Comfort & Interior", items: ["Removable and washable liner", "Breathable, hypoallergenic fabrics", "Laser-cut foam padding"] },
      { title: "Ventilation", items: ["Large top air intake", "Chin vent", "Rear exhaust vents", "Channelled EPS"] },
      { title: "Fit & Sizing", items: ["Oval head shape", "3 shells with 5 EPS sizes for a proportional fit", "Size by measured head circumference – see the chart below"] },
      { title: "Connectivity", items: ["Compatible with the LS2 Spectrum intercom"] },
    ],
    care: HELMET_CARE,
    note: "Specifications are based on LS2's published Storm II information. Always select the helmet by your measured head circumference and the size chart.",
  },

  // ---------------- STREAM II ----------------
  stream: {
    brand: "LS2 HELMETS",
    name: "LS2 STREAM II",
    shortName: "LS2 Stream II",
    price: "₹7,300",
    tagline: "Everyday full-face with sun visor, KPA shell and rotational energy management",
    type: "Everyday Full-face Helmet",
    badges: ["ECE 22.06", "KPA SHELL", "3 SHELL SIZES", "DROP-DOWN SUN VISOR"],
    sizes: sizes(["2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"]),
    colors: [
      {
        key: "by",
        name: "BLACK / YELLOW",
        images: [Stream2, Stream1, Stream3, Stream4],
        available: ["XL"],
      },
    ],
    about:
      "The LS2 Stream II is a full-face helmet for everyday road and touring use. Its aerodynamic KPA shell is paired with multi-density EPS and LS2's rotational energy management (AREM) to meet ECE 22.06, while the removable, washable comfort liner keeps the interior clean. The built-in sun visor and flow-through ventilation make it an easy helmet to live with day to day.",
    bestFor: ["Daily commuting", "City riding", "Highway rides", "Weekend rides", "First full-face helmet"],
    specs: [
      { label: "TYPE", value: "Everyday full-face" },
      { label: "SHELL", value: "KPA (Kinetic Polymer Alloy)" },
      { label: "WEIGHT", value: "1550 ± 50 g" },
      { label: "HOMOLOGATION", value: "ECE 22.06" },
      { label: "SHELL SIZES", value: "3 shells, 5 EPS sizes" },
      { label: "SHAPE", value: "Intermediate oval" },
      { label: "VISOR", value: "Scratch-resistant, Pinlock ready" },
      { label: "SUN VISOR", value: "Drop-down internal" },
    ],
    features: [
      { title: "COMFORT LINER", text: "Laser-cut foam, removable and washable, breathable and hypoallergenic." },
      { title: "TWIN VISOR", text: "Integrated sun visor with a scratch-resistant main visor." },
      { title: "VENTILATION", text: "Top and chin intakes with rear exhaust ports and channelled EPS." },
      { title: "SAFETY", text: "Multi-density EPS, micrometric buckle and reinforced chin strap." },
    ],
    protection: {
      title: "Homologation",
      rating: "ECE 22.06",
      note: "Uses LS2's AREM rotational energy management technology.",
      levels: [
        { label: "Shell", level: "KPA" },
        { label: "Shell sizes", level: "3" },
        { label: "EPS sizes", level: "5" },
        { label: "Weight", level: "1.55 kg" },
      ],
    },
    sections: [
      { title: "Shell & Protection", items: ["Aerodynamic KPA shell", "AREM – Advanced Rotational Energy Management", "Multi-density EPS", "Micrometric buckle", "Reinforced chin strap", "Reflective safety detailing"] },
      { title: "Visor System", items: ["Integrated drop-down sun visor", "Scratch-resistant, UV-resistant main visor", "Pinlock ready – the insert may be sold separately", "Quick-release visor mechanism"] },
      { title: "Comfort & Interior", items: ["3D laser-cut foam cheek pads", "Removable, washable liner with moisture-wicking fabric", "Hypoallergenic, breathable materials"] },
      { title: "Ventilation", items: ["Top and chin air intakes", "Rear spoiler for flow-through ventilation", "Exhaust ports and channelled EPS", "Breath deflector"] },
      { title: "Fit & Sizing", items: ["Intermediate oval head shape", "3 shells with 5 EPS sizes for a close fit", "Size by measured head circumference – see the chart below"] },
    ],
    care: HELMET_CARE,
    note: "Helmet fit is safety-critical. Always verify your head measurement against the size chart before selecting a size.",
  },

  // ---------------- ADVANT X ----------------
  advantX: {
    brand: "LS2 HELMETS",
    name: "LS2 FF901 ADVANT X",
    shortName: "FF901 Advant X",
    price: "₹41,000",
    tagline: "Convertible modular helmet with a 180° rotating chin bar",
    type: "Convertible Modular Helmet",
    badges: ["ECE 22.06 + P/J", "180° CHIN BAR", "HPFC SHELL", "TWIN VISOR · PINLOCK READY"],
    sizes: sizes(["XS", "S", "M", "L", "XL", "2XL", "3XL"]),
    colors: [
      {
        key: "carbon",
        name: "CARBON BLACK",
        images: [Advant2, Advant1, Advant3, Advant4],
        available: ["L"],
      },
    ],
    about:
      "The FF901 Advant X is a convertible modular helmet built around a 180-degree rotating chin bar. The lightweight HPFC shell and P/J homologation mean it is certified to be ridden both closed as a full-face and open as a jet. A wide Pinlock-ready visor, internal sun visor and X-Static liner make it a year-round touring helmet.",
    bestFor: ["Touring", "Daily commuting", "All-season riding", "Long-distance rides", "City traffic", "Riders who want open-face convenience"],
    specs: [
      { label: "TYPE", value: "Convertible modular" },
      { label: "SHELL", value: "HPFC composite" },
      { label: "WEIGHT", value: "1600 ± 50 g" },
      { label: "HOMOLOGATION", value: "ECE 22.06 + P/J" },
      { label: "SHELL SIZES", value: "2 shells" },
      { label: "CHIN BAR", value: "180° rotating" },
      { label: "VISOR", value: "Wide, Pinlock Max Vision" },
      { label: "LINER", value: "X-Static silver fabric" },
    ],
    features: [
      { title: "180° CHIN BAR", text: "Rotates fully back to switch between riding configurations." },
      { title: "TWIN VISOR", text: "Wide scratch-resistant visor with internal sun visor." },
      { title: "COMFORT LINER", text: "X-Static silver fabric, removable, washable and hypoallergenic." },
      { title: "SAFETY SYSTEM", text: "Emergency release, multi-density EPS and metal micrometric buckle." },
    ],
    protection: {
      title: "Homologation",
      rating: "ECE 22.06 · P/J",
      note: "P/J means certified for use both closed (full-face) and with the chin bar open (jet).",
      levels: [
        { label: "Shell", level: "HPFC" },
        { label: "Shell sizes", level: "2" },
        { label: "Weight", level: "1.6 kg" },
        { label: "Chin bar", level: "180°" },
      ],
    },
    sections: [
      { title: "Modular System", items: ["180° rotating chin bar", "Fixed-point pivot that can be operated with one hand", "P/J certified for both open and closed riding", "Convertible – suits touring and city use"] },
      { title: "Shell & Protection", items: ["HPFC shell balancing lightness and resistance", "Multi-density EPS", "Emergency release system for the cheek pads", "Reinforced chin strap with metal micrometric buckle", "Reflective safety strip"] },
      { title: "Visor System", items: ["Wide, scratch-resistant main visor", "Pinlock Max Vision compatible", "Internal drop-down sun visor"] },
      { title: "Comfort & Interior", items: ["X-Static silver liner fabric", "Removable, washable, breathable and hypoallergenic", "3D laser-cut cheek pads", "Chin curtain"] },
      { title: "Ventilation", items: ["Chin and top vents", "Exhaust ports", "Channelled EPS", "Breath deflector"] },
      { title: "Fit & Connectivity", items: ["Two shell sizes – try it on if you sit between L and XL", "Prepared for LS2's Bluetooth communication system"] },
    ],
    care: HELMET_CARE,
    note: "The FF901 Advant X is different from the Advant X Carbon. This SNM product is listed as the CARBON BLACK colourway in your inventory, while the technical specification above refers to the standard HPFC Advant X platform.",
  },

  // ---------------- GODZILLA EVO ----------------
  godzilla: {
    brand: "LS2 HELMETS",
    name: "LS2 GODZILLA EVO",
    shortName: "Godzilla EVO",
    price: "₹10,500",
    tagline: "Godzilla EVO graphic in red – technical details to be confirmed on the helmet label",
    type: "Graphic Helmet",
    badges: ["GODZILLA EVO GRAPHIC", "RED", "SNM STOCK: SIZE L"],
    // Range shown is the common LS2 range – confirm the exact range for this model.
    sizes: sizes(["XS", "S", "M", "L", "XL", "2XL", "3XL"]),
    colors: [
      {
        key: "red",
        name: "RED",
        images: [Godzilla2, Godzilla1, Godzilla3, Godzilla4],
        available: ["L"],
      },
    ],
    about:
      "The Godzilla EVO graphic is listed in the current SNM Motoverse helmet inventory in a red finish. This page deliberately limits its technical claims to what is verified in the SNM inventory, because the exact Godzilla EVO model specification could not be reliably matched to a current official LS2 technical page.",
    verify: true,
    specs: [
      { label: "BRAND", value: "LS2" },
      { label: "GRAPHIC", value: "Godzilla EVO" },
      { label: "COLOUR", value: "Red" },
      { label: "CATEGORY", value: "Helmet" },
      { label: "SNM STATUS", value: "Available" },
      { label: "STOCK SIZE", value: "L" },
      { label: "HEAD SIZE (L)", value: "59 – 60 cm" },
      { label: "TECH SPEC", value: "Confirm on helmet label" },
    ],
    features: [
      { title: "GRAPHIC", text: "Godzilla EVO graphic in the red colourway shown in the SNM inventory." },
      { title: "STOCK", text: "SNM inventory currently lists this helmet in size L." },
      { title: "VISUAL GALLERY", text: "Use the thumbnails and arrows to inspect every side of the helmet." },
      { title: "TECHNICAL DATA", text: "Confirm specifications against the helmet label or supplier documents." },
    ],
    sections: [
      { title: "What we can confirm", items: ["Brand: LS2", "Graphic: Godzilla EVO", "Colourway: Red", "In stock at SNM Motoverse in size L"] },
      { title: "Before you buy", items: ["Check the certification label inside the helmet (ECE / ISI marking)", "Ask us for the supplier's technical sheet", "Confirm the shell material, weight and visor type for this exact model", "Try the helmet on or confirm fit against the LS2 size chart"] },
    ],
    care: HELMET_CARE,
    note: "Important: technical specifications for this exact Godzilla EVO variant should be verified before they are published as official product claims.",
  },
};

// Order used for listing pages / navigation
export const productOrder = ["pioneer", "vector", "storm", "stream", "advantX", "godzilla"];