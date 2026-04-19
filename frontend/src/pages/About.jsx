import "./About.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { BsFire } from "react-icons/bs";
import { BsDiamond } from "react-icons/bs";
import { FaTruckFast } from "react-icons/fa6";

function About() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="about">
        {/* HERO VIDEO */}
        <div className="about-hero">
          <video autoPlay loop muted playsInline className="hero-video">
            <source src="/products/about-video2.mp4" type="video/mp4" />
          </video>

          <div className="hero-overlay">
            <p className="hero-tag">NEW ERA OF STREETWEAR</p>

            <h1>
              We Don’t Follow <br />
              <span>Trends</span>
            </h1>

            <p className="hero-sub">
              We create them. StyleRadz is where fashion meets attitude.
            </p>

            <div className="hero-actions">
              <button onClick={() => navigate("/shop")} className="btn-primary">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        {/* STORY */}
        <div className="about-flex">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              Born from street culture, StyleRadz blends individuality with bold
              expression. We design for those who don’t blend in — they stand
              out.
            </p>
          </div>
          <div className="about-img">
            <img src="/products/4.webp" alt="story" />
          </div>
        </div>

        {/* MISSION */}
        <div className="about-flex reverse">
          <div className="about-text">
            <h2>Our Mission</h2>
            <p>
              To empower creators, rebels, and trendsetters with fashion that
              speaks louder than words.
            </p>
          </div>
          <div className="about-img">
            <img src="/products/2.jpg" alt="mission" />
          </div>
        </div>

        {/* FEATURES */}
        <div className="about-features-section">
          <h2 className="features-title">Why Choose Us</h2>

          <div className="about-features">
            <div className="about-card">
              <img src="/products/3.webp" alt="" />
              <h3><BsFire color="#ff2e63" /> Trend Driven</h3>
              <p>Always ahead of fashion curves</p>
            </div>

            <div className="about-card">
              <img src="/products/5.webp" alt="" />
             <h3><BsDiamond color="#08d9d6" /> Premium Quality</h3>

              <p>Handpicked fabrics & designs</p>
            </div>

            <div className="about-card">
              <img src="/products/6.jpeg" alt="" />
              <h3><FaTruckFast color="#ff2e63" /> Fast Delivery</h3>
              <p>Quick & reliable shipping</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="about-cta">
          <h2>Join The Movement</h2>
          <button onClick={() => navigate("/collections")}>
            Explore Collection
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;
