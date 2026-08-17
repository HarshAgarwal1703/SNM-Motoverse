import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/snm-logo.png";

function Navbar() {

  const [openMenu, setOpenMenu] = useState(null);

  const ridingGearRef = useRef(null);
  const partsRef = useRef(null);
  const accessoriesRef = useRef(null);

  const navbarRef = useRef(null);


  // =========================================================
  // POSITION DROPDOWN UNDER THE ACTIVE CATEGORY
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

    // Center of the actual category
    const categoryCenter =
      rect.left + rect.width / 2;


    // Try to center dropdown under category
    let dropdownLeft =
      categoryCenter - dropdownWidth / 2;


    // =======================================================
    // KEEP DROPDOWN INSIDE SCREEN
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
    // Pointer stays directly under category
    // =======================================================

    let pointerLeft =
      categoryCenter - dropdownLeft;


    // Keep pointer inside dropdown
    pointerLeft = Math.max(
      20,
      Math.min(
        dropdownWidth - 20,
        pointerLeft
      )
    );


    const navbarBottom =
      navbarRef.current
        ? navbarRef.current.getBoundingClientRect().bottom
        : 86;


    const menuElement =
      document.querySelector(
        `[data-dropdown="${menu}"]`
      );


    if (menuElement) {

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

    }

  };


  // =========================================================
  // OPEN MENU
  // =========================================================

  const openMenuAt = (menu, ref) => {

    setOpenMenu(menu);

    // Wait for DOM/state update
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

  const toggleMenu = (menu, ref) => {

    if (openMenu === menu) {

      setOpenMenu(null);

      return;

    }

    openMenuAt(menu, ref);

  };


  // =========================================================
  // CLOSE MENU
  // =========================================================

  const closeMenu = () => {

    setOpenMenu(null);

  };


  // =========================================================
  // REPOSITION WHEN WINDOW CHANGES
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


  return (

    <nav
      className="snm-navbar"
      ref={navbarRef}
    >

      {/* =====================================================
          LOGO
      ===================================================== */}

      <a
        href="#home"
        className="snm-navbar-logo"
        onClick={closeMenu}
      >

        <img
          src={logo}
          alt="SNM Motoverse"
        />

      </a>


      {/* =====================================================
          NAVIGATION
      ===================================================== */}

      <ul className="snm-nav-links">


        {/* =================================================
            HOME
        ================================================= */}

        <li>

          <a
            href="#home"
            className="active"
            onClick={closeMenu}
          >
            HOME
          </a>

        </li>


        {/* =================================================
            ABOUT
        ================================================= */}

        <li>

          <a
            href="#about"
            onClick={closeMenu}
          >
            ABOUT
          </a>

        </li>


        {/* =================================================
            PRODUCTS
        ================================================= */}

        <li>

          <a
            href="#products"
            onClick={closeMenu}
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
              href="#riding-gear"
              onClick={(e) => {

                e.preventDefault();

                toggleMenu(
                  "ridingGear",
                  ridingGearRef
                );

              }}
            >
              RIDING GEAR
            </a>


            <button
              type="button"
              className="snm-arrow-button"
              onClick={() =>
                toggleMenu(
                  "ridingGear",
                  ridingGearRef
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


          <div
            className="snm-dropdown-menu"
            data-dropdown="ridingGear"
          >

            <div className="snm-dropdown-column">

              <h3>
                RIDING GEAR
              </h3>

              <a
                href="#helmets"
                onClick={closeMenu}
              >
                Helmets
              </a>

              <a
                href="#jackets"
                onClick={closeMenu}
              >
                Jackets
              </a>

              <a
                href="#pants"
                onClick={closeMenu}
              >
                Riding Pants
              </a>

              <a
                href="#gloves"
                onClick={closeMenu}
              >
                Riding Gloves
              </a>

              <a
                href="#boots"
                onClick={closeMenu}
              >
                Riding Boots
              </a>

              <a
                href="#suits"
                onClick={closeMenu}
              >
                Riding Suits
              </a>

            </div>


            <div className="snm-dropdown-column">

              <h3>
                PROTECTION
              </h3>

              <a
                href="#knee-protection"
                onClick={closeMenu}
              >
                Knee Protection
              </a>

              <a
                href="#elbow-protection"
                onClick={closeMenu}
              >
                Elbow Protection
              </a>

              <a
                href="#back-protection"
                onClick={closeMenu}
              >
                Back Protection
              </a>

              <a
                href="#chest-protection"
                onClick={closeMenu}
              >
                Chest Protection
              </a>

              <a
                href="#body-armour"
                onClick={closeMenu}
              >
                Body Armour
              </a>

            </div>


            <div className="snm-dropdown-column">

              <h3>
                FEATURED
              </h3>

              <a
                href="#premium-gear"
                onClick={closeMenu}
              >
                Premium Gear
              </a>

              <a
                href="#new-arrivals"
                onClick={closeMenu}
              >
                New Arrivals
              </a>

              <a
                href="#best-sellers"
                onClick={closeMenu}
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
              href="#parts"
              onClick={(e) => {

                e.preventDefault();

                toggleMenu(
                  "parts",
                  partsRef
                );

              }}
            >
              PARTS
            </a>


            <button
              type="button"
              className="snm-arrow-button"
              onClick={() =>
                toggleMenu(
                  "parts",
                  partsRef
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


          <div
            className="snm-dropdown-menu"
            data-dropdown="parts"
          >

            <div className="snm-dropdown-column">

              <h3>
                BIKE PARTS
              </h3>

              <a
                href="#exhaust"
                onClick={closeMenu}
              >
                Exhaust
              </a>

              <a
                href="#backseat"
                onClick={closeMenu}
              >
                Backseat
              </a>

              <a
                href="#mirrors"
                onClick={closeMenu}
              >
                Bike Mirrors
              </a>

              <a
                href="#levers"
                onClick={closeMenu}
              >
                Clutch & Brake Levers
              </a>

              <a
                href="#indicators"
                onClick={closeMenu}
              >
                Indicators
              </a>

              <a
                href="#footrests"
                onClick={closeMenu}
              >
                Footrests
              </a>

            </div>


            <div className="snm-dropdown-column">

              <h3>
                ELECTRONICS
              </h3>

              <a
                href="#android-tv"
                onClick={closeMenu}
              >
                Android TVs
              </a>

              <a
                href="#bike-display"
                onClick={closeMenu}
              >
                Bike Displays
              </a>

              <a
                href="#speakers"
                onClick={closeMenu}
              >
                Bike Speakers
              </a>

              <a
                href="#usb-charger"
                onClick={closeMenu}
              >
                USB Chargers
              </a>

              <a
                href="#led-lights"
                onClick={closeMenu}
              >
                LED Lights
              </a>

            </div>


            <div className="snm-dropdown-column">

              <h3>
                PERFORMANCE
              </h3>

              <a
                href="#air-filter"
                onClick={closeMenu}
              >
                Air Filters
              </a>

              <a
                href="#brake-pads"
                onClick={closeMenu}
              >
                Brake Pads
              </a>

              <a
                href="#chains"
                onClick={closeMenu}
              >
                Chains
              </a>

              <a
                href="#sprockets"
                onClick={closeMenu}
              >
                Sprockets
              </a>

              <a
                href="#performance-parts"
                onClick={closeMenu}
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
              href="#accessories"
              onClick={(e) => {

                e.preventDefault();

                toggleMenu(
                  "accessories",
                  accessoriesRef
                );

              }}
            >
              ACCESSORIES
            </a>


            <button
              type="button"
              className="snm-arrow-button"
              onClick={() =>
                toggleMenu(
                  "accessories",
                  accessoriesRef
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


          <div
            className="snm-dropdown-menu"
            data-dropdown="accessories"
          >

            <div className="snm-dropdown-column">

              <h3>
                RIDING ACCESSORIES
              </h3>

              <a
                href="#bags"
                onClick={closeMenu}
              >
                Riding Bags
              </a>

              <a
                href="#goggles"
                onClick={closeMenu}
              >
                Riding Goggles
              </a>

              <a
                href="#balaclava"
                onClick={closeMenu}
              >
                Balaclava
              </a>

              <a
                href="#neck-warmer"
                onClick={closeMenu}
              >
                Neck Warmers
              </a>

              <a
                href="#ear-plugs"
                onClick={closeMenu}
              >
                Ear Plugs
              </a>

            </div>


            <div className="snm-dropdown-column">

              <h3>
                BIKE ACCESSORIES
              </h3>

              <a
                href="#phone-mount"
                onClick={closeMenu}
              >
                Phone Mounts
              </a>

              <a
                href="#tank-bags"
                onClick={closeMenu}
              >
                Tank Bags
              </a>

              <a
                href="#saddle-bags"
                onClick={closeMenu}
              >
                Saddle Bags
              </a>

              <a
                href="#rain-cover"
                onClick={closeMenu}
              >
                Rain Covers
              </a>

              <a
                href="#bike-cover"
                onClick={closeMenu}
              >
                Bike Covers
              </a>

            </div>


            <div className="snm-dropdown-column">

              <h3>
                TRAVEL
              </h3>

              <a
                href="#luggage"
                onClick={closeMenu}
              >
                Motorcycle Luggage
              </a>

              <a
                href="#tail-bags"
                onClick={closeMenu}
              >
                Tail Bags
              </a>

              <a
                href="#dry-bags"
                onClick={closeMenu}
              >
                Dry Bags
              </a>

              <a
                href="#travel-accessories"
                onClick={closeMenu}
              >
                Travel Accessories
              </a>

            </div>

          </div>

        </li>


        {/* =================================================
            CONTACT
        ================================================= */}

        <li>

          <a
            href="#contact"
            onClick={closeMenu}
          >
            CONTACT
          </a>

        </li>

      </ul>

    </nav>
  );
}

export default Navbar;