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
        >
          <i className="fab fa-instagram"></i>

          <span>@snm_motoverse</span>
        </a>


        {/* WHATSAPP */}
        <a
          href="https://wa.me/917003982332"
          className="social-box whatsapp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-whatsapp"></i>

          <span>WhatsApp</span>
        </a>

      </div>


      {/* RIGHT PHONE */}
      <div className="right-buttons">

        <a
          href="tel:+917003982332"
          className="phone-box"
        >
          <i className="fas fa-phone-alt"></i>

          <span>+91 70039 82332</span>
        </a>

      </div>

    </div>
  );
}

export default Header;