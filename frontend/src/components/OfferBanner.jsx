import { useNavigate } from "react-router-dom";
import "./OfferBanner.css";
import offerBg from "../assets/img6.jpg"; 

function OfferBanner() {
  const navigate = useNavigate();

  return (
    <section
      className="offer-section"
      style={{ backgroundImage: `url(${offerBg})` }}
    >
      <div className="offer-overlay"></div>
      <div className="offer-content">
        <p className="offer-tag">⚡ Limited Time Offer</p>
        <h2>Get <span>30% OFF</span> on your first order</h2>
        <p className="offer-subtitle">
          Register now and use code <strong>STYLE30</strong> at checkout
        </p>
        <button className="offer-btn" onClick={() => navigate("/register")}>
          Claim Offer
        </button>
      </div>
      <div className="offer-glow"></div>
    </section>
  );
}

export default OfferBanner;