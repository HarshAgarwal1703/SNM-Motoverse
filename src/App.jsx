import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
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
// HELMETS PAGE
// =========================================================
import Helmets from "./Components/Riding-Gear/Helmets/Helmets";

// =========================================================
// AGV COLLECTION
// =========================================================
import AGV from "./Components/Riding-Gear/AGV/AGV";

// =========================================================
// AGV PRODUCT PAGES
// =========================================================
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
// CUSTOM CURSOR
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

        {/* ================= ALL HELMETS PAGE ================= */}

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

        {/* ================= AGV PRODUCT PAGES ================= */}

        <Route
          path="/agv/k1s-lap-matte-grey"
          element={
            <>
              <Header />
              <Navbar />
              <K1SLAPMATT />
            </>
          }
        />

        <Route
          path="/agv/k1s-lion"
          element={
            <>
              <Header />
              <Navbar />
              <K1SLION />
            </>
          }
        />

        <Route
          path="/agv/k1s-gladiator"
          element={
            <>
              <Header />
              <Navbar />
              <K1SGLADIATOR />
            </>
          }
        />

        <Route
          path="/agv/k1s-lyzard"
          element={
            <>
              <Header />
              <Navbar />
              <K1SLYZARD />
            </>
          }
        />

        <Route
          path="/agv/soleluna-2018"
          element={
            <>
              <Header />
              <Navbar />
              <K1SOLELUNA />
            </>
          }
        />

        <Route
          path="/agv/bezzecchi"
          element={
            <>
              <Header />
              <Navbar />
              <K1SBEZZECCHI />
            </>
          }
        />

        <Route
          path="/agv/fastlap-black"
          element={
            <>
              <Header />
              <Navbar />
              <K1SFASTLAPBLACK />
            </>
          }
        />

        <Route
          path="/agv/fastlap-blue"
          element={
            <>
              <Header />
              <Navbar />
              <K1SFASTLAPBLUE />
            </>
          }
        />

        <Route
          path="/agv/rossi-winter-test"
          element={
            <>
              <Header />
              <Navbar />
              <K1SROSSIWINTER />
            </>
          }
        />

        {/* ================= LS2 PRODUCT PAGES ================= */}

        <Route
          path="/ls2/stream-ii"
          element={
            <>
              <Header />
              <Navbar />
              <LS2BY />
            </>
          }
        />

        <Route
          path="/ls2/pioneer-ii"
          element={
            <>
              <Header />
              <Navbar />
              <LS2PY />
            </>
          }
        />

        <Route
          path="/ls2/storm-ii-silver"
          element={
            <>
              <Header />
              <Navbar />
              <LS2SS />
            </>
          }
        />

        <Route
          path="/ls2/storm-ii-black"
          element={
            <>
              <Header />
              <Navbar />
              <LS2SB />
            </>
          }
        />

        <Route
          path="/ls2/vector-ii"
          element={
            <>
              <Header />
              <Navbar />
              <LS2VW />
            </>
          }
        />

        <Route
          path="/ls2/storm-ii-green"
          element={
            <>
              <Header />
              <Navbar />
              <LS2SG />
            </>
          }
        />

        <Route
          path="/ls2/godzilla-evo"
          element={
            <>
              <Header />
              <Navbar />
              <LS2Godzilla />
            </>
          }
        />

        <Route
          path="/ls2/advant-x"
          element={
            <>
              <Header />
              <Navbar />
              <LS2Advant />
            </>
          }
        />

        {/* ================= ABOUT PAGE ================= */}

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