import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "./Navbar.css";
import logo from "../../assets/snm-logo.png";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  const ridingGearRef = useRef(null);
  const partsRef = useRef(null);
  const accessoriesRef = useRef(null);
  const navbarRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setOpenMenu(null);

  const goHome = (e) => {
    e?.preventDefault();
    closeMenu();
    navigate("/");
  };

  const goToAbout = (e) => {
    e?.preventDefault();
    closeMenu();
    navigate("/about");
  };

  const goToHelmets = (e) => {
    e?.preventDefault();
    closeMenu();
    navigate("/helmets");
  };

  // ✅ NEW FUNCTION FOR PANTS
  const goToPants = (e) => {
    e?.preventDefault();
    closeMenu();
    navigate("/pants");
  };

  const goToHomeSection = (section, e) => {
    e?.preventDefault();
    closeMenu();

    if (location.pathname === "/") {
      window.location.hash = section;
    } else {
      navigate(`/#${section}`);
    }
  };

  const positionDropdown = (menu, element) => {
    if (!element || window.innerWidth <= 768) return;

    const rect = element.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const maxWidth = 1100;
    const sideSpace = 15;

    const dropdownWidth = Math.min(maxWidth, viewportWidth - sideSpace * 2);

    const categoryCenter = rect.left + rect.width / 2;
    let dropdownLeft = categoryCenter - dropdownWidth / 2;

    if (dropdownLeft < sideSpace) dropdownLeft = sideSpace;

    if (dropdownLeft + dropdownWidth > viewportWidth - sideSpace) {
      dropdownLeft = viewportWidth - dropdownWidth - sideSpace;
    }

    let pointerLeft = categoryCenter - dropdownLeft;
    pointerLeft = Math.max(20, Math.min(dropdownWidth - 20, pointerLeft));

    const navbarBottom = navbarRef.current
      ? navbarRef.current.getBoundingClientRect().bottom
      : 86;

    const menuElement = document.querySelector(`[data-dropdown="${menu}"]`);
    if (!menuElement) return;

    menuElement.style.setProperty("--dropdown-left", `${dropdownLeft}px`);
    menuElement.style.setProperty("--dropdown-width", `${dropdownWidth}px`);
    menuElement.style.setProperty("--pointer-left", `${pointerLeft}px`);
    menuElement.style.setProperty("--dropdown-top", `${navbarBottom}px`);
  };

  const openMenuAt = (menu, ref) => {
    setOpenMenu(menu);

    requestAnimationFrame(() => {
      positionDropdown(menu, ref.current);
    });
  };

  const toggleMenu = (menu, ref, e) => {
    e?.preventDefault();

    if (openMenu === menu) {
      setOpenMenu(null);
      return;
    }

    openMenuAt(menu, ref);
  };

  useEffect(() => {
    const handleResize = () => {
      if (!openMenu) return;

      let activeRef = null;
      if (openMenu === "ridingGear") activeRef = ridingGearRef;
      if (openMenu === "parts") activeRef = partsRef;
      if (openMenu === "accessories") activeRef = accessoriesRef;

      if (activeRef) positionDropdown(openMenu, activeRef.current);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [openMenu]);

  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname]);

  return (
    <nav className="snm-navbar" ref={navbarRef}>
      {/* LOGO */}
      <a href="/" className="snm-navbar-logo" onClick={goHome}>
        <img src={logo} className="no-zoom" alt="SNM Motoverse" />
      </a>

      <ul className="snm-nav-links">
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
          <a
            href="/about"
            className={location.pathname === "/about" ? "active" : ""}
            onClick={goToAbout}
          >
            ABOUT
          </a>
        </li>

        {/* PRODUCTS */}
        <li>
          <a href="/#products" onClick={(e) => goToHomeSection("products", e)}>
            PRODUCTS
          </a>
        </li>

        {/* RIDING GEAR */}
        <li
          ref={ridingGearRef}
          className={`snm-nav-dropdown ${
            openMenu === "ridingGear" ? "menu-open" : ""
          }`}
          onMouseEnter={() => {
            if (window.innerWidth > 768)
              openMenuAt("ridingGear", ridingGearRef);
          }}
        >
          <div className="snm-dropdown-trigger">
            <a href="/helmets" onClick={goToHelmets}>
              RIDING GEAR
            </a>

            <button
              className="snm-arrow-button"
              onClick={(e) => toggleMenu("ridingGear", ridingGearRef, e)}
            >
              <span className="snm-arrow">⌄</span>
            </button>
          </div>

          <div className="snm-dropdown-menu" data-dropdown="ridingGear">
            <div className="snm-dropdown-column">
              <h3>RIDING GEAR</h3>

              <a href="/helmets" onClick={goToHelmets}>
                Helmets
              </a>

              <a
                href="/#jackets"
                onClick={(e) => goToHomeSection("jackets", e)}
              >
                Jackets
              </a>

              {/* ✅ CONNECTED TO PANTS PAGE */}
              <a href="/pants" onClick={goToPants}>
                Riding Pants
              </a>

              <a
                href="/#gloves"
                onClick={(e) => goToHomeSection("gloves", e)}
              >
                Riding Gloves
              </a>

              <a
                href="/#boots"
                onClick={(e) => goToHomeSection("boots", e)}
              >
                Riding Boots
              </a>

              <a
                href="/#suits"
                onClick={(e) => goToHomeSection("suits", e)}
              >
                Riding Suits
              </a>
            </div>

            <div className="snm-dropdown-column">
              <h3>PROTECTION</h3>

              <a
                href="/#knee-protection"
                onClick={(e) => goToHomeSection("knee-protection", e)}
              >
                Knee Protection
              </a>

              <a
                href="/#elbow-protection"
                onClick={(e) => goToHomeSection("elbow-protection", e)}
              >
                Elbow Protection
              </a>

              <a
                href="/#back-protection"
                onClick={(e) => goToHomeSection("back-protection", e)}
              >
                Back Protection
              </a>

              <a
                href="/#chest-protection"
                onClick={(e) => goToHomeSection("chest-protection", e)}
              >
                Chest Protection
              </a>

              <a
                href="/#body-armour"
                onClick={(e) => goToHomeSection("body-armour", e)}
              >
                Body Armour
              </a>
            </div>

            <div className="snm-dropdown-column">
              <h3>FEATURED</h3>

              <a
                href="/#premium-gear"
                onClick={(e) => goToHomeSection("premium-gear", e)}
              >
                Premium Gear
              </a>

              <a
                href="/#new-arrivals"
                onClick={(e) => goToHomeSection("new-arrivals", e)}
              >
                New Arrivals
              </a>

              <a
                href="/#best-sellers"
                onClick={(e) => goToHomeSection("best-sellers", e)}
              >
                Best Sellers
              </a>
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
            if (window.innerWidth > 768) openMenuAt("parts", partsRef);
          }}
        >
          <div className="snm-dropdown-trigger">
            <a
              href="/#parts"
              onClick={(e) => toggleMenu("parts", partsRef, e)}
            >
              PARTS
            </a>

            <button
              className="snm-arrow-button"
              onClick={(e) => toggleMenu("parts", partsRef, e)}
            >
              <span className="snm-arrow">⌄</span>
            </button>
          </div>

          <div className="snm-dropdown-menu" data-dropdown="parts">
            <div className="snm-dropdown-column">
              <h3>BIKE PARTS</h3>
              <a
                href="/#exhaust"
                onClick={(e) => goToHomeSection("exhaust", e)}
              >
                Exhaust
              </a>
              <a
                href="/#backseat"
                onClick={(e) => goToHomeSection("backseat", e)}
              >
                Backseat
              </a>
              <a
                href="/#mirrors"
                onClick={(e) => goToHomeSection("mirrors", e)}
              >
                Bike Mirrors
              </a>
              <a
                href="/#levers"
                onClick={(e) => goToHomeSection("levers", e)}
              >
                Clutch & Brake Levers
              </a>
              <a
                href="/#indicators"
                onClick={(e) => goToHomeSection("indicators", e)}
              >
                Indicators
              </a>
              <a
                href="/#footrests"
                onClick={(e) => goToHomeSection("footrests", e)}
              >
                Footrests
              </a>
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
            if (window.innerWidth > 768)
              openMenuAt("accessories", accessoriesRef);
          }}
        >
          <div className="snm-dropdown-trigger">
            <a
              href="/#accessories"
              onClick={(e) => toggleMenu("accessories", accessoriesRef, e)}
            >
              ACCESSORIES
            </a>

            <button
              className="snm-arrow-button"
              onClick={(e) => toggleMenu("accessories", accessoriesRef, e)}
            >
              <span className="snm-arrow">⌄</span>
            </button>
          </div>

          <div className="snm-dropdown-menu" data-dropdown="accessories">
            <div className="snm-dropdown-column">
              <h3>RIDING ACCESSORIES</h3>

              <a
                href="/#bags"
                onClick={(e) => goToHomeSection("bags", e)}
              >
                Riding Bags
              </a>

              <a
                href="/#goggles"
                onClick={(e) => goToHomeSection("goggles", e)}
              >
                Riding Goggles
              </a>

              <a
                href="/#balaclava"
                onClick={(e) => goToHomeSection("balaclava", e)}
              >
                Balaclava
              </a>

              <a
                href="/#neck-warmer"
                onClick={(e) => goToHomeSection("neck-warmer", e)}
              >
                Neck Warmers
              </a>

              <a
                href="/#ear-plugs"
                onClick={(e) => goToHomeSection("ear-plugs", e)}
              >
                Ear Plugs
              </a>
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
    </nav>
  );
}

export default Navbar;