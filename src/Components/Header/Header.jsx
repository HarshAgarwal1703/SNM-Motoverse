
import "./Header.css";

function Header() {
  return (
    <div className="top-bar">

      {/* LEFT BUTTONS */}
      <div className="left-buttons">

        {/* INSTAGRAM */}
        <a
          href="https://www.instagram.com/snm_motoverse/"
          className="social-box instagram"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow SNM Motoverse on Instagram"
        >
          <i className="fab fa-instagram" aria-hidden="true"></i>

          <span className="header-desktop-text">
            @snm_motoverse
          </span>

          <span className="header-mobile-text">
            Instagram
          </span>
        </a>

        {/* WHATSAPP */}
        <a
          href="https://wa.me/917003982332"
          className="social-box whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact SNM Motoverse on WhatsApp"
        >
          <i className="fab fa-whatsapp" aria-hidden="true"></i>

          <span>WhatsApp</span>
        </a>

      </div>

      {/* PHONE */}
      <div className="right-buttons">

        <a
          href="tel:+917003982332"
          className="phone-box"
          aria-label="Call SNM Motoverse at +91 70039 82332"
        >
          <i className="fas fa-phone-alt" aria-hidden="true"></i>

          <span className="header-desktop-text">
            +91 70039 82332
          </span>

          <span className="header-mobile-text">
            Call Us
          </span>
        </a>

      </div>

    </div>
  );
}

export default Header;
