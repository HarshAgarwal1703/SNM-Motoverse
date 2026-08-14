import "./Header.css";


function Header() {
  return (
    <div className="top-bar">

      <div className="left-buttons">

        <a
          href="https://www.instagram.com/snm_motoverse?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
          className="social-box instagram"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-instagram"></i>
          <span>@snm_motoverse</span>
        </a>

        <a
          href="https://wa.me/c/917003982332"
          className="social-box whatsapp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-whatsapp"></i>
          <span>WhatsApp</span>
        </a>

      </div>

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