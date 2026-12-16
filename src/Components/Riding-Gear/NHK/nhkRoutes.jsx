// All NHK routes. App.jsx adds <Header /> and <Navbar /> around each one.
import NHK from "./NHK";
import GPRTechStreetRemy2 from "./pages/GPRTechStreetRemy2";
import K5RAlonsoStarwhite8 from "./pages/K5RAlonsoStarwhite8";
import K5RAlonsoBlack11 from "./pages/K5RAlonsoBlack11";
import K5RBoBendsneyder6 from "./pages/K5RBoBendsneyder6";
import K5RBoBendsneyder10 from "./pages/K5RBoBendsneyder10";
import K5RCommutrackBlackGreen from "./pages/K5RCommutrackBlackGreen";
import K5RCommutrackBlackRed from "./pages/K5RCommutrackBlackRed";
import K5RDoodles from "./pages/K5RDoodles";
import K5RGlorySpark from "./pages/K5RGlorySpark";
import K5RKanji1 from "./pages/K5RKanji1";
import K5RMatteoFerrari2 from "./pages/K5RMatteoFerrari2";
import K5RPesonaTechnology from "./pages/K5RPesonaTechnology";
import K5RRobertBlackBlue from "./pages/K5RRobertBlackBlue";
import K5RSolidMattBlack from "./pages/K5RSolidMattBlack";
import K5RTriangleBlackBlue from "./pages/K5RTriangleBlackBlue";
import K5RWayangGreyBlackMatt from "./pages/K5RWayangGreyBlackMatt";
import K5RWingstarRedBlack from "./pages/K5RWingstarRedBlack";

export const nhkRoutes = [
  { path: "/nhk", element: <NHK /> },
  { path: "/nhk/gpr-tech-street-remy-2-tribe", element: <GPRTechStreetRemy2 /> },
  { path: "/nhk/k5r-alonso-starwhite-8", element: <K5RAlonsoStarwhite8 /> },
  { path: "/nhk/k5r-alonso-black-11", element: <K5RAlonsoBlack11 /> },
  { path: "/nhk/k5r-bo-bendsneyder-6", element: <K5RBoBendsneyder6 /> },
  { path: "/nhk/k5r-bo-bendsneyder-10", element: <K5RBoBendsneyder10 /> },
  { path: "/nhk/k5r-commutrack-black-green", element: <K5RCommutrackBlackGreen /> },
  { path: "/nhk/k5r-commutrack-black-red", element: <K5RCommutrackBlackRed /> },
  { path: "/nhk/k5r-doodles", element: <K5RDoodles /> },
  { path: "/nhk/k5r-glory-spark", element: <K5RGlorySpark /> },
  { path: "/nhk/k5r-kanji-1", element: <K5RKanji1 /> },
  { path: "/nhk/k5r-matteo-ferrari-2", element: <K5RMatteoFerrari2 /> },
  { path: "/nhk/k5r-pesona-technology", element: <K5RPesonaTechnology /> },
  { path: "/nhk/k5r-robert-black-blue", element: <K5RRobertBlackBlue /> },
  { path: "/nhk/k5r-solid-black-matt", element: <K5RSolidMattBlack /> },
  { path: "/nhk/k5r-triangle-black-blue", element: <K5RTriangleBlackBlue /> },
  { path: "/nhk/k5r-wayang-grey-black-matt", element: <K5RWayangGreyBlackMatt /> },
  { path: "/nhk/k5r-wingstar-red-black", element: <K5RWingstarRedBlack /> },
];
