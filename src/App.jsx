import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";


// =========================================================
// MAIN WEBSITE COMPONENTS
// =========================================================
import AGV from "./Components/Riding-Gear/AGV/AGV.jsx";
import ScrollToTop from "./Components/ScrollToTop";

import Navbar from "./Components/Navbar/Navbar.jsx";
import Banner from "./Components/Banners/Banner.jsx";
import Header from "./Components/Header/Header.jsx";
import Products from "./Components/Products/Products.jsx";


// =========================================================
// LS2 COMMON CSS
//
// One CSS file is shared by all 8 LS2 helmet pages.
// =========================================================

import "./Components/Riding-Gear/LS2/LS2.css";


// =========================================================
// LS2 HELMET PAGES
// =========================================================

import LS2BY from "./Components/Riding-Gear/LS2/LS2BY.jsx";

import LS2PY from "./Components/Riding-Gear/LS2/LS2PY.jsx";

import LS2SS from "./Components/Riding-Gear/LS2/LS2SS.jsx";

import LS2SB from "./Components/Riding-Gear/LS2/LS2SB.jsx";

import LS2VW from "./Components/Riding-Gear/LS2/LS2VW.jsx";

import LS2SG from "./Components/Riding-Gear/LS2/LS2SG.jsx";

import LS2Godzilla from "./Components/Riding-Gear/LS2/LS2Godzilla.jsx";

import LS2Advant from "./Components/Riding-Gear/LS2/LS2Advant.jsx";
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


        {/* =================================================
            MAIN WEBSITE
        ================================================= */}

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
              <Route path="/agv" element={<AGV />} />

        {/* =================================================
            LS2 STREAM II
            LS2BY.jsx
        ================================================= */}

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


        {/* =================================================
            LS2 MX436 PIONEER II
            LS2PY.jsx
        ================================================= */}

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


        {/* =================================================
            LS2 FF800 STORM II
            SPRINTER M SILVER
            LS2SS.jsx
        ================================================= */}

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


        {/* =================================================
            LS2 FF800 STORM II
            SOLID GLOSS BLACK
            LS2SB.jsx
        ================================================= */}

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


        {/* =================================================
            LS2 FF811 VECTOR II
            LS2VW.jsx
        ================================================= */}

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


        {/* =================================================
            LS2 FF800 STORM II
            BLUE / HI-VIZ YELLOW
            LS2SG.jsx
        ================================================= */}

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


        {/* =================================================
            LS2 GODZILLA EVO
            LS2Godzilla.jsx
        ================================================= */}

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


        {/* =================================================
            LS2 FF901 ADVANT X
            LS2Advant.jsx
        ================================================= */}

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


      </Routes>

    </BrowserRouter>

  );
}


export default App;