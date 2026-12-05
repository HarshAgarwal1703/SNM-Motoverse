// =========================================================
//  BOOTS DATA  – single source of truth for every boot page
//  Edit stock here: move a size in/out of `available` and the
//  product page automatically cuts / un-cuts that size.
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
// Every size has: label (used for stock matching), unit (UK/EU), sub (optional second system)
const euRange = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => ({ label: String(from + i), unit: "EU" }));

const ukRange = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => ({ label: String(from + i), unit: "UK" }));

const ukEu = (pairs) =>
  pairs.map(([uk, eu]) => ({ label: String(uk), unit: "UK", sub: `EU ${eu}` }));

// ================= PRODUCTS =================
export const products = {
  // ---------------- BBG ----------------
  bbgAnkle: {
    brand: "BBG",
    name: "BBG ANKLE BOOT",
    path: "/boots/bbg-ankle",
    price: "₹9,950",
    type: "Ankle Riding Boot",
    sizes: euRange(39, 46),
    colors: [
      {
        name: "BLACK",
        images: [BBGAnkleBlack1, BBGAnkleBlack2, BBGAnkleBlack3, BBGAnkleBlack4, BBGAnkleBlack5],
        available: ["41", "42"],
      },
    ],
    about:
      "A compact ankle riding boot made for daily commutes and short rides, with a secure fit and an easy everyday look.",
    specs: [
      { label: "TYPE", value: "Ankle Boot" },
      { label: "BRAND", value: "BBG" },
      { label: "SIZE SYSTEM", value: "EU" },
      { label: "COLOUR", value: "Black" },
    ],
    features: [
      { title: "ANKLE PROTECTION", text: "Covers and supports the ankle." },
      { title: "EVERYDAY STYLE", text: "Low profile, works on and off the bike." },
      { title: "COMFORT FIT", text: "Easy to wear for long city rides." },
      { title: "GRIP", text: "Sole built for gear shifting and stops." },
    ],
  },

  bbgCalf: {
    brand: "BBG",
    name: "BBG CALF BOOT",
    path: "/boots/bbg-calf",
    price: "₹12,999",
    type: "Calf-length Riding Boot",
    sizes: euRange(40, 46),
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
      "A calf-length riding boot with extra coverage for touring and sport riding, available in black and white / red.",
    specs: [
      { label: "TYPE", value: "Calf Boot" },
      { label: "BRAND", value: "BBG" },
      { label: "SIZE SYSTEM", value: "EU" },
      { label: "COLOURS", value: "Black, White / Red" },
    ],
    features: [
      { title: "CALF COVERAGE", text: "Taller cut for more lower-leg protection." },
      { title: "RACING LOOK", text: "Bold white / red colourway." },
      { title: "COMFORT FIT", text: "Comfortable for long rides." },
      { title: "SECURE CLOSURE", text: "Keeps the boot snug while riding." },
    ],
  },

  // ---------------- RAIDA ----------------
  raidaDiscoverEvo: {
    brand: "RAIDA",
    name: "RAIDA DISCOVER EVO",
    path: "/boots/raida-discover-evo",
    price: "₹9,000",
    type: "Touring Boot",
    sizes: ukRange(6, 12),
    colors: [
      { name: "BLACK", images: [Evo1, Evo2, Evo3, Evo4], available: ["7", "8", "11", "12"] },
    ],
    about:
      "A touring-ready boot built for daily riding and weekend trips, with a practical design and all-day comfort.",
    specs: [
      { label: "TYPE", value: "Touring Boot" },
      { label: "BRAND", value: "Raida" },
      { label: "SIZE SYSTEM", value: "UK" },
      { label: "COLOUR", value: "Black" },
    ],
    features: [
      { title: "TOURING READY", text: "Made for long days in the saddle." },
      { title: "PROTECTION", text: "Supportive build around the ankle." },
      { title: "COMFORT FIT", text: "Easy to wear and walk in." },
      { title: "DAILY USE", text: "Practical for commute and travel." },
    ],
  },

  raidaTrailCraft: {
    brand: "RAIDA",
    name: "RAIDA TRAILCRAFT",
    path: "/boots/raida-trailcraft",
    price: "₹18,999",
    type: "Adventure Boot",
    sizes: euRange(42, 48),
    colors: [
      { name: "BLACK", images: [Trail1, Trail2, Trail3, Trail4], available: ["45", "46", "48"] },
    ],
    about:
      "A tall adventure boot made for trails, touring and rough roads, with a strong build and added coverage.",
    specs: [
      { label: "TYPE", value: "Adventure Boot" },
      { label: "BRAND", value: "Raida" },
      { label: "SIZE SYSTEM", value: "EU" },
      { label: "COLOUR", value: "Black" },
    ],
    features: [
      { title: "ADVENTURE BUILD", text: "Made for trails and rough roads." },
      { title: "TALL COVERAGE", text: "Extra protection for shin and calf." },
      { title: "STRONG CLOSURE", text: "Secure fit on uneven terrain." },
      { title: "GRIP", text: "Sole built for off-road footing." },
    ],
  },

  // ---------------- DSG ----------------
  dsgGP1: {
    brand: "DSG",
    name: "DSG GP-1 RIDING BOOT",
    path: "/boots/dsg-gp1",
    price: "₹9,500",
    type: "Short Riding Boot",
    sizes: ukRange(6, 12),
    colors: [
      {
        name: "BLACK / GREEN",
        images: [GP1_1, GP1_2, GP1_3, GP1_4, GP1_5, GP1_6],
        available: ["8", "9", "10", "11"],
      },
      // No Black / Red photos yet – it will show the gallery above until you add some
      { name: "BLACK / RED", images: [], available: ["9", "10","11"] },
    ],
    about:
      "A short riding boot with a sporty look, made for daily rides and weekend fun in two colourways.",
    specs: [
      { label: "TYPE", value: "Short Boot" },
      { label: "BRAND", value: "DSG" },
      { label: "SIZE SYSTEM", value: "UK" },
      { label: "COLOURS", value: "Black / Green, Black / Red" },
    ],
    features: [
      { title: "SPORTY LOOK", text: "Bold colour accents." },
      { title: "ANKLE SUPPORT", text: "Secure fit around the ankle." },
      { title: "COMFORT FIT", text: "Easy to wear all day." },
      { title: "GRIP", text: "Sole built for control at stops." },
    ],
  },

  dsgGPX: {
    brand: "DSG",
    name: "DSG GPX LONG BOOT",
    path: "/boots/dsg-gpx",
    price: "₹13,500",
    type: "Long Riding Boot",
    sizes: ukRange(6, 12),
    colors: [
      { name: "BLACK / GREEN", images: [GPX_1, GPX_2, GPX_3, GPX_4], available: ["10", "11"] },
      // No Black / Red photos yet – it will show the gallery above until you add some
      { name: "BLACK / RED", images: [], available: ["10"] },
    ],
    about:
      "A long riding boot with extra coverage and a race-inspired look, made for sport and touring riders.",
    specs: [
      { label: "TYPE", value: "Long Boot" },
      { label: "BRAND", value: "DSG" },
      { label: "SIZE SYSTEM", value: "UK" },
      { label: "COLOURS", value: "Black / Green, Black / Red" },
    ],
    features: [
      { title: "LONG COVERAGE", text: "Taller cut for more protection." },
      { title: "RACE LOOK", text: "Sharp, sporty colourways." },
      { title: "SECURE FIT", text: "Stays snug on the bike." },
      { title: "COMFORT", text: "Comfortable for long rides." },
    ],
  },

  // ---------------- TIGER ----------------
  tigerX1: {
    brand: "TIGER RACING",
    name: "TIGER X1 PRO",
    path: "/boots/tiger-x1-pro",
    price: "₹13,900",
    type: "Racing Boot",
    sizes: ukEu([[8, 41], [9, 42], [10, 43], [10.5, 44], [11, 45], [12, 46]]),
    colors: [
      { name: "BLACK", images: tigerX1Images, available: ["8", "9", "10.5", "11", "12"] },
    ],
    about:
      "A race-inspired boot with a sharp look and a secure fit, built for spirited rides and track days.",
    specs: [
      { label: "TYPE", value: "Racing Boot" },
      { label: "BRAND", value: "Tiger Racing" },
      { label: "SIZE SYSTEM", value: "UK / EU" },
      { label: "COLOUR", value: "Black" },
    ],
    features: [
      { title: "RACE INSPIRED", text: "Sharp, sporty design." },
      { title: "PROTECTION", text: "Built for spirited riding." },
      { title: "SECURE FIT", text: "Stays locked in on the bike." },
      { title: "COMFORT", text: "Comfortable for long sessions." },
    ],
  },

  tigerX2: {
    brand: "TIGER RACING",
    name: "TIGER X2 PRO",
    path: "/boots/tiger-x2-pro",
    price: "₹13,900",
    type: "Racing Boot",
    sizes: ukEu([[8, 41], [9, 42], [10, 43], [10.5, 44], [11, 45], [12, 46]]),
    colors: [
      { name: "WHITE / BLACK", images: tigerX2Images, available: ["8", "10.5", "12"] },
      // No separate Black / White photos yet – shows the gallery above until you add some
      { name: "BLACK / WHITE", images: [], available: ["9", "10"] },
    ],
    about:
      "A race-ready boot in bold two-tone colourways, made for riders who want protection and a sharp look.",
    specs: [
      { label: "TYPE", value: "Racing Boot" },
      { label: "BRAND", value: "Tiger Racing" },
      { label: "SIZE SYSTEM", value: "UK / EU" },
      { label: "COLOURS", value: "White / Black, Black / White" },
    ],
    features: [
      { title: "TWO-TONE STYLE", text: "Bold white and black colourways." },
      { title: "PROTECTION", text: "Built for spirited riding." },
      { title: "SECURE FIT", text: "Stays locked in on the bike." },
      { title: "COMFORT", text: "Comfortable for long sessions." },
    ],
  },

  // ---------------- HANLEH ----------------
  hanlehUrbano: {
    brand: "HANLEH",
    name: "HANLEH URBANO",
    path: "/boots/hanleh-urbano",
    price: "₹4,999",
    type: "Urban Riding Shoe",
    sizes: ukEu([[6, 40], [7, 41], [8, 42], [9, 43], [10, 44], [11, 45], [12, 46]]),
    colors: [
      { name: "BLACK", images: [Urbano1, Urbano2, Urbano3, Urbano4], available: ["6", "8", "9", "10", "11"] },
    ],
    about:
      "A casual riding shoe for the city, light enough to wear all day and still ready for the bike.",
    specs: [
      { label: "TYPE", value: "Urban Shoe" },
      { label: "BRAND", value: "Hanleh" },
      { label: "SIZE SYSTEM", value: "UK / EU" },
      { label: "COLOUR", value: "Black" },
    ],
    features: [
      { title: "URBAN STYLE", text: "Looks good off the bike too." },
      { title: "LIGHTWEIGHT", text: "Easy to wear all day." },
      { title: "ANKLE COVER", text: "Extra coverage over a normal shoe." },
      { title: "BUDGET PICK", text: "Great entry-level riding footwear." },
    ],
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