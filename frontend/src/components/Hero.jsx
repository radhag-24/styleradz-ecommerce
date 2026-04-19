
import { useNavigate } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="hero-tag">✦ New Collection 2026</p>
        <h1 className="hero-title">
          Wear Your <span className="hero-highlight">Story</span>
        </h1>
        <p className="hero-subtitle">
          Premium clothing crafted for the bold. Timeless designs,
          modern cuts, and fabrics that feel as good as they look.
        </p>
        <div className="hero-actions">
          <button
            className="hero-btn-primary"
            onClick={() => navigate("/shop")}
          >
            Shop Now
          </button>
          <button className="hero-btn-outline"
          onClick={() => navigate("/Collections")}
          >
            Explore Collection
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <h3>10K+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <h3>500+</h3>
            <p>Products</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <h3>50+</h3>
            <p>Collections</p>
          </div>
        </div>
      </div>
      <div className="hero-glow hero-glow-pink"></div>
      <div className="hero-glow hero-glow-cyan"></div>
    </section>
  );
}

export default Hero;