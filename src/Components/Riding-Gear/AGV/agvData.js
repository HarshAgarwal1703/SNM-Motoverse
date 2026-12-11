// AGV product catalogue for SNM Motoverse. Edit product information here.
// Product-specific graphics and SNM prices are maintained separately from AGV technical specifications.
// AGV K1 S platform information below is based on AGV official product information.
import k1sLapMattImage1 from "../../../assets/AGV-Helmets/LapMattgrey1.png";
import k1sLapMattImage2 from "../../../assets/AGV-Helmets/LapMattgrey2.png";
import k1sLapMattImage3 from "../../../assets/AGV-Helmets/LapMattgrey3.png";
import k1sLapMattImage4 from "../../../assets/AGV-Helmets/LapMattgrey4.png";
import k1sLionImage1 from "../../../assets/AGV-Helmets/Lion1.jpg";
import k1sLionImage2 from "../../../assets/AGV-Helmets/Lion2.jpg";
import k1sLionImage3 from "../../../assets/AGV-Helmets/Lion3.jpg";
import k1sLionImage4 from "../../../assets/AGV-Helmets/Lion4.jpg";
import k1sGladiatorImage1 from "../../../assets/AGV-Helmets/Gladiator1.jpg";
import k1sGladiatorImage2 from "../../../assets/AGV-Helmets/Gladiator2.jpg";
import k1sGladiatorImage3 from "../../../assets/AGV-Helmets/Gladiator3.jpg";
import k1sGladiatorImage4 from "../../../assets/AGV-Helmets/Gladiator4.jpg";
import k1sLyzardImage1 from "../../../assets/AGV-Helmets/Lyzard1.png";
import k1sLyzardImage2 from "../../../assets/AGV-Helmets/Lyzard2.png";
import k1sLyzardImage3 from "../../../assets/AGV-Helmets/Lyzard3.png";
import k1sLyzardImage4 from "../../../assets/AGV-Helmets/Lyzard4.png";
import soleluna2018Image1 from "../../../assets/AGV-Helmets/Soleluna1.jpg";
import soleluna2018Image2 from "../../../assets/AGV-Helmets/Soleluna2.jpg";
import soleluna2018Image3 from "../../../assets/AGV-Helmets/Soleluna3.jpg";
import soleluna2018Image4 from "../../../assets/AGV-Helmets/Soleluna4.jpg";
import bezzecchiImage1 from "../../../assets/AGV-Helmets/Bezzecchi1.jpg";
import bezzecchiImage2 from "../../../assets/AGV-Helmets/Bezzecchi2.jpg";
import bezzecchiImage3 from "../../../assets/AGV-Helmets/Bezzecchi3.jpg";
import bezzecchiImage4 from "../../../assets/AGV-Helmets/Bezzecchi4.jpg";
import fastlapBlackImage1 from "../../../assets/AGV-Helmets/FastlapBlack1.jpg";
import fastlapBlackImage2 from "../../../assets/AGV-Helmets/FastlapBlack2.jpg";
import fastlapBlackImage3 from "../../../assets/AGV-Helmets/FastlapBlack3.jpg";
import fastlapBlackImage4 from "../../../assets/AGV-Helmets/FastlapBlack4.jpg";
import fastlapBlueImage1 from "../../../assets/AGV-Helmets/FastlapBlue1.jpg";
import fastlapBlueImage2 from "../../../assets/AGV-Helmets/FastlapBlue2.png";
import fastlapBlueImage3 from "../../../assets/AGV-Helmets/FastlapBlue3.jpg";
import fastlapBlueImage4 from "../../../assets/AGV-Helmets/FastlapBlue4.jpg";
import rossiWinterTestImage1 from "../../../assets/AGV-Helmets/RossiW1.jpg";
import rossiWinterTestImage2 from "../../../assets/AGV-Helmets/RossiW2.jpg";
import rossiWinterTestImage3 from "../../../assets/AGV-Helmets/RossiW3.jpg";
import rossiWinterTestImage4 from "../../../assets/AGV-Helmets/RossiW4.jpg";

const K1S_SIZES = ["XS", "S", "M", "L", "XL", "2XL"];
const K1S_SPECS = [
  { label: "HELMET TYPE", value: "Full-face road helmet" },
  { label: "SHELL", value: "High-resistance thermoplastic" },
  { label: "SAFETY STANDARD", value: "ECE 22.06" },
  { label: "VISOR", value: "Scratch-resistant panoramic visor" },
  { label: "FIT / LINING", value: "Soft interior for comfort" },
  { label: "COMMUNICATION", value: "Compatible with communication systems" },
];
const K1S_FEATURES = [
  { title: "AERODYNAMIC PROFILE", text: "Road-focused aerodynamic shape developed for everyday riding." },
  { title: "THERMOPLASTIC SHELL", text: "High-strength thermoplastic shell construction, as described by AGV." },
  { title: "PANORAMIC VISOR", text: "Scratch-resistant panoramic visor for a broad field of view." },
  { title: "ECE 22.06", text: "AGV states that the K1 S meets ECE 22.06 safety requirements." },
  { title: "COMFORT INTERIOR", text: "Soft interior designed to provide comfortable everyday use." },
  { title: "COMMUNICATION READY", text: "Designed to be compatible with installation of communication systems." },
];
const K1S_SECTIONS = [
  { title: "Shell & Safety", items: ["High-strength thermoplastic shell construction.", "AGV states that the K1 S meets ECE 22.06 safety requirements.", "The K1 S is positioned by AGV as a road helmet."] },
  { title: "Visor & Visibility", items: ["Scratch-resistant panoramic visor.", "Panoramic visor design for a broad field of view."] },
  { title: "Comfort & Connectivity", items: ["Soft interior designed for rider comfort.", "Compatible with installation of communication systems."] },
  { title: "Design & Use", items: ["Aerodynamic shape developed for everyday road riding.", "Graphic names and colour descriptions below identify the SNM Motoverse variants."] },
];

export const products = {
  k1sLapMatt: {
    id: "k1sLapMatt", brand: "AGV", model: "K1 S", name: "K1S LAP MATTE GREY",
    variant: "BLACK / GREY / RED", price: "₹25,500", path: "/agv/k1s-lap-matte-grey",
    tagline: "AGV K1 S full-face road helmet · Lap Matte Grey",
    colors: [{ name: "BLACK / GREY / RED", images: [k1sLapMattImage1, k1sLapMattImage2, k1sLapMattImage3, k1sLapMattImage4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Lap Matte Grey uses the K1 S road-helmet platform with a muted grey graphic treatment.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
  k1sLion: {
    id: "k1sLion", brand: "AGV", model: "K1 S", name: "K1S LION",
    variant: "BLACK / RED / WHITE", price: "₹25,500", path: "/agv/k1s-lion",
    tagline: "AGV K1 S full-face road helmet · Lion",
    colors: [{ name: "BLACK / RED / WHITE", images: [k1sLionImage1, k1sLionImage2, k1sLionImage3, k1sLionImage4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Lion graphic variant of the AGV K1 S full-face road helmet.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
  k1sGladiator: {
    id: "k1sGladiator", brand: "AGV", model: "K1 S", name: "K1S GLADIATOR",
    variant: "BLACK / GOLD / RED", price: "₹25,500", path: "/agv/k1s-gladiator",
    tagline: "AGV K1 S full-face road helmet · Gladiator",
    colors: [{ name: "BLACK / GOLD / RED", images: [k1sGladiatorImage1, k1sGladiatorImage2, k1sGladiatorImage3, k1sGladiatorImage4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Gladiator graphic variant of the AGV K1 S full-face road helmet.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
  k1sLyzard: {
    id: "k1sLyzard", brand: "AGV", model: "K1 S", name: "K1S LYZARD",
    variant: "BLACK / GREY / RED", price: "₹25,500", path: "/agv/k1s-lyzard",
    tagline: "AGV K1 S full-face road helmet · Lyzard",
    colors: [{ name: "BLACK / GREY / RED", images: [k1sLyzardImage1, k1sLyzardImage2, k1sLyzardImage3, k1sLyzardImage4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Lyzard graphic variant of the AGV K1 S full-face road helmet.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
  soleluna2018: {
    id: "soleluna2018", brand: "AGV", model: "K1 S", name: "SOLELUNA 2018",
    variant: "MATTE", price: "₹29,500", path: "/agv/soleluna-2018",
    tagline: "AGV K1 S full-face road helmet · Soleluna 2018",
    colors: [{ name: "MATTE", images: [soleluna2018Image1, soleluna2018Image2, soleluna2018Image3, soleluna2018Image4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Soleluna 2018 graphic inspired by Valentino Rossi's iconic sun-and-moon design.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
  bezzecchi: {
    id: "bezzecchi", brand: "AGV", model: "K1 S", name: "BEZZECCHI",
    variant: "SPECIAL EDITION", price: "₹25,500", path: "/agv/bezzecchi",
    tagline: "AGV K1 S full-face road helmet · Bezzecchi",
    colors: [{ name: "SPECIAL EDITION", images: [bezzecchiImage1, bezzecchiImage2, bezzecchiImage3, bezzecchiImage4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Bezzecchi special graphic variant based on the AGV K1 S platform.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
  fastlapBlack: {
    id: "fastlapBlack", brand: "AGV", model: "K1 S", name: "K1S FASTLAP BLACK",
    variant: "BLACK / GREY / RED", price: "₹25,500", path: "/agv/fastlap-black",
    tagline: "AGV K1 S full-face road helmet · Fastlap Black",
    colors: [{ name: "BLACK / GREY / RED", images: [fastlapBlackImage1, fastlapBlackImage2, fastlapBlackImage3, fastlapBlackImage4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Fastlap graphic in a black, grey and red colour combination.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
  fastlapBlue: {
    id: "fastlapBlue", brand: "AGV", model: "K1 S", name: "K1S FASTLAP BLUE",
    variant: "BLACK / RED / BLUE", price: "₹25,500", path: "/agv/fastlap-blue",
    tagline: "AGV K1 S full-face road helmet · Fastlap Blue",
    colors: [{ name: "BLACK / RED / BLUE", images: [fastlapBlueImage1, fastlapBlueImage2, fastlapBlueImage3, fastlapBlueImage4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Fastlap graphic in a black, red and blue colour combination.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
  rossiWinterTest: {
    id: "rossiWinterTest", brand: "AGV", model: "K1 S", name: "ROSSI WINTER TEST",
    variant: "LIMITED EDITION", price: "₹29,500", path: "/agv/rossi-winter-test",
    tagline: "AGV K1 S full-face road helmet · Rossi Winter Test",
    colors: [{ name: "LIMITED EDITION", images: [rossiWinterTestImage1, rossiWinterTestImage2, rossiWinterTestImage3, rossiWinterTestImage4], available: ["S", "M", "L", "XL"] }],
    sizes: K1S_SIZES, specs: K1S_SPECS, features: K1S_FEATURES, sections: K1S_SECTIONS,
    about: "Rossi Winter Test graphic variant from the AGV K1 S collection.",
    badges: ["FULL FACE", "ECE 22.06", "K1 S PLATFORM"],
    bestFor: ["Everyday road riding", "Sport-inspired street riding", "Commuting and weekend rides"],
    note: "Confirm current SNM stock, available sizes and final price with SNM Motoverse before ordering. Size availability shown here is a catalogue placeholder; update the available array to match actual stock.",
  },
};

export const agvProducts = Object.values(products);
export const agvGroups = [{ id: "k1s", name: "AGV K1 S", title: "K1 S FULL-FACE COLLECTION", tagline: "Aerodynamic road-helmet design with graphic options available at SNM Motoverse.", items: Object.keys(products) }];
