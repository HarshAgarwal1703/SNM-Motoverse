import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "./Navbar.css";
import logo from "../../assets/snm-logo.png";

function Navbar() {
  // =========================================================
  // STATE
  // =========================================================

  const [openMenu, setOpenMenu] = useState(null);

  // =========================================================
  // REFS
  // =========================================================

  const ridingGearRef = useRef(null);
  const partsRef = useRef(null);
  const accessoriesRef = useRef(null);

  const navbarRef = useRef(null);

  // =========================================================
  // ROUTER
  // =========================================================

  const location = useLocation();
  const navigate = useNavigate();

  // =========================================================
  // CLOSE MENU
  // =========================================================

  const closeMenu = () => {
    setOpenMenu(null);
  };

  // =========================================================
  // GO TO HOME
  // =========================================================

  const goHome = (event) => {
    if (event) {
      event.preventDefault();
    }

    closeMenu();
    navigate("/");
  };

  // =========================================================
  // GO TO HOME SECTION
  // =========================================================

  const goToHomeSection = (section, event) => {
    if (event) {
      event.preventDefault();
    }

    closeMenu();

    if (location.pathname === "/") {
      window.location.hash = section;
    } else {
      navigate(`/#${section}`);
    }
  };

  // =========================================================
  // GO TO LS2 COLLECTION
  // =========================================================

  const goToLS2 = (event) => {
    if (event) {
      event.preventDefault();
    }

    closeMenu();

    if (location.pathname === "/") {
      window.location.hash = "ls2-helmets";
    } else {
      navigate("/#ls2-helmets");
    }
  };

  // =========================================================
  // POSITION DROPDOWN
  // =========================================================

  const positionDropdown = (menu, element) => {
    if (!element || window.innerWidth <= 768) {
      return;
    }

    const rect = element.getBoundingClientRect();

    const viewportWidth = window.innerWidth;

    const maxWidth = 1100;
    const sideSpace = 15;

    const dropdownWidth = Math.min(
      maxWidth,
      viewportWidth - sideSpace * 2
    );

    // =======================================================
    // CENTER OF NAV ITEM
    // =======================================================

    const categoryCenter =
      rect.left + rect.width / 2;

    let dropdownLeft =
      categoryCenter - dropdownWidth / 2;

    // =======================================================
    // KEEP DROPDOWN INSIDE VIEWPORT
    // =======================================================

    if (dropdownLeft < sideSpace) {
      dropdownLeft = sideSpace;
    }

    if (
      dropdownLeft + dropdownWidth >
      viewportWidth - sideSpace
    ) {
      dropdownLeft =
        viewportWidth -
        dropdownWidth -
        sideSpace;
    }

    // =======================================================
    // POINTER POSITION
    // =======================================================

    let pointerLeft =
      categoryCenter - dropdownLeft;

    pointerLeft = Math.max(
      20,
      Math.min(
        dropdownWidth - 20,
        pointerLeft
      )
    );

    // =======================================================
    // NAVBAR BOTTOM
    // =======================================================

    const navbarBottom =
      navbarRef.current
        ? navbarRef.current.getBoundingClientRect().bottom
        : 86;

    // =======================================================
    // FIND DROPDOWN
    // =======================================================

    const menuElement =
      document.querySelector(
        `[data-dropdown="${menu}"]`
      );

    if (!menuElement) {
      return;
    }

    // =======================================================
    // CSS VARIABLES
    // =======================================================

    menuElement.style.setProperty(
      "--dropdown-left",
      `${dropdownLeft}px`
    );

    menuElement.style.setProperty(
      "--dropdown-width",
      `${dropdownWidth}px`
    );

    menuElement.style.setProperty(
      "--pointer-left",
      `${pointerLeft}px`
    );

    menuElement.style.setProperty(
      "--dropdown-top",
      `${navbarBottom}px`
    );
  };

  // =========================================================
  // OPEN MENU
  // =========================================================

  const openMenuAt = (menu, ref) => {
    setOpenMenu(menu);

    requestAnimationFrame(() => {
      positionDropdown(
        menu,
        ref.current
      );
    });
  };

  // =========================================================
  // TOGGLE MENU
  // =========================================================

  const toggleMenu = (menu, ref, event) => {
    if (event) {
      event.preventDefault();
    }

    if (openMenu === menu) {
      setOpenMenu(null);
      return;
    }

    openMenuAt(menu, ref);
  };

  // =========================================================
  // WINDOW RESIZE
  // =========================================================

  useEffect(() => {
    const handleResize = () => {
      if (!openMenu) {
        return;
      }

      let activeRef = null;

      if (openMenu === "ridingGear") {
        activeRef = ridingGearRef;
      }

      if (openMenu === "parts") {
        activeRef = partsRef;
      }

      if (openMenu === "accessories") {
        activeRef = accessoriesRef;
      }

      if (activeRef) {
        positionDropdown(
          openMenu,
          activeRef.current
        );
      }
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [openMenu]);

  // =========================================================
  // CLOSE DROPDOWN WHEN PAGE CHANGES
  // =========================================================

  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname]);

  // =========================================================
  // NAVBAR
  // =========================================================

  return (
    <nav
      className="snm-navbar"
      ref={navbarRef}
    >
      {/* =====================================================
          LOGO
      ===================================================== */}

      <a
        href="/"
        className="snm-navbar-logo"
        onClick={goHome}
        aria-label="SNM Motoverse Home"
      >
        <img
          src={logo}
          alt="SNM Motoverse"
        />
      </a>

      {/* =====================================================
          MAIN NAVIGATION
      ===================================================== */}

      <ul className="snm-nav-links">

        {/* HOME */}

        <li>
          <a
            href="/"
            className={
              location.pathname === "/"
                ? "active"
                : ""
            }
            onClick={goHome}
          >
            HOME
          </a>
        </li>

        {/* ABOUT */}

        <li>
          <a
            href="/#about"
            onClick={(event) =>
              goToHomeSection(
                "about",
                event
              )
            }
          >
            ABOUT
          </a>
        </li>

        {/* PRODUCTS */}

        <li>
          <a
            href="/#products"
            onClick={(event) =>
              goToHomeSection(
                "products",
                event
              )
            }
          >
            PRODUCTS
          </a>
        </li>

        {/* =================================================
            RIDING GEAR
        ================================================= */}

        <li
          ref={ridingGearRef}
          className={`snm-nav-dropdown ${
            openMenu === "ridingGear"
              ? "menu-open"
              : ""
          }`}
          onMouseEnter={() => {
            if (window.innerWidth > 768) {
              openMenuAt(
                "ridingGear",
                ridingGearRef
              );
            }
          }}
        >
          <div className="snm-dropdown-trigger">

            <a
              href="/#riding-gear"
              onClick={(event) =>
                toggleMenu(
                  "ridingGear",
                  ridingGearRef,
                  event
                )
              }
            >
              RIDING GEAR
            </a>

            <button
              type="button"
              className="snm-arrow-button"
              onClick={(event) =>
                toggleMenu(
                  "ridingGear",
                  ridingGearRef,
                  event
                )
              }
              aria-label="Open Riding Gear menu"
              aria-expanded={
                openMenu === "ridingGear"
              }
            >
              <span className="snm-arrow">
                ⌄
              </span>
            </button>

          </div>

          {/* RIDING GEAR DROPDOWN */}

          <div
            className="snm-dropdown-menu"
            data-dropdown="ridingGear"
          >
            <div className="snm-dropdown-column">

              <h3>RIDING GEAR</h3>

              <a
                href="/#ls2-helmets"
                onClick={goToLS2}
              >
                Helmets
              </a>

              <a
                href="/#jackets"
                onClick={(event) =>
                  goToHomeSection(
                    "jackets",
                    event
                  )
                }
              >
                Jackets
              </a>

              <a
                href="/#pants"
                onClick={(event) =>
                  goToHomeSection(
                    "pants",
                    event
                  )
                }
              >
                Riding Pants
              </a>

              <a
                href="/#gloves"
                onClick={(event) =>
                  goToHomeSection(
                    "gloves",
                    event
                  )
                }
              >
                Riding Gloves
              </a>

              <a
                href="/#boots"
                onClick={(event) =>
                  goToHomeSection(
                    "boots",
                    event
                  )
                }
              >
                Riding Boots
              </a>

              <a
                href="/#suits"
                onClick={(event) =>
                  goToHomeSection(
                    "suits",
                    event
                  )
                }
              >
                Riding Suits
              </a>

            </div>

            <div className="snm-dropdown-column">

              <h3>PROTECTION</h3>

              <a
                href="/#knee-protection"
                onClick={(event) =>
                  goToHomeSection(
                    "knee-protection",
                    event
                  )
                }
              >
                Knee Protection
              </a>

              <a
                href="/#elbow-protection"
                onClick={(event) =>
                  goToHomeSection(
                    "elbow-protection",
                    event
                  )
                }
              >
                Elbow Protection
              </a>

              <a
                href="/#back-protection"
                onClick={(event) =>
                  goToHomeSection(
                    "back-protection",
                    event
                  )
                }
              >
                Back Protection
              </a>

              <a
                href="/#chest-protection"
                onClick={(event) =>
                  goToHomeSection(
                    "chest-protection",
                    event
                  )
                }
              >
                Chest Protection
              </a>

              <a
                href="/#body-armour"
                onClick={(event) =>
                  goToHomeSection(
                    "body-armour",
                    event
                  )
                }
              >
                Body Armour
              </a>

            </div>

            <div className="snm-dropdown-column">

              <h3>FEATURED</h3>

              <a
                href="/#premium-gear"
                onClick={(event) =>
                  goToHomeSection(
                    "premium-gear",
                    event
                  )
                }
              >
                Premium Gear
              </a>

              <a
                href="/#new-arrivals"
                onClick={(event) =>
                  goToHomeSection(
                    "new-arrivals",
                    event
                  )
                }
              >
                New Arrivals
              </a>

              <a
                href="/#best-sellers"
                onClick={(event) =>
                  goToHomeSection(
                    "best-sellers",
                    event
                  )
                }
              >
                Best Sellers
              </a>

            </div>
          </div>
        </li>

        {/* =================================================
            PARTS
        ================================================= */}

        <li
          ref={partsRef}
          className={`snm-nav-dropdown ${
            openMenu === "parts"
              ? "menu-open"
              : ""
          }`}
          onMouseEnter={() => {
            if (window.innerWidth > 768) {
              openMenuAt(
                "parts",
                partsRef
              );
            }
          }}
        >
          <div className="snm-dropdown-trigger">

            <a
              href="/#parts"
              onClick={(event) =>
                toggleMenu(
                  "parts",
                  partsRef,
                  event
                )
              }
            >
              PARTS
            </a>

            <button
              type="button"
              className="snm-arrow-button"
              onClick={(event) =>
                toggleMenu(
                  "parts",
                  partsRef,
                  event
                )
              }
              aria-label="Open Parts menu"
              aria-expanded={
                openMenu === "parts"
              }
            >
              <span className="snm-arrow">
                ⌄
              </span>
            </button>

          </div>

          {/* PARTS DROPDOWN */}

          <div
            className="snm-dropdown-menu"
            data-dropdown="parts"
          >

            <div className="snm-dropdown-column">

              <h3>BIKE PARTS</h3>

              <a
                href="/#exhaust"
                onClick={(event) =>
                  goToHomeSection(
                    "exhaust",
                    event
                  )
                }
              >
                Exhaust
              </a>

              <a
                href="/#backseat"
                onClick={(event) =>
                  goToHomeSection(
                    "backseat",
                    event
                  )
                }
              >
                Backseat
              </a>

              <a
                href="/#mirrors"
                onClick={(event) =>
                  goToHomeSection(
                    "mirrors",
                    event
                  )
                }
              >
                Bike Mirrors
              </a>

              <a
                href="/#levers"
                onClick={(event) =>
                  goToHomeSection(
                    "levers",
                    event
                  )
                }
              >
                Clutch & Brake Levers
              </a>

              <a
                href="/#indicators"
                onClick={(event) =>
                  goToHomeSection(
                    "indicators",
                    event
                  )
                }
              >
                Indicators
              </a>

              <a
                href="/#footrests"
                onClick={(event) =>
                  goToHomeSection(
                    "footrests",
                    event
                  )
                }
              >
                Footrests
              </a>

            </div>

            <div className="snm-dropdown-column">

              <h3>ELECTRONICS</h3>

              <a
                href="/#android-tv"
                onClick={(event) =>
                  goToHomeSection(
                    "android-tv",
                    event
                  )
                }
              >
                Android TVs
              </a>

              <a
                href="/#bike-display"
                onClick={(event) =>
                  goToHomeSection(
                    "bike-display",
                    event
                  )
                }
              >
                Bike Displays
              </a>

              <a
                href="/#speakers"
                onClick={(event) =>
                  goToHomeSection(
                    "speakers",
                    event
                  )
                }
              >
                Bike Speakers
              </a>

              <a
                href="/#usb-charger"
                onClick={(event) =>
                  goToHomeSection(
                    "usb-charger",
                    event
                  )
                }
              >
                USB Chargers
              </a>

              <a
                href="/#led-lights"
                onClick={(event) =>
                  goToHomeSection(
                    "led-lights",
                    event
                  )
                }
              >
                LED Lights
              </a>

            </div>

            <div className="snm-dropdown-column">

              <h3>PERFORMANCE</h3>

              <a
                href="/#air-filter"
                onClick={(event) =>
                  goToHomeSection(
                    "air-filter",
                    event
                  )
                }
              >
                Air Filters
              </a>

              <a
                href="/#brake-pads"
                onClick={(event) =>
                  goToHomeSection(
                    "brake-pads",
                    event
                  )
                }
              >
                Brake Pads
              </a>

              <a
                href="/#chains"
                onClick={(event) =>
                  goToHomeSection(
                    "chains",
                    event
                  )
                }
              >
                Chains
              </a>

              <a
                href="/#sprockets"
                onClick={(event) =>
                  goToHomeSection(
                    "sprockets",
                    event
                  )
                }
              >
                Sprockets
              </a>

              <a
                href="/#performance-parts"
                onClick={(event) =>
                  goToHomeSection(
                    "performance-parts",
                    event
                  )
                }
              >
                Performance Parts
              </a>

            </div>

          </div>
        </li>

        {/* =================================================
            ACCESSORIES
        ================================================= */}

        <li
          ref={accessoriesRef}
          className={`snm-nav-dropdown ${
            openMenu === "accessories"
              ? "menu-open"
              : ""
          }`}
          onMouseEnter={() => {
            if (window.innerWidth > 768) {
              openMenuAt(
                "accessories",
                accessoriesRef
              );
            }
          }}
        >
          <div className="snm-dropdown-trigger">

            <a
              href="/#accessories"
              onClick={(event) =>
                toggleMenu(
                  "accessories",
                  accessoriesRef,
                  event
                )
              }
            >
              ACCESSORIES
            </a>

            <button
              type="button"
              className="snm-arrow-button"
              onClick={(event) =>
                toggleMenu(
                  "accessories",
                  accessoriesRef,
                  event
                )
              }
              aria-label="Open Accessories menu"
              aria-expanded={
                openMenu === "accessories"
              }
            >
              <span className="snm-arrow">
                ⌄
              </span>
            </button>

          </div>

          {/* ACCESSORIES DROPDOWN */}

          <div
            className="snm-dropdown-menu"
            data-dropdown="accessories"
          >

            <div className="snm-dropdown-column">

              <h3>RIDING ACCESSORIES</h3>

              <a
                href="/#bags"
                onClick={(event) =>
                  goToHomeSection(
                    "bags",
                    event
                  )
                }
              >
                Riding Bags
              </a>

              <a
                href="/#goggles"
                onClick={(event) =>
                  goToHomeSection(
                    "goggles",
                    event
                  )
                }
              >
                Riding Goggles
              </a>

              <a
                href="/#balaclava"
                onClick={(event) =>
                  goToHomeSection(
                    "balaclava",
                    event
                  )
                }
              >
                Balaclava
              </a>

              <a
                href="/#neck-warmer"
                onClick={(event) =>
                  goToHomeSection(
                    "neck-warmer",
                    event
                  )
                }
              >
                Neck Warmers
              </a>

              <a
                href="/#ear-plugs"
                onClick={(event) =>
                  goToHomeSection(
                    "ear-plugs",
                    event
                  )
                }
              >
                Ear Plugs
              </a>

            </div>

            <div className="snm-dropdown-column">

              <h3>BIKE ACCESSORIES</h3>

              <a
                href="/#phone-mount"
                onClick={(event) =>
                  goToHomeSection(
                    "phone-mount",
                    event
                  )
                }
              >
                Phone Mounts
              </a>

              <a
                href="/#tank-bags"
                onClick={(event) =>
                  goToHomeSection(
                    "tank-bags",
                    event
                  )
                }
              >
                Tank Bags
              </a>

              <a
                href="/#saddle-bags"
                onClick={(event) =>
                  goToHomeSection(
                    "saddle-bags",
                    event
                  )
                }
              >
                Saddle Bags
              </a>

              <a
                href="/#rain-cover"
                onClick={(event) =>
                  goToHomeSection(
                    "rain-cover",
                    event
                  )
                }
              >
                Rain Covers
              </a>

              <a
                href="/#bike-cover"
                onClick={(event) =>
                  goToHomeSection(
                    "bike-cover",
                    event
                  )
                }
              >
                Bike Covers
              </a>

            </div>

            <div className="snm-dropdown-column">

              <h3>TRAVEL</h3>

              <a
                href="/#luggage"
                onClick={(event) =>
                  goToHomeSection(
                    "luggage",
                    event
                  )
                }
              >
                Motorcycle Luggage
              </a>

              <a
                href="/#tail-bags"
                onClick={(event) =>
                  goToHomeSection(
                    "tail-bags",
                    event
                  )
                }
              >
                Tail Bags
              </a>

              <a
                href="/#dry-bags"
                onClick={(event) =>
                  goToHomeSection(
                    "dry-bags",
                    event
                  )
                }
              >
                Dry Bags
              </a>

              <a
                href="/#travel-accessories"
                onClick={(event) =>
                  goToHomeSection(
                    "travel-accessories",
                    event
                  )
                }
              >
                Travel Accessories
              </a>

            </div>

          </div>
        </li>

        {/* CONTACT */}

        <li>
          <a
            href="/#contact"
            onClick={(event) =>
              goToHomeSection(
                "contact",
                event
              )
            }
          >
            CONTACT
          </a>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;