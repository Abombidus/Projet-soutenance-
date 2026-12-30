import { assets } from "@/assets/frontend_assets/assets";
import "./footer.scss";

function Footer() {
  return (
    <footer id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.general} alt="Logo" />
          <p>
            lorem Ipsum is simply a dummy text of the printing and typesetting
            industry.Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.when an unknown printer took a galley of type
            and scrambled it to make a type specimen book
          </p>
          <div className="footer-socials-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="linkedin logo" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>Company</h2>
          <li>Home</li>
          <li>About us</li>
          <li>Delivery</li>
          <li>Privacy policy</li>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+237-695833316</li>
            <li>abombidus@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2026 &copy; Savora.com All right reserved.
      </p>
    </footer>
  );
}

export default Footer;
