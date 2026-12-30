import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";

// =========================================================
// MAIN COMPONENTS
// =========================================================
import ScrollToTop from "./Components/ScrollToTop";
import Header from "./Components/Header/Header";
import Navbar from "./Components/Navbar/Navbar";
import Banner from "./Components/Banners/Banner";
import Products from "./Components/Products/Products";

// =========================================================
// HELMETS
// =========================================================
import Helmets from "./Components/Riding-Gear/Helmets/Helmets";

// =========================================================
// AGV
// =========================================================
import AGV from "./Components/Riding-Gear/AGV/AGV";
import K1SLAPMATT from "./Components/Riding-Gear/AGV/K1SLAPMATT";
import K1SLION from "./Components/Riding-Gear/AGV/K1SLION";
import K1SGLADIATOR from "./Components/Riding-Gear/AGV/K1SGLADIATOR";
import K1SLYZARD from "./Components/Riding-Gear/AGV/K1SLYZARD";
import K1SOLELUNA from "./Components/Riding-Gear/AGV/K1SOLELUNA";
import K1SBEZZECCHI from "./Components/Riding-Gear/AGV/K1SBEZZECCHI";
import K1SFASTLAPBLACK from "./Components/Riding-Gear/AGV/K1SFASTLAPBLACK";
import K1SFASTLAPBLUE from "./Components/Riding-Gear/AGV/K1SFASTLAPBLUE";
import K1SROSSIWINTER from "./Components/Riding-Gear/AGV/K1SROSSIWINTER";

// =========================================================
// LS2
// =========================================================
import "./Components/Riding-Gear/LS2/LS2.css";
import LS2BY from "./Components/Riding-Gear/LS2/LS2BY";
import LS2PY from "./Components/Riding-Gear/LS2/LS2PY";
import LS2SS from "./Components/Riding-Gear/LS2/LS2SS";
import LS2SB from "./Components/Riding-Gear/LS2/LS2SB";
import LS2VW from "./Components/Riding-Gear/LS2/LS2VW";
import LS2SG from "./Components/Riding-Gear/LS2/LS2SG";
import LS2Godzilla from "./Components/Riding-Gear/LS2/LS2Godzilla";
import LS2Advant from "./Components/Riding-Gear/LS2/LS2Advant";

// =========================================================
// NHK
// =========================================================
import { nhkRoutes } from "./Components/Riding-Gear/NHK/nhkRoutes";

// =========================================================
// PANTS
// =========================================================
import Pants from "./Components/Riding-Gear/Pants/Pants";

import DaineseDrake2AirTex from "./Components/Riding-Gear/Pants/DaineseDrake2AirTex";
import DSGAirFlow from "./Components/Riding-Gear/Pants/DSGAirFlow";
import RynoxAirGT from "./Components/Riding-Gear/Pants/RynoxAirGT";
import RynoxRaceProV2 from "./Components/Riding-Gear/Pants/RynoxRaceProV2";
import RynoxTornadoPro from "./Components/Riding-Gear/Pants/RynoxTornadoPro";
import SolaceCoolPro from "./Components/Riding-Gear/Pants/SolaceCoolPro";
import SolaceIonAir from "./Components/Riding-Gear/Pants/SolaceIonAir";
import SolaceS30Pant from "./Components/Riding-Gear/Pants/SolaceS30Pant";

// =========================================================
// BOOTS
// =========================================================
import Boots from "./Components/Riding-Gear/Boots/Boots";

import BBGAnkle from "./Components/Riding-Gear/Boots/BBGAnkle";
import BBGCalf from "./Components/Riding-Gear/Boots/BBGCalf";
import DSGGP1 from "./Components/Riding-Gear/Boots/DSG-GP1";
import DSGGPX from "./Components/Riding-Gear/Boots/DSG-GPX";
import HanlehUrbano from "./Components/Riding-Gear/Boots/HanlehUrbano";
import RaidaDiscoverEvo from "./Components/Riding-Gear/Boots/RaidaDiscoverEvo";
import RaidaTrailCraft from "./Components/Riding-Gear/Boots/RaidaTrailCraft";
import TigerX1Pro from "./Components/Riding-Gear/Boots/TigerX1Pro";
import TigerX2Pro from "./Components/Riding-Gear/Boots/TigerX2Pro";

// =========================================================
// JACKETS + DAINESE
// =========================================================
import Jackets from "./Components/Riding-Gear/Jackets/Jackets";
import { jacketRoutes } from "./Components/Riding-Gear/Jackets/jacketRoutes";
import Dainese from "./Components/Dainese/Dainese";

// =========================================================
// CURSOR
// =========================================================
import cursor from "./assets/cursor.png";

document.documentElement.style.setProperty(
  "--cursor",
  `url(${cursor}) 0 0, auto`
);

// =========================================================
// APP
// =========================================================

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>

        {/* ================= HOME ================= */}

        <Route
          path="/"
          element={
            <>
              <Header />
              <Navbar />
              <Banner />
              <Products />
            </>
          }
        />

        {/* ================= HELMETS ================= */}

        <Route
          path="/helmets"
          element={
            <>
              <Header />
              <Navbar />
              <Helmets />
            </>
          }
        />

        {/* ================= BOOTS COLLECTION ================= */}

        <Route
          path="/boots"
          element={
            <>
              <Header />
              <Navbar />
              <Boots />
            </>
          }
        />

        {/* ================= PANTS COLLECTION ================= */}

        <Route
          path="/pants"
          element={
            <>
              <Header />
              <Navbar />
              <Pants />
            </>
          }
        />

        {/* ================= AGV COLLECTION ================= */}

        <Route
          path="/agv"
          element={
            <>
              <Header />
              <Navbar />
              <AGV />
            </>
          }
        />

        {/* ================= AGV PRODUCTS ================= */}

        <Route
          path="/agv/k1s-lap-matte-grey"
          element={<><Header /><Navbar /><K1SLAPMATT /></>}
        />

        <Route
          path="/agv/k1s-lion"
          element={<><Header /><Navbar /><K1SLION /></>}
        />

        <Route
          path="/agv/k1s-gladiator"
          element={<><Header /><Navbar /><K1SGLADIATOR /></>}
        />

        <Route
          path="/agv/k1s-lyzard"
          element={<><Header /><Navbar /><K1SLYZARD /></>}
        />

        <Route
          path="/agv/soleluna-2018"
          element={<><Header /><Navbar /><K1SOLELUNA /></>}
        />

        <Route
          path="/agv/bezzecchi"
          element={<><Header /><Navbar /><K1SBEZZECCHI /></>}
        />

        <Route
          path="/agv/fastlap-black"
          element={<><Header /><Navbar /><K1SFASTLAPBLACK /></>}
        />

        <Route
          path="/agv/fastlap-blue"
          element={<><Header /><Navbar /><K1SFASTLAPBLUE /></>}
        />

        <Route
          path="/agv/rossi-winter-test"
          element={<><Header /><Navbar /><K1SROSSIWINTER /></>}
        />

        {/* ================= LS2 PRODUCTS ================= */}

        <Route
          path="/ls2/stream-ii"
          element={<><Header /><Navbar /><LS2BY /></>}
        />

        <Route
          path="/ls2/pioneer-ii"
          element={<><Header /><Navbar /><LS2PY /></>}
        />

        <Route
          path="/ls2/storm-ii-silver"
          element={<><Header /><Navbar /><LS2SS /></>}
        />

        <Route
          path="/ls2/storm-ii-black"
          element={<><Header /><Navbar /><LS2SB /></>}
        />

        <Route
          path="/ls2/vector-ii"
          element={<><Header /><Navbar /><LS2VW /></>}
        />

        <Route
          path="/ls2/storm-ii-green"
          element={<><Header /><Navbar /><LS2SG /></>}
        />

        <Route
          path="/ls2/godzilla-evo"
          element={<><Header /><Navbar /><LS2Godzilla /></>}
        />

        <Route
          path="/ls2/advant-x"
          element={<><Header /><Navbar /><LS2Advant /></>}
        />

        {/* ================= NHK (collection + 17 helmets) ================= */}

        {nhkRoutes.map((r) => (
          <Route
            key={r.path}
            path={r.path}
            element={<><Header /><Navbar />{r.element}</>}
          />
        ))}

        {/* ================= BOOT PRODUCTS ================= */}

        <Route
          path="/boots/bbg-ankle"
          element={<><Header /><Navbar /><BBGAnkle /></>}
        />

        <Route
          path="/boots/bbg-calf"
          element={<><Header /><Navbar /><BBGCalf /></>}
        />

        <Route
          path="/boots/raida-discover-evo"
          element={<><Header /><Navbar /><RaidaDiscoverEvo /></>}
        />

        <Route
          path="/boots/raida-trailcraft"
          element={<><Header /><Navbar /><RaidaTrailCraft /></>}
        />

        <Route
          path="/boots/dsg-gp1"
          element={<><Header /><Navbar /><DSGGP1 /></>}
        />

        <Route
          path="/boots/dsg-gpx"
          element={<><Header /><Navbar /><DSGGPX /></>}
        />

        <Route
          path="/boots/tiger-x1-pro"
          element={<><Header /><Navbar /><TigerX1Pro /></>}
        />

        <Route
          path="/boots/tiger-x2-pro"
          element={<><Header /><Navbar /><TigerX2Pro /></>}
        />

        <Route
          path="/boots/hanleh-urbano"
          element={<><Header /><Navbar /><HanlehUrbano /></>}
        />

        {/* ================= PANT PRODUCTS ================= */}

        <Route
          path="/pants/dainese-drake-2-air-tex"
          element={<><Header /><Navbar /><DaineseDrake2AirTex /></>}
        />

        <Route
          path="/pants/dsg-apex-air-flow"
          element={<><Header /><Navbar /><DSGAirFlow /></>}
        />

        <Route
          path="/pants/dsg-race-pro-v2"
          element={<><Header /><Navbar /><RynoxRaceProV2 /></>}
        />

        <Route
          path="/pants/rynox-air-gt"
          element={<><Header /><Navbar /><RynoxAirGT /></>}
        />

        <Route
          path="/pants/rynox-tornado-pro"
          element={<><Header /><Navbar /><RynoxTornadoPro /></>}
        />

        <Route
          path="/pants/solace-ion-air"
          element={<><Header /><Navbar /><SolaceIonAir /></>}
        />

        <Route
          path="/pants/solace-coolpro"
          element={<><Header /><Navbar /><SolaceCoolPro /></>}
        />

        <Route
          path="/pants/solace-s30"
          element={<><Header /><Navbar /><SolaceS30Pant /></>}
        />

        {/* ================= JACKETS (collection + products) ================= */}

        <Route
          path="/jackets"
          element={<><Header /><Navbar /><Jackets /></>}
        />

        {jacketRoutes.map((r) => (
          <Route
            key={r.path}
            path={r.path}
            element={<><Header /><Navbar />{r.element}</>}
          />
        ))}

        {/* ================= DAINESE ================= */}

        <Route
          path="/dainese"
          element={<><Header /><Navbar /><Dainese /></>}
        />

        {/* ================= ABOUT ================= */}

        <Route
          path="/about"
          element={
            <>
              <Header />
              <Navbar />
              <About />
            </>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;