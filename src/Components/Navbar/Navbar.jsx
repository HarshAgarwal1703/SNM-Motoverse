import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../ThemeContext";
import "./Navbar.css";
import logo from "../../assets/snm-logo.png";
import { products as bootProducts } from "../Riding-Gear/Boots/bootsData";
import { products as jacketProducts } from "../Riding-Gear/Jackets/jacketsData";

// AGV helmet photos
import agvLapMatt from "../../assets/AGV-Helmets/LapMattgrey1.png";
import agvLion from "../../assets/AGV-Helmets/Lion1.jpg";
import agvGladiator from "../../assets/AGV-Helmets/Gladiator1.jpg";
import agvLyzard from "../../assets/AGV-Helmets/Lyzard1.png";
import agvSoleluna from "../../assets/AGV-Helmets/Soleluna1.jpg";
import agvBezzecchi from "../../assets/AGV-Helmets/Bezzecchi1.jpg";
import agvFastlapBlack from "../../assets/AGV-Helmets/FastlapBlack1.jpg";
import agvFastlapBlue from "../../assets/AGV-Helmets/FastlapBlue1.jpg";
import agvRossiWinter from "../../assets/AGV-Helmets/RossiW1.jpg";

// LS2 helmet photos
import ls2Stream from "../../assets/LS2-Helmets/StreamBY2.jpg";
import ls2Pioneer from "../../assets/LS2-Helmets/PioneerYellow2.jpg";
import ls2StormSilver from "../../assets/LS2-Helmets/StormSilver2.jpg";
import ls2StormBlack from "../../assets/LS2-Helmets/StormBlack2.jpg";
import ls2Vector from "../../assets/LS2-Helmets/VectorWhite2.jpg";
import ls2StormGreen from "../../assets/LS2-Helmets/StormGreen2.jpg";
import ls2Godzilla from "../../assets/LS2-Helmets/Godzilla2.jpg";
import ls2Advant from "../../assets/LS2-Helmets/AdvantX2.jpg";

/* =========================================================
   SEARCH IMAGES
========================================================= */

const PRODUCT_IMAGES = {
  // AGV helmets
  "/agv/k1s-lap-matte-grey": agvLapMatt,
  "/agv/k1s-lion": agvLion,
  "/agv/k1s-gladiator": agvGladiator,
  "/agv/k1s-lyzard": agvLyzard,
  "/agv/soleluna-2018": agvSoleluna,
  "/agv/bezzecchi": agvBezzecchi,
  "/agv/fastlap-black": agvFastlapBlack,
  "/agv/fastlap-blue": agvFastlapBlue,
  "/agv/rossi-winter-test": agvRossiWinter,

  // LS2 helmets
  "/ls2/stream-ii": ls2Stream,
  "/ls2/pioneer-ii": ls2Pioneer,
  "/ls2/storm-ii-silver": ls2StormSilver,
  "/ls2/storm-ii-black": ls2StormBlack,
  "/ls2/vector-ii": ls2Vector,
  "/ls2/storm-ii-green": ls2StormGreen,
  "/ls2/godzilla-evo": ls2Godzilla,
  "/ls2/advant-x": ls2Advant,

  // Riding pants
  "/pants/dainese-drake-2-air-tex": "/images/pants/dainese-drake-2-air-tex.jpg",
  "/pants/dsg-apex-air-flow": "/images/pants/dsg-apex-air-flow.jpg",
  "/pants/dsg-race-pro-v2": "/images/pants/rynox-race-pro-v2.jpg",
  "/pants/rynox-air-gt": "/images/pants/rynox-air-gt.jpg",
  "/pants/rynox-tornado-pro": "/images/pants/rynox-tornado-pro.jpg",
  "/pants/solace-ion-air": "/images/pants/solace-ion-air.jpg",
  "/pants/solace-coolpro": "/images/pants/solace-coolpro.jpg",
  "/pants/solace-s30": "/images/pants/solace-s30.jpg",
};

// Searchable catalogue for products with dedicated React routes.
const GLOBAL_PRODUCTS = [
  // AGV helmets
  { name: "AGV K1S LAP MATTE GREY", brand: "AGV", category: "Helmets", path: "/agv/k1s-lap-matte-grey", keywords: "lap matte grey black racing" },
  { name: "AGV K1S LION", brand: "AGV", category: "Helmets", path: "/agv/k1s-lion", keywords: "lion red white" },
  { name: "AGV K1S GLADIATOR", brand: "AGV", category: "Helmets", path: "/agv/k1s-gladiator", keywords: "gladiator gold red" },
  { name: "AGV K1S LYZARD", brand: "AGV", category: "Helmets", path: "/agv/k1s-lyzard", keywords: "lyzard" },
  { name: "AGV SOLELUNA 2018", brand: "AGV", category: "Helmets", path: "/agv/soleluna-2018", keywords: "rossi matte" },
  { name: "AGV BEZZECCHI", brand: "AGV", category: "Helmets", path: "/agv/bezzecchi", keywords: "special edition" },
  { name: "AGV FASTLAP BLACK", brand: "AGV", category: "Helmets", path: "/agv/fastlap-black", keywords: "fastlap grey red" },
  { name: "AGV FASTLAP BLUE", brand: "AGV", category: "Helmets", path: "/agv/fastlap-blue", keywords: "fastlap red blue" },
  { name: "AGV ROSSI WINTER TEST", brand: "AGV", category: "Helmets", path: "/agv/rossi-winter-test", keywords: "rossi limited edition" },

  // LS2 helmets
  { name: "LS2 STREAM II", brand: "LS2", category: "Helmets", path: "/ls2/stream-ii", keywords: "stream black yellow" },
  { name: "LS2 MX436 PIONEER II", brand: "LS2", category: "Helmets", path: "/ls2/pioneer-ii", keywords: "pioneer ranghi yellow adventure" },
  { name: "LS2 FF800 STORM II - SILVER", brand: "LS2", category: "Helmets", path: "/ls2/storm-ii-silver", keywords: "storm silver sprinter" },
  { name: "LS2 FF800 STORM II - BLACK", brand: "LS2", category: "Helmets", path: "/ls2/storm-ii-black", keywords: "storm solid gloss black" },
  { name: "LS2 FF811 VECTOR II", brand: "LS2", category: "Helmets", path: "/ls2/vector-ii", keywords: "vector white fluo red" },
  { name: "LS2 FF800 STORM II - GREEN", brand: "LS2", category: "Helmets", path: "/ls2/storm-ii-green", keywords: "storm blue hi viz yellow" },
  { name: "LS2 GODZILLA EVO", brand: "LS2", category: "Helmets", path: "/ls2/godzilla-evo", keywords: "godzilla red" },
  { name: "LS2 FF901 ADVANT X", brand: "LS2", category: "Helmets", path: "/ls2/advant-x", keywords: "advant carbon black" },

  // Riding pants
  { name: "DAINESE DRAKE 2 AIR TEX PANT", brand: "DAINESE", category: "Riding Pants", path: "/pants/dainese-drake-2-air-tex", keywords: "drake air tex" },
  { name: "DSG APEX AIR FLOW PANT", brand: "DSG", category: "Riding Pants", path: "/pants/dsg-apex-air-flow", keywords: "apex air flow" },
  { name: "RYNOX RACE PRO V2 PANT", brand: "RYNOX", category: "Riding Pants", path: "/pants/dsg-race-pro-v2", keywords: "race pro v2" },
  { name: "RYNOX AIR GT PANT", brand: "RYNOX", category: "Riding Pants", path: "/pants/rynox-air-gt", keywords: "air gt" },
  { name: "RYNOX TORNADO PRO 4 PANT", brand: "RYNOX", category: "Riding Pants", path: "/pants/rynox-tornado-pro", keywords: "tornado pro" },
  { name: "SOLACE ION AIR PANT V3", brand: "SOLACE", category: "Riding Pants", path: "/pants/solace-ion-air", keywords: "ion air" },
  { name: "SOLACE COOLPRO PANT V3", brand: "SOLACE", category: "Riding Pants", path: "/pants/solace-coolpro", keywords: "coolpro cool pro" },
  { name: "SOLACE S30 PANT V3", brand: "SOLACE", category: "Riding Pants", path: "/pants/solace-s30", keywords: "s30" },

  // Jackets from jacketsData.js
  ...Object.values(jacketProducts).map((product) => ({
    name: product.name,
    brand: product.brand,
    category: "Jackets",
    path: product.path,
    keywords: `riding jacket ${product.type} ${product.tagline} ${product.badges.join(" ")} ${product.colors.map((c) => c.name).join(" ")}`,
    image: product.colors.find((c) => c.images.length)?.images[0] || "",
  })),

  // Boots from bootsData.js
  ...Object.values(bootProducts).map((product) => ({
    name: product.name,
    brand: product.brand,
    category: "Boots",
    path: product.path,
    keywords: `${product.type || ""} ${product.tagline || ""} ${(product.badges || []).join(" ")}`,
    image: product.colors?.[0]?.images?.[0] || "",
  })),
].map((product) => ({
  ...product,
  image: product.image || PRODUCT_IMAGES[product.path] || "",
}));

function Navbar() {
  const { theme, setTheme } = useTheme();

  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [brokenImages, setBrokenImages] = useState({});

  const ridingGearRef = useRef(null);
  const partsRef = useRef(null);
  const accessoriesRef = useRef(null);
  const navbarRef = useRef(null);
  const searchRef = useRef(null);
  const pendingProductRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setOpenMenu(null);

  const closeNavigation = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  // PRODUCT SEARCH
  const getProductCards = () => {
    const cards = Array.from(
      document.querySelectorAll(
        "[data-product-card], .product-card, .featured-product-card, .small-product-card, .agv-card"
      )
    );

    const pageProducts = cards.map((card, index) => {
      const titleElement = card.querySelector(
        "[data-product-name-display], .product-title, h2, h3, h4"
      );

      const name =
        card.getAttribute("data-product-name")?.trim() ||
        titleElement?.textContent?.trim() || "";

      if (!name) return null;

      const brand =
        card.getAttribute("data-product-brand")?.trim() ||
        card.querySelector("[data-product-brand], .product-brand")?.textContent?.trim() || "";

      const category =
        card.getAttribute("data-product-category")?.trim() ||
        card.querySelector("[data-product-category], .product-category")?.textContent?.trim() || "";

      const keywords = card.getAttribute("data-product-keywords") || "";
      const image = card.querySelector("img")?.getAttribute("src") || "";
      const link = card.querySelector('a[href^="/"]')?.getAttribute("href") || "";

      const id =
        card.id ||
        card.getAttribute("data-product-id") ||
        `product-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

      return {
        name,
        brand,
        category,
        keywords,
        image,
        id,
        card,
        index,
        path: link || undefined,
      };
    }).filter(Boolean);

    const combined = [...GLOBAL_PRODUCTS, ...pageProducts];
    const unique = new Map();

    combined.forEach((product) => {
      const key = `${product.name.toLowerCase()}|${product.path || ""}`;
      const existing = unique.get(key);

      if (!existing) {
        unique.set(key, {
          ...product,
          id:
            product.id ||
            product.path ||
            `product-${product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        });
      } else if (!existing.image && product.image) {
        existing.image = product.image;
      }
    });

    return Array.from(unique.values());
  };

  const updateProductSearch = (query) => {
    const cleanQuery = query.trim().toLowerCase();

    if (!cleanQuery) {
      setSearchResults([]);
      return;
    }

    const normalize = (value) =>
      value.toLowerCase().replace(/[^a-z0-9]+/g, "");

    const normalizedQuery = normalize(cleanQuery);
    const queryWords = cleanQuery
      .split(/\s+/)
      .filter(Boolean)
      .map(normalize);

    const results = getProductCards()
      .filter((product) => {
        const searchableText = normalize(
          `${product.name} ${product.brand} ${product.category} ${product.keywords}`
        );

        return (
          searchableText.includes(normalizedQuery) ||
          queryWords.every((word) => searchableText.includes(word))
        );
      })
      .slice(0, 20);

    setSearchResults(results);
  };

  // NAVIGATION FUNCTIONS

  const goHome = (e) => {
    e?.preventDefault();
    closeNavigation();
    setShowSearchResults(false);
    navigate("/");
  };

  const goToAbout = (e) => {
    e?.preventDefault();
    closeNavigation();
    setShowSearchResults(false);
    navigate("/about");
  };

  const goToHelmets = (e) => {
    e?.preventDefault();
    closeNavigation();
    setShowSearchResults(false);
    navigate("/helmets");
  };

  const goToPants = (e) => {
    e?.preventDefault();
    closeNavigation();
    setShowSearchResults(false);
    navigate("/pants");
  };

  const goToBoots = (e) => {
    e?.preventDefault();
    closeNavigation();
    setShowSearchResults(false);
    navigate("/boots");
  };

  const goToJackets = (e) => {
    e?.preventDefault();
    closeNavigation();
    setShowSearchResults(false);
    navigate("/jackets");
  };

  // HOMEPAGE SECTIONS

  const goToHomeSection = (section, e) => {
    e?.preventDefault();
    closeNavigation();
    setShowSearchResults(false);

    if (location.pathname === "/") {
      window.location.hash = section;
    } else {
      navigate(`/#${section}`);
    }
  };

  // DROPDOWN POSITIONING

  const positionDropdown = (menu, element) => {
    if (!element || window.innerWidth <= 768) return;

    const rect = element.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const maxWidth = 1100;
    const sideSpace = 15;

    const dropdownWidth = Math.min(
      maxWidth,
      viewportWidth - sideSpace * 2
    );

    const categoryCenter = rect.left + rect.width / 2;

    let dropdownLeft = categoryCenter - dropdownWidth / 2;

    if (dropdownLeft < sideSpace) {
      dropdownLeft = sideSpace;
    }

    if (dropdownLeft + dropdownWidth > viewportWidth - sideSpace) {
      dropdownLeft = viewportWidth - dropdownWidth - sideSpace;
    }

    let pointerLeft = categoryCenter - dropdownLeft;

    pointerLeft = Math.max(
      20,
      Math.min(dropdownWidth - 20, pointerLeft)
    );

    const navbarBottom = navbarRef.current
      ? navbarRef.current.getBoundingClientRect().bottom
      : 86;

    const menuElement = document.querySelector(
      `[data-dropdown="${menu}"]`
    );

    if (!menuElement) return;

    menuElement.style.setProperty("--dropdown-left", `${dropdownLeft}px`);
    menuElement.style.setProperty("--dropdown-width", `${dropdownWidth}px`);
    menuElement.style.setProperty("--pointer-left", `${pointerLeft}px`);
    menuElement.style.setProperty("--dropdown-top", `${navbarBottom}px`);
  };

  const openMenuAt = (menu, ref) => {
    setShowSearchResults(false);
    setOpenMenu(menu);

    requestAnimationFrame(() => {
      positionDropdown(menu, ref.current);
    });
  };

  const toggleMenu = (menu, ref, e) => {
    e?.preventDefault();
    e?.stopPropagation();

    if (openMenu === menu) {
      closeMenu();
      return;
    }

    openMenuAt(menu, ref);
  };

  // SEARCH PRODUCT SELECTION

  const handleSearchSelect = (product) => {
    setSearchQuery("");
    setSearchResults([]);
    setShowSearchResults(false);
    closeNavigation();

    if (product.path) {
      navigate(product.path);
      return;
    }

    const scrollToProduct = (card) => {
      if (!card) return false;

      if (!card.id) card.id = product.id;

      card.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      card.classList.add("snm-search-highlight");

      window.setTimeout(
        () => card.classList.remove("snm-search-highlight"),
        1800
      );

      return true;
    };

    if (location.pathname === "/") {
      const card =
        document.getElementById(product.id) ||
        getProductCards().find(
          (item) =>
            item.name.toLowerCase() === product.name.toLowerCase()
        )?.card;

      if (scrollToProduct(card)) return;
    }

    pendingProductRef.current = product.name;
    navigate("/");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    if (searchResults.length > 0) {
      handleSearchSelect(searchResults[0]);
    } else if (searchQuery.trim()) {
      setShowSearchResults(true);
    }
  };

  // RESIZE HANDLING

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMobileOpen(false);
      if (!openMenu) return;

      const refs = {
        ridingGear: ridingGearRef,
        parts: partsRef,
        accessories: accessoriesRef,
      };

      const activeRef = refs[openMenu];

      if (activeRef) {
        positionDropdown(openMenu, activeRef.current);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [openMenu]);

  // CLOSE DROPDOWN WHEN PAGE CHANGES

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setShowSearchResults(false);
  }, [location.pathname]);

  // SEARCH RESULT SCROLL AFTER HOMEPAGE LOADS

  useEffect(() => {
    if (location.pathname !== "/" || !pendingProductRef.current) return;

    const targetName = pendingProductRef.current;
    let attempts = 0;
    let timer;

    const findAndScroll = () => {
      const product = getProductCards().find(
        (item) => item.name.toLowerCase() === targetName.toLowerCase()
      );

      if (product) {
        if (!product.card.id) product.card.id = product.id;

        product.card.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        product.card.classList.add("snm-search-highlight");

        window.setTimeout(
          () => product.card.classList.remove("snm-search-highlight"),
          1800
        );

        pendingProductRef.current = null;
        return;
      }

      attempts++;

      if (attempts < 20) {
        timer = window.setTimeout(findAndScroll, 150);
      } else {
        pendingProductRef.current = null;
      }
    };

    timer = window.setTimeout(findAndScroll, 100);

    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  // CLOSE SEARCH WHEN CLICKING OUTSIDE

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navbarRef.current && !navbarRef.current.contains(e.target)) {
        setMobileOpen(false);
        setOpenMenu(null);
      }

      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () =>
      document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // CLOSE DROPDOWN WITH ESCAPE

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closeNavigation();
        setShowSearchResults(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <nav className="snm-navbar" ref={navbarRef}>

      {/* LOGO */}
      <a href="/" className="snm-navbar-logo" onClick={goHome}>
        <img
          src={logo}
          className="no-zoom"
          alt="SNM Motoverse"
        />
      </a>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="snm-mobile-toggle"
        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={mobileOpen}
        aria-controls="snm-main-navigation"
        onClick={() => {
          setMobileOpen(!mobileOpen);
          setOpenMenu(null);
          setShowSearchResults(false);
        }}
      >
        <span aria-hidden="true">{mobileOpen ? "×" : "☰"}</span>
        <span>MENU</span>
      </button>

      {/* NAVIGATION */}
      <ul
        id="snm-main-navigation"
        className={`snm-nav-links ${mobileOpen ? "snm-mobile-open" : ""}`}
      >

        {/* HOME */}
        <li>
          <a
            href="/"
            className={location.pathname === "/" ? "active" : ""}
            onClick={goHome}
          >
            HOME
          </a>
        </li>

        {/* ABOUT */}
        <li>
          <a href="/about" onClick={goToAbout}>
            ABOUT
          </a>
        </li>

        {/* RIDING GEAR */}
        <li
          ref={ridingGearRef}
          className={`snm-nav-dropdown ${
            openMenu === "ridingGear" ? "menu-open" : ""
          }`}
          onMouseEnter={() => {
            if (
              window.innerWidth > 768 &&
              window.matchMedia("(hover: hover) and (pointer: fine)").matches
            ) {
              openMenuAt("ridingGear", ridingGearRef);
            }
          }}
          onMouseLeave={() => {
            if (
              window.innerWidth > 768 &&
              window.matchMedia("(hover: hover) and (pointer: fine)").matches
            ) {
              closeMenu();
            }
          }}
        >
          <div className="snm-dropdown-trigger">
            <button
              type="button"
              className="snm-nav-menu-button"
              aria-expanded={openMenu === "ridingGear"}
              onClick={(e) => toggleMenu("ridingGear", ridingGearRef, e)}
            >
              RIDING GEAR
            </button>

            <button
              type="button"
              className="snm-arrow-button"
              aria-label="Toggle riding gear menu"
              aria-expanded={openMenu === "ridingGear"}
              onClick={(e) => toggleMenu("ridingGear", ridingGearRef, e)}
            >
              <span className="snm-arrow">⌄</span>
            </button>
          </div>

          <div className="snm-dropdown-menu" data-dropdown="ridingGear">
            <div className="snm-dropdown-column">
              <h3>RIDING GEAR</h3>
              <a href="/helmets" onClick={goToHelmets}>Helmets</a>
              <a href="/jackets" onClick={goToJackets}>Jackets</a>
              <a href="/pants" onClick={goToPants}>Riding Pants</a>
              <a href="/boots" onClick={goToBoots}>Riding Boots</a>
              <a href="/#suits" onClick={(e) => goToHomeSection("suits", e)}>Riding Suits</a>
            </div>

            <div className="snm-dropdown-column">
              <h3>PROTECTION</h3>
              <a href="/#knee-protection" onClick={(e) => goToHomeSection("knee-protection", e)}>Knee Protection</a>
              <a href="/#elbow-protection" onClick={(e) => goToHomeSection("elbow-protection", e)}>Elbow Protection</a>
              <a href="/#back-protection" onClick={(e) => goToHomeSection("back-protection", e)}>Back Protection</a>
              <a href="/#chest-protection" onClick={(e) => goToHomeSection("chest-protection", e)}>Chest Protection</a>
              <a href="/#body-armour" onClick={(e) => goToHomeSection("body-armour", e)}>Body Armour</a>
            </div>

            <div className="snm-dropdown-column">
              <h3>FEATURED</h3>
              <a href="/#premium-gear" onClick={(e) => goToHomeSection("premium-gear", e)}>Premium Gear</a>
              <a href="/#new-arrivals" onClick={(e) => goToHomeSection("new-arrivals", e)}>New Arrivals</a>
              <a href="/#best-sellers" onClick={(e) => goToHomeSection("best-sellers", e)}>Best Sellers</a>
            </div>
          </div>
        </li>

        {/* PARTS */}
        <li
          ref={partsRef}
          className={`snm-nav-dropdown ${
            openMenu === "parts" ? "menu-open" : ""
          }`}
          onMouseEnter={() => {
            if (
              window.innerWidth > 768 &&
              window.matchMedia("(hover: hover) and (pointer: fine)").matches
            ) {
              openMenuAt("parts", partsRef);
            }
          }}
          onMouseLeave={() => {
            if (
              window.innerWidth > 768 &&
              window.matchMedia("(hover: hover) and (pointer: fine)").matches
            ) {
              closeMenu();
            }
          }}
        >
          <div className="snm-dropdown-trigger">
            <button
              type="button"
              className="snm-nav-menu-button"
              aria-expanded={openMenu === "parts"}
              onClick={(e) => toggleMenu("parts", partsRef, e)}
            >
              PARTS
            </button>

            <button
              type="button"
              className="snm-arrow-button"
              aria-label="Toggle parts menu"
              aria-expanded={openMenu === "parts"}
              onClick={(e) => toggleMenu("parts", partsRef, e)}
            >
              <span className="snm-arrow">⌄</span>
            </button>
          </div>

          <div className="snm-dropdown-menu" data-dropdown="parts">
            <div className="snm-dropdown-column">
              <h3>GEAR PARTS</h3>
              <a href="/#bags" onClick={(e) => goToHomeSection("bags", e)}>Riding Bags</a>
              <a href="/#gloves" onClick={(e) => goToHomeSection("gloves", e)}>Riding Gloves</a>
              <a href="/#balaclava" onClick={(e) => goToHomeSection("balaclava", e)}>Balaclava</a>
            </div>

            <div className="snm-dropdown-column">
              <h3>BIKE PARTS</h3>
              <a href="/#exhaust" onClick={(e) => goToHomeSection("exhaust", e)}>Exhaust</a>
              <a href="/#backseat" onClick={(e) => goToHomeSection("backseat", e)}>Backseat</a>
              <a href="/#mirrors" onClick={(e) => goToHomeSection("mirrors", e)}>Bike Mirrors</a>
              <a href="/#levers" onClick={(e) => goToHomeSection("levers", e)}>Clutch &amp; Brake Levers</a>
              <a href="/#indicators" onClick={(e) => goToHomeSection("indicators", e)}>Indicators</a>
              <a href="/#footrests" onClick={(e) => goToHomeSection("footrests", e)}>Footrests</a>
            </div>
          </div>
        </li>

        {/* ACCESSORIES */}
        <li
          ref={accessoriesRef}
          className={`snm-nav-dropdown ${
            openMenu === "accessories" ? "menu-open" : ""
          }`}
          onMouseEnter={() => {
            if (
              window.innerWidth > 768 &&
              window.matchMedia("(hover: hover) and (pointer: fine)").matches
            ) {
              openMenuAt("accessories", accessoriesRef);
            }
          }}
          onMouseLeave={() => {
            if (
              window.innerWidth > 768 &&
              window.matchMedia("(hover: hover) and (pointer: fine)").matches
            ) {
              closeMenu();
            }
          }}
        >
          <div className="snm-dropdown-trigger">
            <button
              type="button"
              className="snm-nav-menu-button"
              aria-expanded={openMenu === "accessories"}
              onClick={(e) => toggleMenu("accessories", accessoriesRef, e)}
            >
              ACCESSORIES
            </button>

            <button
              type="button"
              className="snm-arrow-button"
              aria-label="Toggle accessories menu"
              aria-expanded={openMenu === "accessories"}
              onClick={(e) => toggleMenu("accessories", accessoriesRef, e)}
            >
              <span className="snm-arrow">⌄</span>
            </button>
          </div>

          <div className="snm-dropdown-menu" data-dropdown="accessories">
            <div className="snm-dropdown-column">
              <h3>RIDING ACCESSORIES</h3>
              <a href="/#goggles" onClick={(e) => goToHomeSection("goggles", e)}>Riding Goggles</a>
              <a href="/#neck-warmer" onClick={(e) => goToHomeSection("neck-warmer", e)}>Neck Warmers</a>
              <a href="/#ear-plugs" onClick={(e) => goToHomeSection("ear-plugs", e)}>Ear Plugs</a>
            </div>
          </div>
        </li>

        {/* CONTACT */}
        <li>
          <a
            href="/#contact"
            onClick={(e) => goToHomeSection("contact", e)}
          >
            CONTACT
          </a>
        </li>
      </ul>

      {/* SEARCH BOX */}
      <div className="snm-search-container" ref={searchRef}>
        <form className="snm-search-form" onSubmit={handleSearchSubmit}>
          <button
            type="submit"
            className="snm-search-icon"
            aria-label="Search"
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>

          <input
            type="search"
            className="snm-search-input"
            placeholder="Search all products..."
            aria-label="Search all products"
            aria-expanded={
              showSearchResults && searchQuery.trim().length > 0
            }
            value={searchQuery}
            onChange={(e) => {
              const value = e.target.value;
              setSearchQuery(value);
              setShowSearchResults(true);
              updateProductSearch(value);
            }}
            onFocus={() => {
              closeNavigation();
              setShowSearchResults(true);
              updateProductSearch(searchQuery);
            }}
          />

          {searchQuery && (
            <button
              type="button"
              className="snm-search-clear"
              aria-label="Clear search"
              onClick={() => {
                setSearchQuery("");
                setSearchResults([]);
                setShowSearchResults(false);
              }}
            >
              ×
            </button>
          )}
        </form>

        {showSearchResults && searchQuery.trim() && (
          <div className="snm-search-results" style={{ maxHeight: "70vh", overflowY: "auto" }}>
            {searchResults.length > 0 ? (
              <>
                <p className="snm-search-heading">PRODUCTS</p>

                {searchResults.map((item) => (
                  <button
                    type="button"
                    className="snm-search-result"
                    key={`${item.id}-${item.index}`}
                    onClick={() => handleSearchSelect(item)}
                  >
                    {item.image && !brokenImages[item.image] ? (
                      <img
                        className="snm-result-image"
                        src={item.image}
                        alt=""
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [item.image]: true,
                          }))
                        }
                      />
                    ) : (
                      <span className="snm-result-search-icon">🏍️</span>
                    )}

                    <span className="snm-result-details">
                      <span className="snm-result-name">{item.name}</span>

                      {(item.brand || item.category) && (
                        <span className="snm-result-meta">
                          {[item.brand, item.category]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      )}
                    </span>

                    <span className="snm-result-arrow">↗</span>
                  </button>
                ))}
              </>
            ) : (
              <p className="snm-search-empty">
                No matching products found.
              </p>
            )}
          </div>
        )}
      </div>

      {/* THEME SELECTOR */}
      <div className="snm-theme-selector" role="group" aria-label="Website theme">
        <button
          type="button"
          className={`snm-theme-option ${theme === "light" ? "active" : ""}`}
          onClick={() => setTheme("light")}
          aria-label="Light theme"
          aria-pressed={theme === "light"}
          title="Light mode"
        >
          <i className="fas fa-sun" />
        </button>

        <button
          type="button"
          className={`snm-theme-option ${theme === "dark" ? "active" : ""}`}
          onClick={() => setTheme("dark")}
          aria-label="Dark theme"
          aria-pressed={theme === "dark"}
          title="Dark mode"
        >
          <i className="fas fa-moon" />
        </button>

        <button
          type="button"
          className={`snm-theme-option ${theme === "system" ? "active" : ""}`}
          onClick={() => setTheme("system")}
          aria-label="System theme"
          aria-pressed={theme === "system"}
          title="System mode"
        >
          <i className="fas fa-desktop" />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;