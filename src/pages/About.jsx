import "./About.css";

// Logo
import logo from "../assets/snm-logo.png";

// Shop Photos
import shop1 from "../assets/Shop1.jpeg";
import shop2 from "../assets/Shop2.jpeg";
import shop3 from "../assets/Shop3.jpeg";
import shop4 from "../assets/Shop4.jpeg";

export default function About() {
  return (
    <section className="about-shop">
      <div className="about-container">
        <div className="about-grid">
          <div className="logo-side">
            <div className="logo-box">
              <img src={logo} alt="SNM Motoverse" />
            </div>

            <h2>SNM MOTOVERSE</h2>
            <p>From a Biker • To a Biker</p>
          </div>

          <div className="story-side">
            <span className="small-title">OUR STORY</span>

            <h1>Why SNM Motoverse Was Created</h1>

            <p>
              SNM Motoverse was born from one simple idea—riders deserve a place
              that feels like home. It isn't just another motorcycle store; it's
              a passion project created by riders who genuinely understand the
              riding community.
            </p>

            <p>
              The name <strong>SNM</strong> represents the family behind the
              dream: <strong>S</strong> for <strong>Sayan Mukherjee</strong>, the
              founder and an avid motorcycle rider; <strong>N</strong> for his
              wife <strong>Nimisha Kapoor</strong>, who helped shape the brand
              and its identity; and <strong>M</strong> for their beloved
              companion, <strong>Mishti</strong>, whose initials complete the
              logo and make the brand truly personal.
            </p>

            <p>
              Being a rider himself, Sayan knew how difficult it was to find
              premium riding gear and quality bike accessories under one roof.
              SNM Motoverse was created to bridge that gap by bringing together
              carefully selected helmets, jackets, gloves, luggage, protection
              gear, electronics, and performance accessories for every kind of
              rider.
            </p>

            <p className="quote">
              “Every product on our shelves is something we'd confidently use on
              our own rides.”
            </p>
          </div>
        </div>

        <div className="gallery-section">
          <div className="gallery-heading">
            <span>OUR STORE</span>
            <h2>Inside SNM Motoverse</h2>
            <p>
              A glimpse of our premium riding gear showroom and the community we
              ride with.
            </p>
          </div>

          <div className="shop-gallery">
            <div className="big">
              <img src={shop1} alt="SNM Shop" />
            </div>

            <div>
              <img src={shop2} alt="Helmet Display" />
            </div>

            <div>
              <img src={shop3} alt="Riding Gear" />
            </div>

            <div className="wide">
              <img src={shop4} alt="Inside Store" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}