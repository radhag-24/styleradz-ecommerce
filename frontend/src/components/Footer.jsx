import "./Footer.css";
import { useNavigate } from "react-router-dom";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
function Footer() {
  const navigate = useNavigate();

  const message = "Hello, I want to know more about your products";
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER;


  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h2>
            Style<span>Radz</span>
          </h2>
          <p>
            Premium clothing for the modern generation. Quality that speaks,
            style that lasts.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li onClick={() => navigate("/Home")}>Home</li>
            <li onClick={() => navigate("/shop")}>Shop</li>
            <li onClick={() => navigate("/Collections")}>Collections</li>
            <li onClick={() => navigate("/About")}>About Us</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <ul>
            <li onClick={() => navigate("/Contact")}>FAQ</li>
            <li onClick={() => navigate("/Contact")}>Shipping Policy</li>
            <li onClick={() => navigate("/Contact")}>Return Policy</li>
            <li onClick={() => navigate("/Contact")}>Contact Us</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#" className="social-icon instagram" title="Instagram">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="social-icon twitter" title="Twitter">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="social-icon facebook" title="Facebook">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="social-icon youtube" title="YouTube">
              <FaYoutube size={20} />
            </a>

            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon whatsapp"
            >
              <FaWhatsapp size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Radha. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
